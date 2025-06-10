from fastapi.testclient import TestClient
from app.main import app
import pytest
    
def test_create_activity_api(client):
    """
    Test POST /activities/ with FastAPI client and PostgreSQL test DB.
    """
    response = client.post("/activities/", json={
        "title": "Test Yoga",
        "description": "Gentle morning class",
        "category": "yoga",
        "day": ["Monday", "Wednesday"],
        "time": "08:00",
        "location": "Studio 1",
        "latitude": "51.5",
        "longitude": "-0.12",
        "organisation": "Wellness Group",
        "contact_email": "test@example.com",
        "source": "manual",
        "external_id": "test-yoga-001"
    })

    assert response.status_code == 201
    data = response.json()
    assert data["title"] == "Test Yoga"
    assert "Monday" in data["day"]
    assert data["category"] == "yoga"
