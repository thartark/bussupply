from django.db import models
from django.contrib.auth.models import User
from django.urls import reverse
from django.contrib.gis.db import models as gis_models
from django.contrib.gis.geos import Point
from django.db.models import Avg, Count
import json

class VendorStorefront(models.Model):
    vendor = models.OneToOneField(User, on_delete=models.CASCADE, limit_choices_to={'groups__name': 'Vendor'})
    store_name = models.CharField(max_length=255)
    description = models.TextField()
    logo = models.ImageField(upload_to='store_logos/')
    banner_image = models.ImageField(upload_to='store_banners/')
    store_url = models.SlugField(unique=True)
    contact_email = models.EmailField()
    contact_phone = models.CharField(max_length=20)
    business_hours = models.JSONField(default=dict)
    social_links = models.JSONField(default=dict)
    tax_id = models.CharField(max_length=50, blank=True)
    years_in_business = models.IntegerField(default=0)
    verified = models.BooleanField(default=False)
    
    class Meta:
        verbose_name = "Vendor Storefront"
        verbose_name_plural = "Vendor Storefronts"
    
    def __str__(self):
        return self.store_name
    
    def get_absolute_url(self):
        return reverse('vendor_storefront', kwargs={'store_url': self.store_url})
    
    @property
    def average_rating(self):
        return self.vendor.reviews_received.aggregate(Avg('rating'))['rating__avg'] or 0
    
    @property
    def total_orders(self):
        return self.vendor.orders_as_vendor.count()

class ProductCategory(models.Model):
    name = models.CharField(max_length=100)
    slug = models.SlugField(unique=True)
    description = models.TextField(blank=True)
    parent = models.ForeignKey('self', on_delete=models.CASCADE, null=True, blank=True, related_name='children')
    image = models.ImageField(upload_to='category_images/', null=True, blank=True)
    
    class Meta:
        verbose_name_plural = "Product Categories"
    
    def __str__(self):
        return self.name

class Product(models.Model):
    vendor = models.ForeignKey(User, on_delete=models.CASCADE, limit_choices_to={'groups__name': 'Vendor'})
    name = models.CharField(max_length=255)
    slug = models.SlugField(unique=True)
    description = models.TextField()
    category = models.ForeignKey(ProductCategory, on_delete=models.SET_NULL, null=True)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    compare_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    cost_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    sku = models.CharField(max_length=100, unique=True)
    barcode = models.CharField(max_length=100, blank=True)
    quantity = models.IntegerField(default=0)
    low_stock_threshold = models.IntegerField(default=10)
    weight = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    dimensions = models.CharField(max_length=100, blank=True)
    is_active = models.BooleanField(default=True)
    is_digital = models.BooleanField(default=False)
    requires_shipping = models.BooleanField(default=True)
    tax_category = models.CharField(max_length=50, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return self.name
    
    @property
    def in_stock(self):
        return self.quantity > 0
    
    @property
    def low_stock(self):
        return self.quantity <= self.low_stock_threshold
    
    @property
    def discount_percentage(self):
        if self.compare_price:
            return round(((self.compare_price - self.price) / self.compare_price) * 100, 2)
        return 0

class ProductImage(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to='product_images/')
    alt_text = models.CharField(max_length=255, blank=True)
    is_primary = models.BooleanField(default=False)
    order = models.IntegerField(default=0)
    
    class Meta:
        ordering = ['order']

class ProductAttribute(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='attributes')
    name = models.CharField(max_length=100)
    value = models.CharField(max_length=255)
    
    def __str__(self):
        return f"{self.name}: {self.value}"

class VolumeDiscount(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='volume_discounts')
    min_quantity = models.PositiveIntegerField()
    max_quantity = models.PositiveIntegerField(null=True, blank=True)
    discount_type = models.CharField(max_length=10, choices=[
        ('PERCENTAGE', 'Percentage'),
        ('FIXED', 'Fixed Amount'),
        ('NEW_PRICE', 'New Price')
    ])
    discount_value = models.DecimalField(max_digits=10, decimal_places=2)
    
    class Meta:
        ordering = ['min_quantity']
    
    def __str__(self):
        return f"{self.product.name}: {self.min_quantity}+ units"

class ProductComparison(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    name = models.CharField(max_length=100, default="My Comparison")
    products = models.ManyToManyField(Product, related_name='comparisons')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        unique_together = ['user', 'name']
    
    def __str__(self):
        return f"{self.user.username}'s comparison: {self.name}"

class SavedList(models.Model):
    LIST_TYPES = [
        ('FAVORITE', 'Favorites'),
        ('WISHLIST', 'Wishlist'),
        ('SHOPPING', 'Shopping List'),
        ('CUSTOM', 'Custom')
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='saved_lists')
    name = models.CharField(max_length=100)
    list_type = models.CharField(max_length=20, choices=LIST_TYPES)
    products = models.ManyToManyField(Product, through='SavedListItem')
    is_public = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.user.username}'s {self.name}"

class SavedListItem(models.Model):
    saved_list = models.ForeignKey(SavedList, on_delete=models.CASCADE)
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    quantity = models.IntegerField(default=1)
    notes = models.TextField(blank=True)
    added_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        unique_together = ['saved_list', 'product']
