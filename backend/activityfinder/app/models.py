from sqlalchemy import Column, Integer, String, Text
from sqlalchemy.dialects.postgresql import ARRAY
from app.db import Base

class Activity(Base):
    __tablename__ = "activities"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    category = Column(String, nullable=False, index=True)  # stores the Enum value as string
    day = Column(ARRAY(String), nullable=True)                # comma-separated: "Mon,Tue"
    time = Column(String, nullable=True)
    location = Column(String, nullable=True)
    latitude = Column(String, nullable=True)
    longitude = Column(String, nullable=True)
    organisation = Column(String, nullable=True)
    contact_email = Column(String, nullable=True)
    source = Column(String, nullable=True)
    external_id = Column(String, nullable=True)

    def __repr__(self):
        return f"<Activity(title='{self.title}', category='{self.category}', location='{self.location}')>"