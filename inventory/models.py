from django.db import models
from django.contrib.auth.models import User
from django.db.models import Sum
import json

class Inventory(models.Model):
    product = models.OneToOneField('marketplace.Product', on_delete=models.CASCADE, related_name='inventory')
    vendor = models.ForeignKey(User, on_delete=models.CASCADE, related_name='inventory_items')
    
    # Stock levels
    quantity_on_hand = models.IntegerField(default=0)
    quantity_reserved = models.IntegerField(default=0)  # For pending orders
    quantity_available = models.IntegerField(default=0)
    
    # Stock thresholds
    low_stock_threshold = models.IntegerField(default=10)
    reorder_point = models.IntegerField(default=20)
    reorder_quantity = models.IntegerField(default=50)
    
    # Locations
    primary_location = models.CharField(max_length=100, blank=True)
    locations = models.JSONField(default=dict, blank=True)  # {location: quantity}
    
    # Inventory details
    cost_per_unit = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    total_value = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    
    # Tracking
    last_counted = models.DateTimeField(null=True, blank=True)
    next_count_date = models.DateField(null=True, blank=True)
    
    # Auto-reorder
    auto_reorder = models.BooleanField(default=False)
    preferred_supplier = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='supplied_products')
    
    # Dates
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name_plural = "Inventories"
        indexes = [
            models.Index(fields=['vendor', 'quantity_available']),
            models.Index(fields=['quantity_available']),
        ]
    
    def __str__(self):
        return f"{self.product.name} - Stock: {self.quantity_available}"
    
    def save(self, *args, **kwargs):
        # Calculate available quantity
        self.quantity_available = self.quantity_on_hand - self.quantity_reserved
        
        # Calculate total value
        if self.cost_per_unit:
            self.total_value = self.quantity_on_hand * self.cost_per_unit
        
        super().save(*args, **kwargs)
    
    @property
    def needs_reorder(self):
        return self.quantity_on_hand <= self.reorder_point and self.auto_reorder
    
    @property
    def is_low_stock(self):
        return self.quantity_on_hand <= self.low_stock_threshold

class InventoryTransaction(models.Model):
    TRANSACTION_TYPES = [
        ('RECEIVE', 'Goods Received'),
        ('ADJUST', 'Stock Adjustment'),
        ('TRANSFER', 'Location Transfer'),
        ('RETURN', 'Return to Stock'),
        ('DAMAGE', 'Damaged Goods'),
        ('LOSS', 'Stock Loss'),
        ('CORRECTION', 'Stock Correction')
    ]
    
    transaction_id = models.CharField(max_length=50, unique=True)
    inventory = models.ForeignKey(Inventory, on_delete=models.CASCADE, related_name='transactions')
    product = models.ForeignKey('marketplace.Product', on_delete=models.CASCADE)
    vendor = models.ForeignKey(User, on_delete=models.CASCADE)
    
    # Transaction details
    transaction_type = models.CharField(max_length=20, choices=TRANSACTION_TYPES)
    quantity = models.IntegerField()
    unit_cost = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    total_cost = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    
    # Location info
    from_location = models.CharField(max_length=100, blank=True)
    to_location = models.CharField(max_length=100, blank=True)
    
    # Reference info
    reference_number = models.CharField(max_length=100, blank=True)  # PO, invoice, etc.
    reference_type = models.CharField(max_length=50, blank=True)
    
    # Notes
    notes = models.TextField(blank=True)
    performed_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='inventory_transactions')
    
    # Dates
    transaction_date = models.DateTimeField(auto_now_add=True)
    recorded_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-transaction_date']
        indexes = [
            models.Index(fields=['inventory', 'transaction_date']),
            models.Index(fields=['transaction_type', 'transaction_date']),
        ]
    
    def __str__(self):
        return f"{self.get_transaction_type_display()} - {self.product.name} ({self.quantity})"
    
    def save(self, *args, **kwargs):
        if not self.transaction_id:
            import uuid
            self.transaction_id = f"INV-TX-{uuid.uuid4().hex[:8].upper()}"
        
        if self.unit_cost and self.quantity:
            self.total_cost = self.unit_cost * self.quantity
        
        super().save(*args, **kwargs)
        
        # Update inventory quantities
        self.update_inventory()

    def update_inventory(self):
        inventory = self.inventory
        
        if self.transaction_type == 'RECEIVE':
            inventory.quantity_on_hand += self.quantity
        elif self.transaction_type == 'ADJUST':
            inventory.quantity_on_hand = self.quantity
        elif self.transaction_type in ['DAMAGE', 'LOSS']:
            inventory.quantity_on_hand -= self.quantity
        
        inventory.save()

class InventoryAlert(models.Model):
    ALERT_TYPES = [
        ('LOW_STOCK', 'Low Stock'),
        ('OUT_OF_STOCK', 'Out of Stock'),
        ('REORDER_POINT', 'Reorder Point Reached'),
        ('EXPIRING', 'Expiring Soon'),
        ('EXCESS_STOCK', 'Excess Stock'),
        ('SLOW_MOVING', 'Slow Moving'),
        ('DISCREPANCY', 'Inventory Discrepancy')
    ]
    
    ALERT_LEVELS = [
        ('INFO', 'Information'),
        ('WARNING', 'Warning'),
        ('CRITICAL', 'Critical')
    ]
    
    inventory = models.ForeignKey(Inventory, on_delete=models.CASCADE, related_name='alerts')
    product = models.ForeignKey('marketplace.Product', on_delete=models.CASCADE)
    vendor = models.ForeignKey(User, on_delete=models.CASCADE)
    
    # Alert details
    alert_type = models.CharField(max_length=20, choices=ALERT_TYPES)
    alert_level = models.CharField(max_length=20, choices=ALERT_LEVELS, default='WARNING')
    message = models.TextField()
    
    # Current values
    current_quantity = models.IntegerField()
    threshold_quantity = models.IntegerField(null=True, blank=True)
    
    # Status
    is_active = models.BooleanField(default=True)
    acknowledged = models.BooleanField(default=False)
    acknowledged_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='acknowledged_alerts')
    acknowledged_at = models.DateTimeField(null=True, blank=True)
    
    # Resolution
    resolved = models.BooleanField(default=False)
    resolved_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='resolved_alerts')
    resolved_at = models.DateTimeField(null=True, blank=True)
    resolution_notes = models.TextField(blank=True)
    
    # Dates
    triggered_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-triggered_at']
        indexes = [
            models.Index(fields=['vendor', 'is_active', 'alert_level']),
            models.Index(fields=['is_active', 'alert_level']),
        ]
    
    def __str__(self):
        return f"{self.get_alert_type_display()} - {self.product.name}"

class Backorder(models.Model):
    BACKORDER_STATUS = [
        ('PENDING', 'Pending'),
        ('PROCESSING', 'Processing'),
        ('PARTIALLY_FULFILLED', 'Partially Fulfilled'),
        ('FULFILLED', 'Fulfilled'),
        ('CANCELLED', 'Cancelled')
    ]
    
    backorder_number = models.CharField(max_length=50, unique=True)
    order = models.ForeignKey('orders.Order', on_delete=models.CASCADE, related_name='backorders')
    product = models.ForeignKey('marketplace.Product', on_delete=models.CASCADE)
    vendor = models.ForeignKey(User, on_delete=models.CASCADE, related_name='backorders')
    
    # Backorder details
    status = models.CharField(max_length=20, choices=BACKORDER_STATUS, default='PENDING')
    original_quantity = models.IntegerField()
    fulfilled_quantity = models.IntegerField(default=0)
    remaining_quantity = models.IntegerField()
    
    # Dates
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    expected_fulfillment_date = models.DateField(null=True, blank=True)
    actual_fulfillment_date = models.DateField(null=True, blank=True)
    
    # Customer communication
    customer_notified = models.BooleanField(default=False)
    last_notified = models.DateTimeField(null=True, blank=True)
    notification_count = models.IntegerField(default=0)
    
    # Additional info
    notes = models.TextField(blank=True)
    supplier_notes = models.TextField(blank=True)
    
    class Meta:
        ordering = ['expected_fulfillment_date', 'created_at']
    
    def __str__(self):
        return f"Backorder #{self.backorder_number} - {self.product.name}"
    
    def save(self, *args, **kwargs):
        if not self.backorder_number:
            import uuid
            self.backorder_number = f"BO-{uuid.uuid4().hex[:8].upper()}"
        
        self.remaining_quantity = self.original_quantity - self.fulfilled_quantity
        
        if self.remaining_quantity <= 0 and self.status != 'FULFILLED':
            self.status = 'FULFILLED'
            self.actual_fulfillment_date = timezone.now().date()
        
        super().save(*args, **kwargs)
