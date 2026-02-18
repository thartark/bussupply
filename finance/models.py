from django.db import models
from django.contrib.auth.models import User
import uuid
from django.core.validators import MinValueValidator
import json

class Invoice(models.Model):
    INVOICE_STATUS = [
        ('DRAFT', 'Draft'),
        ('ISSUED', 'Issued'),
        ('SENT', 'Sent'),
        ('VIEWED', 'Viewed'),
        ('PARTIAL', 'Partially Paid'),
        ('PAID', 'Paid'),
        ('OVERDUE', 'Overdue'),
        ('VOID', 'Void')
    ]
    
    PAYMENT_TERMS = [
        ('DUE_ON_RECEIPT', 'Due on Receipt'),
        ('NET_7', 'Net 7'),
        ('NET_15', 'Net 15'),
        ('NET_30', 'Net 30'),
        ('NET_60', 'Net 60'),
        ('NET_90', 'Net 90'),
        ('CUSTOM', 'Custom')
    ]
    
    invoice_number = models.CharField(max_length=50, unique=True, default=uuid.uuid4)
    order = models.ForeignKey('orders.Order', on_delete=models.CASCADE, related_name='invoices')
    quote = models.ForeignKey('orders.QuoteRequest', on_delete=models.SET_NULL, null=True, blank=True)
    
    # Parties
    vendor = models.ForeignKey(User, on_delete=models.CASCADE, related_name='invoices_issued')
    buyer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='invoices_received')
    
    # Invoice details
    issue_date = models.DateField()
    due_date = models.DateField()
    payment_terms = models.CharField(max_length=20, choices=PAYMENT_TERMS, default='NET_30')
    custom_terms = models.TextField(blank=True)
    
    # Financials
    subtotal = models.DecimalField(max_digits=12, decimal_places=2, validators=[MinValueValidator(0)])
    tax_amount = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    shipping_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    discount_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    total = models.DecimalField(max_digits=12, decimal_places=2, validators=[MinValueValidator(0)])
    amount_paid = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    balance_due = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    
    # Status
    status = models.CharField(max_length=20, choices=INVOICE_STATUS, default='DRAFT')
    
    # Additional info
    notes = models.TextField(blank=True)
    terms_conditions = models.TextField(blank=True)
    early_payment_discount = models.DecimalField(max_digits=5, decimal_places=2, default=0)
    early_payment_due_date = models.DateField(null=True, blank=True)
    
    # Dates
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    sent_at = models.DateTimeField(null=True, blank=True)
    viewed_at = models.DateTimeField(null=True, blank=True)
    paid_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        ordering = ['-issue_date', '-invoice_number']
        indexes = [
            models.Index(fields=['vendor', 'status']),
            models.Index(fields=['buyer', 'status']),
            models.Index(fields=['due_date', 'status']),
        ]
    
    def __str__(self):
        return f"Invoice #{self.invoice_number}"
    
    def save(self, *args, **kwargs):
        if not self.invoice_number:
            self.invoice_number = f"INV-{uuid.uuid4().hex[:10].upper()}"
        
        # Calculate balance due
        self.balance_due = self.total - self.amount_paid
        
        # Update status based on payments
        if self.amount_paid >= self.total:
            self.status = 'PAID'
        elif self.amount_paid > 0:
            self.status = 'PARTIAL'
        
        super().save(*args, **kwargs)

class Payment(models.Model):
    PAYMENT_METHODS = [
        ('CREDIT_CARD', 'Credit Card'),
        ('DEBIT_CARD', 'Debit Card'),
        ('BANK_TRANSFER', 'Bank Transfer'),
        ('ACH', 'ACH'),
        ('CHECK', 'Check'),
        ('CASH', 'Cash'),
        ('DIGITAL_WALLET', 'Digital Wallet'),
        ('CREDIT_LINE', 'Credit Line')
    ]
    
    PAYMENT_STATUS = [
        ('PENDING', 'Pending'),
        ('PROCESSING', 'Processing'),
        ('COMPLETED', 'Completed'),
        ('FAILED', 'Failed'),
        ('REFUNDED', 'Refunded'),
        ('CANCELLED', 'Cancelled')
    ]
    
    payment_id = models.CharField(max_length=100, unique=True, default=uuid.uuid4)
    invoice = models.ForeignKey(Invoice, on_delete=models.CASCADE, related_name='payments')
    order = models.ForeignKey('orders.Order', on_delete=models.SET_NULL, null=True, blank=True)
    
    # Payment details
    amount = models.DecimalField(max_digits=12, decimal_places=2, validators=[MinValueValidator(0.01)])
    method = models.CharField(max_length=20, choices=PAYMENT_METHODS)
    transaction_id = models.CharField(max_length=100, blank=True)
    gateway_response = models.JSONField(default=dict, blank=True)
    
    # Status
    status = models.CharField(max_length=20, choices=PAYMENT_STATUS, default='PENDING')
    
    # Additional info
    notes = models.TextField(blank=True)
    processed_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    
    # Dates
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    processed_at = models.DateTimeField(null=True, blank=True)
    completed_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"Payment #{self.payment_id} - {self.amount}"
    
    def save(self, *args, **kwargs):
        if not self.payment_id:
            self.payment_id = f"PAY-{uuid.uuid4().hex[:12].upper()}"
        super().save(*args, **kwargs)

class PurchaseOrder(models.Model):
    PO_STATUS = [
        ('DRAFT', 'Draft'),
        ('PENDING_APPROVAL', 'Pending Approval'),
        ('APPROVED', 'Approved'),
        ('REJECTED', 'Rejected'),
        ('ISSUED', 'Issued'),
        ('PARTIALLY_RECEIVED', 'Partially Received'),
        ('COMPLETED', 'Completed'),
        ('CANCELLED', 'Cancelled')
    ]
    
    po_number = models.CharField(max_length=50, unique=True, default=uuid.uuid4)
    buyer = models.ForeignKey(User, on_delete=models.CASCADE, related_name='purchase_orders')
    vendor = models.ForeignKey(User, on_delete=models.CASCADE, related_name='vendor_purchase_orders')
    
    # PO details
    status = models.CharField(max_length=20, choices=PO_STATUS, default='DRAFT')
    issue_date = models.DateField(auto_now_add=True)
    required_by_date = models.DateField()
    
    # Items
    items = models.JSONField()  # List of items with quantities, prices, etc.
    
    # Financials
    subtotal = models.DecimalField(max_digits=15, decimal_places=2)
    tax_amount = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    total = models.DecimalField(max_digits=15, decimal_places=2)
    
    # Approval workflow
    approver = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='approved_pos')
    approved_at = models.DateTimeField(null=True, blank=True)
    approval_notes = models.TextField(blank=True)
    
    # Delivery
    delivery_address = models.JSONField(default=dict, blank=True)
    shipping_method = models.CharField(max_length=100, blank=True)
    
    # Additional info
    notes = models.TextField(blank=True)
    terms = models.TextField(blank=True)
    
    # Dates
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-issue_date']
    
    def __str__(self):
        return f"PO #{self.po_number}"
    
    def save(self, *args, **kwargs):
        if not self.po_number:
            self.po_number = f"PO-{uuid.uuid4().hex[:10].upper()}"
        super().save(*args, **kwargs)

class CreditAccount(models.Model):
    ACCOUNT_STATUS = [
        ('ACTIVE', 'Active'),
        ('SUSPENDED', 'Suspended'),
        ('CLOSED', 'Closed'),
        ('ON_HOLD', 'On Hold')
    ]
    
    account_number = models.CharField(max_length=50, unique=True, default=uuid.uuid4)
    buyer = models.OneToOneField(User, on_delete=models.CASCADE, related_name='credit_account')
    vendor = models.ForeignKey(User, on_delete=models.CASCADE, related_name='credit_accounts')
    
    # Credit details
    credit_limit = models.DecimalField(max_digits=15, decimal_places=2, default=0)
    current_balance = models.DecimalField(max_digits=15, decimal_places=2, default=0)
    available_credit = models.DecimalField(max_digits=15, decimal_places=2, default=0)
    payment_terms = models.CharField(max_length=20, choices=Invoice.PAYMENT_TERMS, default='NET_30')
    
    # Status
    status = models.CharField(max_length=20, choices=ACCOUNT_STATUS, default='ACTIVE')
    
    # Additional info
    notes = models.TextField(blank=True)
    established_date = models.DateField(auto_now_add=True)
    last_review_date = models.DateField(null=True, blank=True)
    
    # Dates
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['buyer__username']
    
    def __str__(self):
        return f"Credit Account #{self.account_number} - {self.buyer.username}"
    
    def save(self, *args, **kwargs):
        self.available_credit = self.credit_limit - self.current_balance
        super().save(*args, **kwargs)

class TaxConfiguration(models.Model):
    TAX_TYPES = [
        ('SALES', 'Sales Tax'),
        ('VAT', 'VAT'),
        ('GST', 'GST'),
        ('OTHER', 'Other')
    ]
    
    vendor = models.ForeignKey(User, on_delete=models.CASCADE, related_name='tax_configurations')
    tax_type = models.CharField(max_length=20, choices=TAX_TYPES, default='SALES')
    jurisdiction = models.CharField(max_length=100)  # State, province, country
    tax_rate = models.DecimalField(max_digits=5, decimal_places=2)  # Percentage
    is_compound = models.BooleanField(default=False)
    applies_to_shipping = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    
    # Additional info
    tax_id = models.CharField(max_length=100, blank=True)
    notes = models.TextField(blank=True)
    
    # Effective dates
    effective_from = models.DateField()
    effective_to = models.DateField(null=True, blank=True)
    
    class Meta:
        unique_together = ['vendor', 'jurisdiction', 'tax_type', 'effective_from']
    
    def __str__(self):
        return f"{self.vendor.username} - {self.tax_type} ({self.jurisdiction}): {self.tax_rate}%"
