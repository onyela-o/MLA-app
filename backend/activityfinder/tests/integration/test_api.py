import pytest

pytestmark = pytest.mark.skip(reason="Skipped: integration test not included in CI yet")

@pytest.fixture
def valid_activity_payload():
    return {
        "title": "Test Yoga",
        "description": "Beginners morning class",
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
    }


def test_create_activity_api(client, valid_activity_payload):
    response = client.post("/activities/", json=valid_activity_payload)
    assert response.status_code == 201
    data = response.json()

    for key in ["title", "description", "category", "day", "time", "location",
                "latitude", "longitude", "organisation", "contact_email", "source", "external_id"]:
        assert key in data
        if key in valid_activity_payload:
            assert data[key] == valid_activity_payload[key]

def test_create_activity_invalid_payload(client):
    response = client.post("/activities/", json={"title": "Missing fields"})
    assert response.status_code == 422