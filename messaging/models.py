from django.db import models
from django.contrib.auth.models import User
import uuid
import json

class Conversation(models.Model):
    CONVERSATION_TYPES = [
        ('ORDER', 'Order Related'),
        ('QUOTE', 'Quote Request'),
        ('PRODUCT', 'Product Inquiry'),
        ('SUPPORT', 'Customer Support'),
        ('DISPUTE', 'Dispute Resolution'),
        ('GENERAL', 'General Inquiry')
    ]
    
    conversation_id = models.CharField(max_length=50, unique=True, default=uuid.uuid4)
    participants = models.ManyToManyField(User, related_name='conversations')
    conversation_type = models.CharField(max_length=20, choices=CONVERSATION_TYPES, default='GENERAL')
    
    # Reference to related objects
    order = models.ForeignKey('orders.Order', on_delete=models.SET_NULL, null=True, blank=True, related_name='conversations')
    quote = models.ForeignKey('orders.QuoteRequest', on_delete=models.SET_NULL, null=True, blank=True, related_name='conversations')
    product = models.ForeignKey('marketplace.Product', on_delete=models.SET_NULL, null=True, blank=True, related_name='conversations')
    
    # Conversation details
    subject = models.CharField(max_length=200, blank=True)
    is_resolved = models.BooleanField(default=False)
    is_archived = models.BooleanField(default=False)
    
    # Metadata
    last_message_preview = models.TextField(blank=True)
    unread_count = models.IntegerField(default=0)
    
    # Dates
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    last_message_at = models.DateTimeField(null=True, blank=True)
    resolved_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        ordering = ['-last_message_at', '-created_at']
        indexes = [
            models.Index(fields=['conversation_type', 'is_resolved']),
            models.Index(fields=['is_resolved', 'is_archived']),
        ]
    
    def __str__(self):
        return f"Conversation {self.conversation_id} - {self.get_conversation_type_display()}"
    
    def save(self, *args, **kwargs):
        if not self.conversation_id:
            self.conversation_id = f"CONV-{uuid.uuid4().hex[:10].upper()}"
        super().save(*args, **kwargs)
    
    @property
    def other_participants(self, user):
        return self.participants.exclude(id=user.id)

class Message(models.Model):
    MESSAGE_TYPES = [
        ('TEXT', 'Text Message'),
        ('SYSTEM', 'System Message'),
        ('FILE', 'File Attachment'),
        ('ORDER_UPDATE', 'Order Update'),
        ('INVOICE', 'Invoice Shared')
    ]
    
    message_id = models.CharField(max_length=50, unique=True, default=uuid.uuid4)
    conversation = models.ForeignKey(Conversation, on_delete=models.CASCADE, related_name='messages')
    sender = models.ForeignKey(User, on_delete=models.CASCADE, related_name='sent_messages')
    
    # Message content
    message_type = models.CharField(max_length=20, choices=MESSAGE_TYPES, default='TEXT')
    content = models.TextField()
    
    # Attachments
    attachments = models.JSONField(default=list, blank=True)  # List of file metadata
    
    # Read status
    is_read = models.BooleanField(default=False)
    read_by = models.ManyToManyField(User, through='MessageReadReceipt', related_name='read_messages')
    read_at = models.DateTimeField(null=True, blank=True)
    
    # Delivery status
    is_delivered = models.BooleanField(default=False)
    delivered_at = models.DateTimeField(null=True, blank=True)
    
    # Metadata
    parent_message = models.ForeignKey('self', on_delete=models.SET_NULL, null=True, blank=True, related_name='replies')
    
    # Dates
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['created_at']
        indexes = [
            models.Index(fields=['conversation', 'created_at']),
            models.Index(fields=['sender', 'created_at']),
        ]
    
    def __str__(self):
        return f"Message from {self.sender.username} in {self.conversation.conversation_id}"
    
    def save(self, *args, **kwargs):
        if not self.message_id:
            self.message_id = f"MSG-{uuid.uuid4().hex[:12].upper()}"
        
        # Update conversation's last message timestamp
        if self.conversation:
            self.conversation.last_message_at = self.created_at
            self.conversation.last_message_preview = self.content[:100]
            self.conversation.save()
        
        super().save(*args, **kwargs)

class MessageReadReceipt(models.Model):
    message = models.ForeignKey(Message, on_delete=models.CASCADE)
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    read_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        unique_together = ['message', 'user']

class Notification(models.Model):
    NOTIFICATION_TYPES = [
        ('ORDER', 'Order Update'),
        ('MESSAGE', 'New Message'),
        ('INVOICE', 'New Invoice'),
        ('QUOTE', 'Quote Update'),
        ('INVENTORY', 'Inventory Alert'),
        ('PAYMENT', 'Payment Received'),
        ('REVIEW', 'New Review'),
        ('SYSTEM', 'System Notification')
    ]
    
    NOTIFICATION_CHANNELS = [
        ('IN_APP', 'In-App Notification'),
        ('EMAIL', 'Email'),
        ('SMS', 'SMS'),
        ('PUSH', 'Push Notification'),
        ('ALL', 'All Channels')
    ]
    
    notification_id = models.CharField(max_length=50, unique=True, default=uuid.uuid4)
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='notifications')
    
    # Notification details
    notification_type = models.CharField(max_length=20, choices=NOTIFICATION_TYPES)
    channel = models.CharField(max_length=20, choices=NOTIFICATION_CHANNELS, default='IN_APP')
    title = models.CharField(max_length=200)
    message = models.TextField()
    
    # Reference to related object
    target_model = models.CharField(max_length=50, blank=True)
    target_id = models.CharField(max_length=100, blank=True)
    target_url = models.URLField(blank=True)
    
    # Status
    is_read = models.BooleanField(default=False)
    is_sent = models.BooleanField(default=False)
    is_delivered = models.BooleanField(default=False)
    
    # Metadata
    priority = models.IntegerField(default=1)  # 1=Low, 2=Medium, 3=High, 4=Urgent
    metadata = models.JSONField(default=dict, blank=True)
    
    # Dates
    created_at = models.DateTimeField(auto_now_add=True)
    sent_at = models.DateTimeField(null=True, blank=True)
    delivered_at = models.DateTimeField(null=True, blank=True)
    read_at = models.DateTimeField(null=True, blank=True)
    expires_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['user', 'is_read', 'created_at']),
            models.Index(fields=['notification_type', 'created_at']),
        ]
    
    def __str__(self):
        return f"{self.notification_type} notification for {self.user.username}"
    
    def save(self, *args, **kwargs):
        if not self.notification_id:
            self.notification_id = f"NOTIF-{uuid.uuid4().hex[:10].upper()}"
        super().save(*args, **kwargs)

class NotificationPreference(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='notification_preferences')
    
    # Email preferences
    email_order_updates = models.BooleanField(default=True)
    email_messages = models.BooleanField(default=True)
    email_invoices = models.BooleanField(default=True)
    email_promotions = models.BooleanField(default=True)
    email_newsletter = models.BooleanField(default=False)
    
    # SMS preferences
    sms_order_updates = models.BooleanField(default=False)
    sms_delivery_alerts = models.BooleanField(default=True)
    sms_promotions = models.BooleanField(default=False)
    
    # Push notification preferences
    push_order_updates = models.BooleanField(default=True)
    push_messages = models.BooleanField(default=True)
    push_inventory_alerts = models.BooleanField(default=True)
    
    # Frequency
    email_frequency = models.CharField(max_length=20, choices=[
        ('IMMEDIATE', 'Immediately'),
        ('DAILY_DIGEST', 'Daily Digest'),
        ('WEEKLY_DIGEST', 'Weekly Digest')
    ], default='IMMEDIATE')
    
    # Quiet hours
    quiet_hours_start = models.TimeField(null=True, blank=True)
    quiet_hours_end = models.TimeField(null=True, blank=True)
    
    # Do not disturb
    do_not_disturb = models.BooleanField(default=False)
    
    class Meta:
        verbose_name = "Notification Preference"
        verbose_name_plural = "Notification Preferences"
    
    def __str__(self):
        return f"Notification preferences for {self.user.username}"
