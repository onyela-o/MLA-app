from backend.activityfinder.app.enums import ActivityCategory
from pydantic import BaseModel, EmailStr
from pydantic import BaseModel, Field, validator
from typing import Optional, List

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

    class Config:
        orm_mode = True
