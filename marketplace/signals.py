from django.db.models.signals import post_save, post_delete, m2m_changed
from django.dispatch import receiver
from django.db import transaction
from django.utils import timezone
from channels.layers import get_channel_layer
from asgiref.sync import async_to_sync
import json
from .models import Product, Inventory, InventoryAlert

@receiver(post_save, sender=Product)
def create_inventory_for_product(sender, instance, created, **kwargs):
    """Create inventory record when a new product is created"""
    if created:
        Inventory.objects.create(
            product=instance,
            vendor=instance.vendor,
            quantity_on_hand=instance.quantity,
            low_stock_threshold=instance.low_stock_threshold,
            reorder_point=instance.low_stock_threshold * 2,
            reorder_quantity=instance.low_stock_threshold * 5
        )
    else:
        # Update inventory quantity if product quantity changed
        if hasattr(instance, 'inventory'):
            instance.inventory.quantity_on_hand = instance.quantity
            instance.inventory.save()

@receiver(post_save, sender=Inventory)
def check_inventory_alerts(sender, instance, **kwargs):
    """Check and create inventory alerts"""
    alerts_to_create = []
    
    # Low stock alert
    if instance.quantity_on_hand <= instance.low_stock_threshold:
        alerts_to_create.append(InventoryAlert(
            inventory=instance,
            product=instance.product,
            vendor=instance.vendor,
            alert_type='LOW_STOCK',
            alert_level='WARNING',
            message=f'Low stock alert: {instance.product.name} has only {instance.quantity_on_hand} units left',
            current_quantity=instance.quantity_on_hand,
            threshold_quantity=instance.low_stock_threshold
        ))
    
    # Reorder point alert
    if instance.quantity_on_hand <= instance.reorder_point and instance.auto_reorder:
        alerts_to_create.append(InventoryAlert(
            inventory=instance,
            product=instance.product,
            vendor=instance.vendor,
            alert_type='REORDER_POINT',
            alert_level='CRITICAL',
            message=f'Reorder point reached: {instance.product.name} needs replenishment',
            current_quantity=instance.quantity_on_hand,
            threshold_quantity=instance.reorder_point
        ))
    
    # Out of stock alert
    if instance.quantity_on_hand <= 0:
        alerts_to_create.append(InventoryAlert(
            inventory=instance,
            product=instance.product,
            vendor=instance.vendor,
            alert_type='OUT_OF_STOCK',
            alert_level='CRITICAL',
            message=f'Out of stock: {instance.product.name} is out of stock',
            current_quantity=0,
            threshold_quantity=0
        ))
    
    # Create alerts
    for alert in alerts_to_create:
        alert.save()
    
    # Send real-time notification
    send_inventory_notification(instance)

def send_inventory_notification(inventory):
    """Send real-time notification for inventory updates"""
    channel_layer = get_channel_layer()
    
    notification_data = {
        'type': 'inventory_update',
        'product_id': inventory.product.id,
        'product_name': inventory.product.name,
        'quantity_on_hand': inventory.quantity_on_hand,
        'quantity_available': inventory.quantity_available,
        'is_low_stock': inventory.is_low_stock,
        'needs_reorder': inventory.needs_reorder,
        'timestamp': timezone.now().isoformat()
    }
    
    # Send to vendor channel
    vendor_group = f'vendor_{inventory.vendor.id}_inventory'
    async_to_sync(channel_layer.group_send)(
        vendor_group,
        {
            'type': 'inventory_notification',
            'message': notification_data
        }
    )
    
    # Send to admin channel if critical
    if inventory.is_low_stock:
        async_to_sync(channel_layer.group_send)(
            'admin_inventory_alerts',
            {
                'type': 'critical_inventory_alert',
                'message': notification_data
            }
        )
