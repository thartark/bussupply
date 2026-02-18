import math
from django.contrib.gis.geos import Point
from django.contrib.gis.measure import D
from geopy.distance import geodesic

def calculate_distance(lat1, lon1, lat2, lon2):
    """Calculate distance between two points in kilometers"""
    return geodesic((lat1, lon1), (lat2, lon2)).kilometers

def get_nearby_vendors(latitude, longitude, radius_km, vendor_type=None):
    """Get vendors within a certain radius"""
    from .models import VendorStorefront
    from django.contrib.gis.geos import Point
    from django.contrib.gis.measure import D
    
    user_location = Point(longitude, latitude, srid=4326)
    
    query = VendorStorefront.objects.filter(
        locations__point__distance_lte=(user_location, D(km=radius_km))
    ).annotate(
        distance=Distance('locations__point', user_location)
    ).order_by('distance')
    
    if vendor_type:
        query = query.filter(vendor_type=vendor_type)
    
    return query

def calculate_delivery_fee(vendor, buyer_lat, buyer_lng, order_amount):
    """Calculate delivery fee based on distance and order amount"""
    from .models import DeliveryZone, DeliveryOption
    
    # Get vendor's primary location
    primary_location = vendor.locations.filter(is_primary=True).first()
    if not primary_location:
        return None
    
    # Calculate distance
    distance_km = calculate_distance(
        primary_location.latitude, primary_location.longitude,
        buyer_lat, buyer_lng
    )
    
    # Find applicable delivery zone
    delivery_zone = DeliveryZone.objects.filter(
        vendor=vendor,
        is_active=True
    ).first()
    
    if not delivery_zone:
        return None
    
    # Calculate base fee
    base_fee = delivery_zone.delivery_fee
    
    # Check if free delivery for minimum order amount
    if order_amount >= delivery_zone.min_order_amount and delivery_zone.delivery_fee == 0:
        return 0
    
    # Apply distance-based fee if applicable
    if hasattr(delivery_zone, 'fee_per_km') and delivery_zone.fee_per_km > 0:
        base_fee += delivery_zone.fee_per_km * distance_km
    
    return round(base_fee, 2)

def calculate_tax(order_amount, vendor, buyer_state=None, tax_exempt=False):
    """Calculate tax based on jurisdiction"""
    from finance.models import TaxConfiguration
    
    if tax_exempt:
        return 0
    
    tax_configs = TaxConfiguration.objects.filter(
        vendor=vendor,
        is_active=True,
        effective_from__lte=timezone.now().date(),
        effective_to__gte=timezone.now().date()
    )
    
    if buyer_state:
        tax_configs = tax_configs.filter(jurisdiction=buyer_state)
    
    total_tax = 0
    for config in tax_configs:
        tax_amount = (order_amount * config.tax_rate) / 100
        total_tax += tax_amount
    
    return round(total_tax, 2)

def apply_volume_discount(product, quantity):
    """Apply volume discount to product price"""
    from .models import VolumeDiscount
    
    discounts = VolumeDiscount.objects.filter(
        product=product,
        min_quantity__lte=quantity
    ).order_by('-min_quantity')
    
    if not discounts:
        return float(product.price)
    
    # Get the best discount for this quantity
    best_discount = discounts.first()
    base_price = float(product.price)
    
    if best_discount.discount_type == 'PERCENTAGE':
        discounted_price = base_price * (1 - float(best_discount.discount_value) / 100)
    elif best_discount.discount_type == 'FIXED':
        discounted_price = max(0, base_price - float(best_discount.discount_value))
    elif best_discount.discount_type == 'NEW_PRICE':
        discounted_price = float(best_discount.discount_value)
    else:
        discounted_price = base_price
    
    return round(discounted_price, 2)

def generate_invoice_number():
    """Generate unique invoice number"""
    from datetime import datetime
    import random
    import string
    
    timestamp = datetime.now().strftime('%Y%m%d')
    random_str = ''.join(random.choices(string.ascii_uppercase + string.digits, k=6))
    return f"INV-{timestamp}-{random_str}"

def format_currency(amount):
    """Format amount as currency"""
    return f"${amount:,.2f}"

def get_business_hours_display(business_hours):
    """Format business hours for display"""
    if not business_hours:
        return "Hours not specified"
    
    days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    display = []
    
    for day in days:
        if day in business_hours:
            hours = business_hours[day]
            if hours.get('open') and hours.get('close'):
                display.append(f"{day[:3]}: {hours['open']}-{hours['close']}")
    
    return ', '.join(display)

def check_store_open(vendor):
    """Check if store is currently open based on business hours"""
    from datetime import datetime
    import pytz
    
    if not hasattr(vendor, 'vendorstorefront'):
        return False
    
    business_hours = vendor.vendorstorefront.business_hours
    if not business_hours:
        return True  # Assume always open if no hours specified
    
    now = datetime.now(pytz.UTC)
    current_day = now.strftime('%A')
    current_time = now.strftime('%H:%M')
    
    if current_day not in business_hours:
        return False
    
    hours = business_hours[current_day]
    if not hours.get('open') or not hours.get('close'):
        return False
    
    return hours['open'] <= current_time <= hours['close']
