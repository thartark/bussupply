from django.core.management.base import BaseCommand
from django.contrib.auth.models import User, Group
from marketplace.models import (
    VendorStorefront, ProductCategory, Product,
    ProductImage, VolumeDiscount
)
from finance.models import TaxConfiguration
from delivery.models import VendorLocation, DeliveryZone
import random
from datetime import time
import json

class Command(BaseCommand):
    help = 'Seed initial data for LocalBus marketplace'
    
    def handle(self, *args, **kwargs):
        self.stdout.write('Seeding initial data...')
        
        # Create groups
        vendor_group, created = Group.objects.get_or_create(name='Vendor')
        buyer_group, created = Group.objects.get_or_create(name='Buyer')
        
        # Create sample vendors
        vendors_data = [
            {
                'username': 'fresh_foods',
                'email': 'fresh@example.com',
                'store_name': 'Fresh Foods Market',
                'description': 'Local organic produce and groceries',
                'category': 'Groceries'
            },
            {
                'username': 'office_supply',
                'email': 'office@example.com',
                'store_name': 'Office Supply Co.',
                'description': 'Office supplies and equipment',
                'category': 'Office Supplies'
            },
            {
                'username': 'hardware_store',
                'email': 'hardware@example.com',
                'store_name': 'Local Hardware',
                'description': 'Tools and hardware supplies',
                'category': 'Hardware'
            },
        ]
        
        for vendor_data in vendors_data:
            user, created = User.objects.get_or_create(
                username=vendor_data['username'],
                defaults={'email': vendor_data['email']}
            )
            user.groups.add(vendor_group)
            
            storefront, created = VendorStorefront.objects.get_or_create(
                vendor=user,
                defaults={
                    'store_name': vendor_data['store_name'],
                    'description': vendor_data['description'],
                    'store_url': vendor_data['username'],
                    'contact_email': vendor_data['email'],
                    'contact_phone': f'555-{random.randint(100,999)}-{random.randint(1000,9999)}',
                    'business_hours': {
                        'Monday': {'open': '09:00', 'close': '18:00'},
                        'Tuesday': {'open': '09:00', 'close': '18:00'},
                        'Wednesday': {'open': '09:00', 'close': '18:00'},
                        'Thursday': {'open': '09:00', 'close': '18:00'},
                        'Friday': {'open': '09:00', 'close': '18:00'},
                        'Saturday': {'open': '10:00', 'close': '16:00'},
                    },
                    'verified': True
                }
            )
            
            # Create vendor location
            location, created = VendorLocation.objects.get_or_create(
                vendor=user,
                defaults={
                    'location_type': 'STORE',
                    'name': 'Main Store',
                    'address': f'{random.randint(100,999)} Main St',
                    'city': 'Anytown',
                    'state': 'CA',
                    'country': 'US',
                    'postal_code': '12345',
                    'latitude': 37.7749 + random.uniform(-0.1, 0.1),
                    'longitude': -122.4194 + random.uniform(-0.1, 0.1),
                    'is_primary': True
                }
            )
            
            # Create delivery zone
            DeliveryZone.objects.get_or_create(
                vendor=user,
                name='Local Delivery',
                defaults={
                    'zone_type': 'RADIUS',
                    'radius_km': 25,
                    'delivery_fee': 5.99,
                    'min_order_amount': 25.00,
                    'estimated_delivery_days': 1,
                    'supports_same_day': True,
                    'supports_next_day': True
                }
            )
            
            # Create tax configuration
            TaxConfiguration.objects.get_or_create(
                vendor=user,
                jurisdiction='CA',
                defaults={
                    'tax_type': 'SALES',
                    'tax_rate': 8.25,
                    'is_compound': False,
                    'applies_to_shipping': False,
                    'effective_from': '2024-01-01'
                }
            )
        
        # Create product categories
        categories_data = [
            {'name': 'Groceries', 'slug': 'groceries'},
            {'name': 'Office Supplies', 'slug': 'office-supplies'},
            {'name': 'Hardware', 'slug': 'hardware'},
            {'name': 'Electronics', 'slug': 'electronics'},
            {'name': 'Clothing', 'slug': 'clothing'},
            {'name': 'Home & Garden', 'slug': 'home-garden'},
        ]
        
        for cat_data in categories_data:
            ProductCategory.objects.get_or_create(
                slug=cat_data['slug'],
                defaults={'name': cat_data['name']}
            )
        
        self.stdout.write(self.style.SUCCESS('Successfully seeded initial data!'))
