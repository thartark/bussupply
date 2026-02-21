import asyncio
import json
from typing import Callable, Dict, Any
from datetime import datetime

class SupplierChatConsumer:
    """Message consumer for SupplierChat"""
    
    def __init__(self, queue_name: str = "supplierchat"):
        self.queue_name = queue_name
        self.handlers: Dict[str, Callable] = {}
        self.running = False
    
    def register_handler(self, message_type: str, handler: Callable):
        """Register a message handler"""
        self.handlers[message_type] = handler
        print(f"Registered handler for {message_type}")
    
    async def start_consuming(self):
        """Start consuming messages"""
        self.running = True
        print(f"Started consuming from queue: {self.queue_name}")
        
        while self.running:
            try:
                # Simulate message consumption
                message = await self.get_next_message()
                if message:
                    await self.process_message(message)
                await asyncio.sleep(1)
            except Exception as e:
                print(f"Error consuming message: {e}")
    
    async def stop_consuming(self):
        """Stop consuming messages"""
        self.running = False
        print(f"Stopped consuming from queue: {self.queue_name}")
    
    async def get_next_message(self) -> Dict[str, Any]:
        """Get next message from queue (to be implemented)"""
        # Implement your message retrieval logic
        return None
    
    async def process_message(self, message: Dict[str, Any]):
        """Process a received message"""
        message_type = message.get('type', 'default')
        handler = self.handlers.get(message_type)
        
        if handler:
            await handler(message)
            print(f"Processed {message_type} message at {datetime.now()}")
        else:
            print(f"No handler for message type: {message_type}")
