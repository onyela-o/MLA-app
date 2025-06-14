import pytest
from app.schemas import ActivityCreate
from pydantic import ValidationError


def test_valid_activity_schema():
    data = {
        "title": "Test Yoga",
        "category": "yoga",
        "day": ["Monday"],
        "time": "08:00",
        "location": "Studio A",
        "contact_email": "test@example.com",
    }
    activity = ActivityCreate(**data)
    assert activity.title == "Test Yoga"


def test_raises_validation_error_when_invalid_email():
    data = {
        "title": "Bad Email Test",
        "category": "yoga",
        "day": ["Monday"],
        "time": "08:00",
        "location": "Studio A",
        "contact_email": "not-an-email",
    }
    with pytest.raises(ValidationError):
        ActivityCreate(**data)


def test_raises_validation_error_when_invalid_day():
    data = {
        "title": "Test",
        "category": "yoga",
        "day": ["Moonday"],  # Invalid day
        "time": "08:00",
        "location": "Studio A",
        "contact_email": "test@example.com",
    }
    with pytest.raises(ValidationError) as e:
        ActivityCreate(**data)

    assert "Input should be" in str(e.value)
    assert "Monday" in str(e.value)


def test_raises_validation_error_when_missing_required_fields():
    data = {
        # 'title' is missing
        "category": "yoga",
        "day": ["Monday"],
        "time": "08:00",
        "location": "Studio A",
        "contact_email": "test@example.com",
    }
    with pytest.raises(ValidationError) as e:
        ActivityCreate(**data)

    assert "title" in str(e.value)
