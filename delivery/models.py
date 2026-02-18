from django.db import models
from django.contrib.auth.models import User
from django.contrib.gis.db import models as gis_models
from django.contrib.gis.geos import Point, Polygon
import json

class VendorLocation(models.Model):
    LOCATION_TYPES = [
        ('STORE', 'Store Location'),
        ('WAREHOUSE', 'Warehouse'),
        ('OFFICE', 'Office'),
        ('OTHER', 'Other')
    ]
    
    vendor = models.ForeignKey(User, on_delete=models.CASCADE, related_name='locations')
    location_type = models.CharField(max_length=20, choices=LOCATION_TYPES)
    name = models.CharField(max_length=100)
    address = models.TextField()
    city = models.CharField(max_length=100)
    state = models.CharField(max_length=100)
    country = models.CharField(max_length=100, default="US")
    postal_code = models.CharField(max_length=20)
    latitude = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)
    longitude = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)
    point = gis_models.PointField(null=True, blank=True, srid=4326)
    is_primary = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    
    class Meta:
        ordering = ['-is_primary', 'name']
    
    def __str__(self):
        return f"{self.vendor.username} - {self.name}"
    
    def save(self, *args, **kwargs):
        if self.latitude and self.longitude:
            self.point = Point(float(self.longitude), float(self.latitude))
        super().save(*args, **kwargs)

class DeliveryZone(models.Model):
    ZONE_TYPES = [
        ('RADIUS', 'Radius-based'),
        ('POLYGON', 'Polygon-based'),
        ('ZIPCODE', 'Zip Code-based'),
        ('CITY', 'City-based')
    ]
    
    vendor = models.ForeignKey(User, on_delete=models.CASCADE, related_name='delivery_zones')
    name = models.CharField(max_length=100)
    zone_type = models.CharField(max_length=20, choices=ZONE_TYPES)
    radius_km = models.DecimalField(max_digits=6, decimal_places=2, null=True, blank=True)
    polygon = gis_models.PolygonField(null=True, blank=True)
    zip_codes = models.JSONField(default=list, blank=True)
    cities = models.JSONField(default=list, blank=True)
    delivery_fee = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    min_order_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    estimated_delivery_days = models.IntegerField(default=1)
    supports_same_day = models.BooleanField(default=False)
    supports_next_day = models.BooleanField(default=True)
    is_active = models.BooleanField(default=True)
    
    def __str__(self):
        return f"{self.vendor.username} - {self.name}"
    
    def calculate_delivery_fee(self, order_amount, distance=None):
        if order_amount >= self.min_order_amount and self.delivery_fee == 0:
            return 0
        return self.delivery_fee

class DeliverySchedule(models.Model):
    vendor = models.ForeignKey(User, on_delete=models.CASCADE, related_name='delivery_schedules')
    day_of_week = models.IntegerField(choices=[
        (0, 'Monday'),
        (1, 'Tuesday'),
        (2, 'Wednesday'),
        (3, 'Thursday'),
        (4, 'Friday'),
        (5, 'Saturday'),
        (6, 'Sunday')
    ])
    start_time = models.TimeField()
    end_time = models.TimeField()
    is_active = models.BooleanField(default=True)
    
    class Meta:
        ordering = ['day_of_week', 'start_time']
    
    def __str__(self):
        return f"{self.get_day_of_week_display()} {self.start_time}-{self.end_time}"

class PickupLocation(models.Model):
    vendor = models.ForeignKey(User, on_delete=models.CASCADE, related_name='pickup_locations')
    location = models.ForeignKey(VendorLocation, on_delete=models.CASCADE)
    name = models.CharField(max_length=100)
    instructions = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)
    
    def __str__(self):
        return f"{self.vendor.username} - {self.name}"

class PickupTimeSlot(models.Model):
    pickup_location = models.ForeignKey(PickupLocation, on_delete=models.CASCADE, related_name='time_slots')
    date = models.DateField()
    start_time = models.TimeField()
    end_time = models.TimeField()
    capacity = models.IntegerField(default=10)  # Max orders per slot
    booked_count = models.IntegerField(default=0)
    is_available = models.BooleanField(default=True)
    
    class Meta:
        ordering = ['date', 'start_time']
        unique_together = ['pickup_location', 'date', 'start_time']
    
    def __str__(self):
        return f"{self.date} {self.start_time}-{self.end_time}"
    
    @property
    def available_capacity(self):
        return self.capacity - self.booked_count
    
    def is_bookable(self):
        return self.is_available and self.available_capacity > 0

class DeliveryOption(models.Model):
    DELIVERY_TYPES = [
        ('STANDARD', 'Standard Delivery'),
        ('EXPRESS', 'Express Delivery'),
        ('SAME_DAY', 'Same Day Delivery'),
        ('NEXT_DAY', 'Next Day Delivery'),
        ('SCHEDULED', 'Scheduled Delivery'),
        ('PICKUP', 'Store Pickup')
    ]
    
    vendor = models.ForeignKey(User, on_delete=models.CASCADE, related_name='delivery_options')
    delivery_type = models.CharField(max_length=20, choices=DELIVERY_TYPES)
    zone = models.ForeignKey(DeliveryZone, on_delete=models.CASCADE, null=True, blank=True)
    pickup_location = models.ForeignKey(PickupLocation, on_delete=models.CASCADE, null=True, blank=True)
    base_fee = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    fee_per_km = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    min_order_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    estimated_days_min = models.IntegerField(default=1)
    estimated_days_max = models.IntegerField(default=3)
    cutoff_time = models.TimeField(null=True, blank=True)  # Order cutoff time for same day
    is_active = models.BooleanField(default=True)
    
    def __str__(self):
        return f"{self.vendor.username} - {self.get_delivery_type_display()}"
