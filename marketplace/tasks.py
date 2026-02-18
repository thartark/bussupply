from celery import shared_task
from django.utils import timezone
from django.db.models import Q, Sum, Count
from django.core.mail import send_mail
from django.template.loader import render_to_string
from django.conf import settings
from .models import Inventory, InventoryAlert, Product, Backorder
from orders.models import Order
import logging

logger = logging.getLogger(__name__)

@shared_task
def check_inventory_alerts():
    """Periodic task to check for inventory alerts"""
    logger.info("Running inventory alert check")
    
    # Check for low stock
    low_stock_inventory = Inventory.objects.filter(
        quantity_on_hand__lte=models.F('low_stock_threshold'),
        quantity_on_hand__gt=0
    )
    
    for inventory in low_stock_inventory:
        # Check if alert already exists
        existing_alert = InventoryAlert.objects.filter(
            inventory=inventory,
            alert_type='LOW_STOCK',
            is_active=True,
            acknowledged=False
        ).first()
        
        if not existing_alert:
            InventoryAlert.objects.create(
                inventory=inventory,
                product=inventory.product,
                vendor=inventory.vendor,
                alert_type='LOW_STOCK',
                alert_level='WARNING',
                message=f'Low stock alert: {inventory.product.name} has only {inventory.quantity_on_hand} units left',
                current_quantity=inventory.quantity_on_hand,
                threshold_quantity=inventory.low_stock_threshold
            )
            logger.info(f"Created low stock alert for {inventory.product.name}")
    
    # Check for out of stock
    out_of_stock_inventory = Inventory.objects.filter(quantity_on_hand=0)
    
    for inventory in out_of_stock_inventory:
        existing_alert = InventoryAlert.objects.filter(
            inventory=inventory,
            alert_type='OUT_OF_STOCK',
            is_active=True,
            acknowledged=False
        ).first()
        
        if not existing_alert:
            InventoryAlert.objects.create(
                inventory=inventory,
                product=inventory.product,
                vendor=inventory.vendor,
                alert_type='OUT_OF_STOCK',
                alert_level='CRITICAL',
                message=f'Out of stock: {inventory.product.name} is out of stock',
                current_quantity=0,
                threshold_quantity=0
            )
            logger.info(f"Created out of stock alert for {inventory.product.name}")
    
    # Check for auto-reorder
    auto_reorder_inventory = Inventory.objects.filter(
        quantity_on_hand__lte=models.F('reorder_point'),
        auto_reorder=True
    )
    
    for inventory in auto_reorder_inventory:
        # Create purchase order or reorder
        create_reorder_task.delay(inventory.id)
    
    return f"Checked {low_stock_inventory.count() + out_of_stock_inventory.count()} inventory items"

@shared_task
def create_reorder_task(inventory_id):
    """Create reorder for inventory item"""
    try:
        inventory = Inventory.objects.get(id=inventory_id)
        
        if inventory.auto_reorder and inventory.needs_reorder:
            # Here you would create a purchase order or reorder
            # This is a placeholder implementation
            logger.info(f"Creating reorder for {inventory.product.name}")
            
            # Send notification to vendor
            send_reorder_notification.delay(
                inventory.vendor.id,
                inventory.product.id,
                inventory.reorder_quantity
            )
            
            return f"Reorder created for {inventory.product.name}"
    except Inventory.DoesNotExist:
        logger.error(f"Inventory with id {inventory_id} not found")
    
    return "No reorder created"

@shared_task
def send_reorder_notification(vendor_id, product_id, quantity):
    """Send reorder notification to vendor"""
    from django.contrib.auth.models import User
    from marketplace.models import Product
    
    try:
        vendor = User.objects.get(id=vendor_id)
        product = Product.objects.get(id=product_id)
        
        subject = f"Auto-reorder: {product.name}"
        message = f"""
        Auto-reorder triggered for: {product.name}
        Quantity to reorder: {quantity}
        Current stock: {product.quantity}
        Reorder point: {product.inventory.reorder_point}
        
        Please place an order with your supplier.
        """
        
        send_mail(
            subject=subject,
            message=message,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[vendor.email],
            fail_silently=False,
        )
        
        logger.info(f"Reorder notification sent to {vendor.email}")
        
    except (User.DoesNotExist, Product.DoesNotExist) as e:
        logger.error(f"Error sending reorder notification: {e}")

@shared_task
def update_backorder_status():
    """Update backorder status and send notifications"""
    backorders = Backorder.objects.filter(
        status__in=['PENDING', 'PROCESSING'],
        expected_fulfillment_date__lte=timezone.now().date() + timezone.timedelta(days=3)
    )
    
    for backorder in backorders:
        # Send reminder notification
        if not backorder.customer_notified or backorder.notification_count < 3:
            send_backorder_update.delay(backorder.id)
    
    return f"Updated {backorders.count()} backorders"

@shared_task
def send_backorder_update(backorder_id):
    """Send backorder status update"""
    try:
        backorder = Backorder.objects.get(id=backorder_id)
        
        # Update notification count
        backorder.notification_count += 1
        backorder.last_notified = timezone.now()
        backorder.save()
        
        # Send email notification
        subject = f"Backorder Update: {backorder.product.name}"
        message = f"""
        Backorder Update
        
        Product: {backorder.product.name}
        Order: {backorder.order.order_number}
        Original Quantity: {backorder.original_quantity}
        Fulfilled: {backorder.fulfilled_quantity}
        Remaining: {backorder.remaining_quantity}
        
        Expected Fulfillment Date: {backorder.expected_fulfillment_date}
        Status: {backorder.get_status_display()}
        """
        
        # Get buyer email
        buyer_email = backorder.order.buyer.email
        
        send_mail(
            subject=subject,
            message=message,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[buyer_email],
            fail_silently=False,
        )
        
        logger.info(f"Backorder update sent for {backorder.product.name}")
        
    except Backorder.DoesNotExist:
        logger.error(f"Backorder with id {backorder_id} not found")

@shared_task
def generate_inventory_report(vendor_id=None):
    """Generate inventory report"""
    from datetime import date
    
    if vendor_id:
        inventory_items = Inventory.objects.filter(vendor_id=vendor_id)
    else:
        inventory_items = Inventory.objects.all()
    
    report_data = {
        'date': date.today().isoformat(),
        'total_items': inventory_items.count(),
        'total_value': float(inventory_items.aggregate(Sum('total_value'))['total_value__sum'] or 0),
        'low_stock_items': inventory_items.filter(quantity_on_hand__lte=models.F('low_stock_threshold')).count(),
        'out_of_stock_items': inventory_items.filter(quantity_on_hand=0).count(),
        'items_by_category': {},
        'top_items': []
    }
    
    # Calculate category distribution
    for item in inventory_items:
        category = item.product.category.name if item.product.category else 'Uncategorized'
        if category not in report_data['items_by_category']:
            report_data['items_by_category'][category] = {
                'count': 0,
                'value': 0
            }
        report_data['items_by_category'][category]['count'] += 1
        report_data['items_by_category'][category]['value'] += float(item.total_value or 0)
    
    # Get top 10 items by value
    top_items = inventory_items.order_by('-total_value')[:10]
    for item in top_items:
        report_data['top_items'].append({
            'product_name': item.product.name,
            'sku': item.product.sku,
            'quantity': item.quantity_on_hand,
            'value': float(item.total_value or 0)
        })
    
    return report_data
