from typing import Optional, List
from pydantic import BaseModel, EmailStr, ConfigDict
from app.enums import ActivityCategory

class ActivityBase(BaseModel):
    title: str
    description: Optional[str]
    category: ActivityCategory
    day: Optional[List[str]] = []
    time: Optional[str]
    location: Optional[str]
    latitude: Optional[str]
    longitude: Optional[str]
    organisation: Optional[str]
    contact_email: Optional[EmailStr]
    source: Optional[str] = "manual"
    external_id: Optional[str]

class ActivityCreate(ActivityBase):
    pass

class ActivityOut(ActivityBase):
    id: int

    model_config = ConfigDict(from_attributes=True)

class PaginatedActivityResponse(BaseModel):
    total: int
    items: List[ActivityOut]