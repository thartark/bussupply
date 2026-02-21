from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime

class SameDayDeliveryRequest(BaseModel):
    """Schema for SameDayDelivery requests"""
    order_id: str
    business_id: str
    delivery_address: str
    scheduled_time: Optional[datetime] = None
    special_instructions: Optional[str] = None

class SameDayDeliveryResponse(BaseModel):
    """Schema for SameDayDelivery responses"""
    request_id: str
    status: str
    estimated_delivery: Optional[datetime] = None
    tracking_number: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.now)
    
    class Config:
        orm_mode = True
