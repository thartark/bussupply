import json
from channels.generic.websocket import AsyncWebsocketConsumer
from channels.db import database_sync_to_async
from django.contrib.auth.models import AnonymousUser
from .models import Product, Inventory

class InventoryConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.user = self.scope['user']
        
        if isinstance(self.user, AnonymousUser):
            await self.close()
            return
        
        # Vendor-specific inventory group
        self.vendor_group = f'vendor_{self.user.id}_inventory'
        
        await self.channel_layer.group_add(
            self.vendor_group,
            self.channel_name
        )
        
        await self.accept()
        
        # Send current inventory status
        await self.send_current_inventory()
    
    async def disconnect(self, close_code):
        if hasattr(self, 'vendor_group'):
            await self.channel_layer.group_discard(
                self.vendor_group,
                self.channel_name
            )
    
    async def receive(self, text_data):
        data = json.loads(text_data)
        action = data.get('action')
        
        if action == 'subscribe_product':
            product_id = data.get('product_id')
            await self.subscribe_to_product(product_id)
        elif action == 'get_inventory':
            await self.send_current_inventory()
    
    async def inventory_notification(self, event):
        """Receive inventory notifications"""
        await self.send(text_data=json.dumps({
            'type': 'inventory_update',
            'data': event['message']
        }))
    
    async def critical_inventory_alert(self, event):
        """Receive critical inventory alerts"""
        await self.send(text_data=json.dumps({
            'type': 'critical_alert',
            'data': event['message']
        }))
    
    async def send_current_inventory(self):
        """Send current inventory status"""
        inventory_data = await self.get_inventory_data()
        await self.send(text_data=json.dumps({
            'type': 'initial_inventory',
            'data': inventory_data
        }))
    
    async def subscribe_to_product(self, product_id):
        """Subscribe to updates for a specific product"""
        product_group = f'product_{product_id}_inventory'
        await self.channel_layer.group_add(
            product_group,
            self.channel_name
        )
    
    @database_sync_to_async
    def get_inventory_data(self):
        """Get current inventory data for the vendor"""
        products = Product.objects.filter(vendor=self.user, is_active=True)
        inventory_data = []
        
        for product in products:
            if hasattr(product, 'inventory'):
                inventory = product.inventory
                inventory_data.append({
                    'product_id': product.id,
                    'product_name': product.name,
                    'sku': product.sku,
                    'quantity_on_hand': inventory.quantity_on_hand,
                    'quantity_available': inventory.quantity_available,
                    'quantity_reserved': inventory.quantity_reserved,
                    'low_stock_threshold': inventory.low_stock_threshold,
                    'is_low_stock': inventory.is_low_stock,
                    'needs_reorder': inventory.needs_reorder,
                    'total_value': float(inventory.total_value) if inventory.total_value else 0
                })
        
        return inventory_data

class OrderConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.user = self.scope['user']
        
        if isinstance(self.user, AnonymousUser):
            await self.close()
            return
        
        self.order_group = f'user_{self.user.id}_orders'
        
        await self.channel_layer.group_add(
            self.order_group,
            self.channel_name
        )
        
        await self.accept()
    
    async def disconnect(self, close_code):
        await self.channel_layer.group_discard(
            self.order_group,
            self.channel_name
        )
    
    async def order_update(self, event):
        """Receive order updates"""
        await self.send(text_data=json.dumps({
            'type': 'order_update',
            'data': event['message']
        }))
    
    async def order_notification(self, event):
        """Receive order notifications"""
        await self.send(text_data=json.dumps({
            'type': 'order_notification',
            'data': event['message']
        }))
