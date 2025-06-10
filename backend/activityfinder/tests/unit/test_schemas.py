import pytest
from pydantic import ValidationError
from app.schemas import ActivityCreate

def test_valid_activity_schema():
    data = {
        "title": "Test Yoga",
        "category": "yoga",
        "day": ["Monday"],
        "time": "08:00",
        "location": "Studio A",
        "contact_email": "test@example.com"
    }
    activity = ActivityCreate(**data)
    assert activity.title == "Test Yoga"

def test_invalid_email():
    data = {
        "title": "Bad Email Test",
        "category": "yoga",
        "day": ["Monday"],
        "time": "08:00",
        "location": "Studio A",
        "contact_email": "not-an-email"
    }
    with pytest.raises(ValidationError):
        ActivityCreate(**data)
