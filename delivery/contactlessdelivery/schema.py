from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime

class ContactlessDeliveryRequest(BaseModel):
    """Schema for ContactlessDelivery requests"""
    order_id: str
    business_id: str
    delivery_address: str
    scheduled_time: Optional[datetime] = None
    special_instructions: Optional[str] = None

class ContactlessDeliveryResponse(BaseModel):
    """Schema for ContactlessDelivery responses"""
    request_id: str
    status: str
    estimated_delivery: Optional[datetime] = None
    tracking_number: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.now)
    
    class Config:
        orm_mode = True
