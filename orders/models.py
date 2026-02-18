from django.db import models
from django.contrib.auth.models import User
from django.core.validators import MinValueValidator
import uuid
import json

class Order(models.Model):
    ORDER_STATUS = [
        ('DRAFT', 'Draft'),
        ('PENDING', 'Pending'),
        ('CONFIRMED', 'Confirmed'),
        ('PROCESSING', 'Processing'),
        ('READY_FOR_PICKUP', 'Ready for Pickup'),
        ('OUT_FOR_DELIVERY', 'Out for Delivery'),
        ('DELIVERED', 'Delivered'),
        ('CANCELLED', 'Cancelled'),
        ('REFUNDED', 'Refunded')
    ]
    
    PAYMENT_STATUS = [
        ('PENDING', 'Pending'),
        ('PARTIALLY_PAID', 'Partially Paid'),
        ('PAID', 'Paid'),
        ('FAILED', 'Failed'),
        ('REFUNDED', 'Refunded')
    ]
    
    order_number = models.CharField(max_length=50, unique=True, default=uuid.uuid4)
    buyer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='orders_as_buyer')
    vendor = models.ForeignKey(User, on_delete=models.CASCADE, related_name='orders_as_vendor')
    status = models.CharField(max_length=20, choices=ORDER_STATUS, default='PENDING')
    payment_status = models.CharField(max_length=20, choices=PAYMENT_STATUS, default='PENDING')
    
    # Order details
    subtotal = models.DecimalField(max_digits=12, decimal_places=2, validators=[MinValueValidator(0)])
    tax_amount = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    shipping_fee = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    discount_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    total = models.DecimalField(max_digits=12, decimal_places=2, validators=[MinValueValidator(0)])
    
    # Delivery information
    delivery_option = models.ForeignKey('delivery.DeliveryOption', on_delete=models.SET_NULL, null=True, blank=True)
    pickup_slot = models.ForeignKey('delivery.PickupTimeSlot', on_delete=models.SET_NULL, null=True, blank=True)
    delivery_address = models.JSONField(default=dict, blank=True)
    
    # Dates
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    confirmed_at = models.DateTimeField(null=True, blank=True)
    shipped_at = models.DateTimeField(null=True, blank=True)
    delivered_at = models.DateTimeField(null=True, blank=True)
    
    # Additional fields
    notes = models.TextField(blank=True)
    internal_notes = models.TextField(blank=True)
    tax_exempt = models.BooleanField(default=False)
    tax_exempt_id = models.CharField(max_length=100, blank=True)
    
    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['buyer', 'created_at']),
            models.Index(fields=['vendor', 'created_at']),
            models.Index(fields=['status', 'created_at']),
        ]
    
    def __str__(self):
        return f"Order #{self.order_number}"
    
    def save(self, *args, **kwargs):
        if not self.order_number:
            self.order_number = f"ORD-{uuid.uuid4().hex[:12].upper()}"
        super().save(*args, **kwargs)
    
    @property
    def is_quote(self):
        return hasattr(self, 'quote')

class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name='items')
    product = models.ForeignKey('marketplace.Product', on_delete=models.PROTECT)
    variant = models.JSONField(default=dict, blank=True)  # For product variants
    quantity = models.PositiveIntegerField(validators=[MinValueValidator(1)])
    unit_price = models.DecimalField(max_digits=10, decimal_places=2)
    discount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    tax_rate = models.DecimalField(max_digits=5, decimal_places=2, default=0)
    total = models.DecimalField(max_digits=12, decimal_places=2)
    notes = models.TextField(blank=True)
    
    class Meta:
        ordering = ['id']
    
    def __str__(self):
        return f"{self.quantity}x {self.product.name}"

class QuoteRequest(models.Model):
    QUOTE_STATUS = [
        ('REQUESTED', 'Requested'),
        ('SENT', 'Quote Sent'),
        ('ACCEPTED', 'Accepted'),
        ('REJECTED', 'Rejected'),
        ('EXPIRED', 'Expired')
    ]
    
    quote_number = models.CharField(max_length=50, unique=True, default=uuid.uuid4)
    buyer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='quote_requests')
    vendor = models.ForeignKey(User, on_delete=models.CASCADE, related_name='quotes_received')
    status = models.CharField(max_length=20, choices=QUOTE_STATUS, default='REQUESTED')
    
    # Quote details
    items = models.JSONField()  # List of requested items with specifications
    specifications = models.TextField(blank=True)
    desired_quantity = models.PositiveIntegerField(default=1)
    desired_delivery_date = models.DateField(null=True, blank=True)
    
    # Vendor response
    quoted_price = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    quoted_items = models.JSONField(null=True, blank=True)
    valid_until = models.DateField(null=True, blank=True)
    terms = models.TextField(blank=True)
    
    # Dates
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    quoted_at = models.DateTimeField(null=True, blank=True)
    responded_at = models.DateTimeField(null=True, blank=True)
    
    # Conversion to order
    converted_to_order = models.ForeignKey(Order, on_delete=models.SET_NULL, null=True, blank=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"Quote #{self.quote_number}"
    
    def save(self, *args, **kwargs):
        if not self.quote_number:
            self.quote_number = f"QUOTE-{uuid.uuid4().hex[:10].upper()}"
        super().save(*args, **kwargs)

class BulkOrder(models.Model):
    BULK_STATUS = [
        ('DRAFT', 'Draft'),
        ('REQUESTED', 'Requested'),
        ('CONFIRMED', 'Confirmed'),
        ('PROCESSING', 'Processing'),
        ('COMPLETED', 'Completed'),
        ('CANCELLED', 'Cancelled')
    ]
    
    bulk_order_number = models.CharField(max_length=50, unique=True, default=uuid.uuid4)
    buyer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='bulk_orders')
    vendor = models.ForeignKey(User, on_delete=models.CASCADE, related_name='bulk_orders_received')
    status = models.CharField(max_length=20, choices=BULK_STATUS, default='DRAFT')
    
    # Bulk order details
    items = models.JSONField()  # {product_id: quantity, specifications}
    volume_discount_applied = models.BooleanField(default=False)
    discount_percentage = models.DecimalField(max_digits=5, decimal_places=2, default=0)
    
    # Financials
    subtotal = models.DecimalField(max_digits=15, decimal_places=2, null=True, blank=True)
    discount_amount = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    total = models.DecimalField(max_digits=15, decimal_places=2, null=True, blank=True)
    
    # Logistics
    delivery_schedule = models.JSONField(default=dict, blank=True)
    is_split_shipment = models.BooleanField(default=False)
    
    # Dates
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    required_by_date = models.DateField(null=True, blank=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"Bulk Order #{self.bulk_order_number}"
    
    def save(self, *args, **kwargs):
        if not self.bulk_order_number:
            self.bulk_order_number = f"BULK-{uuid.uuid4().hex[:10].upper()}"
        super().save(*args, **kwargs)
    
    def calculate_volume_discount(self):
        # Calculate volume-based discounts
        total_quantity = sum(item.get('quantity', 0) for item in self.items.values())
        # Apply discount logic here
        pass
