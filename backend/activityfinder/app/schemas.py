from typing import List, Optional

from pydantic import BaseModel, ConfigDict, EmailStr

from app.enums import ActivityCategory, Weekday


class ActivityBase(BaseModel):
    title: str
    description: Optional[str]
    category: ActivityCategory
    day: List[Weekday]
    time: str
    location: str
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


class ActivityResponse(BaseModel):
    total: int
    items: List[ActivityOut]
