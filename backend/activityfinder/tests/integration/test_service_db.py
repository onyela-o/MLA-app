import pytest
from app import schemas, service
from app.enums import Weekday
from fastapi import HTTPException

pytestmark = pytest.mark.skip(reason="Skipped: integration test not included in CI yet")


def create_pilates_activity(test_db):
    activity = schemas.ActivityCreate(
        title="Core Pilates",
        description="A mat-based Pilates class focusing on core strength",
        category="pilates",
        day=[Weekday.monday.value, Weekday.wednesday.value],
        time="09:00",
        location="Wellness Room 2, Balance Studio",
        latitude="51.5074",
        longitude="-0.1278",
        organisation="Balance Studio",
        contact_email="hello@balancestudio.com",
        source="manual",
        external_id=None,
    )
    return service.create_activity(test_db, activity)


def test_create_activity(test_db):
    activity = create_pilates_activity(test_db)
    assert activity.id is not None
    assert activity.title == "Core Pilates"


def test_search_by_category(test_db):
    create_pilates_activity(test_db)
    results = service.search_activities(test_db, category="pilates")
    assert len(results) == 1
    assert results[0].category == "pilates"


def test_search_by_day(test_db):
    create_pilates_activity(test_db)
    results = service.search_activities(test_db, day=Weekday.wednesday.value)
    assert len(results) == 1
    assert Weekday.wednesday.value in results[0].day


def test_search_by_query(test_db):
    create_pilates_activity(test_db)
    results = service.search_activities(test_db, query="strength")
    assert len(results) == 1
    assert "strength" in results[0].description


def test_search_combined_filters(test_db):
    create_pilates_activity(test_db)
    activity2 = schemas.ActivityCreate(
        title="Beginner Tennis Session",
        description="Coaching for new players.",
        category="sport",
        day=[Weekday.monday.value],
        time="11:00",
        location="Park Courts",
        latitude="51.5000",
        longitude="-0.1200",
        organisation="City Tennis Club",
        contact_email="contact@tennisclub.co.uk",
        source="manual",
        external_id=None,
    )

    service.create_activity(test_db, activity2)
    results = service.search_activities(test_db, day=Weekday.monday.value)
    assert len(results) == 2
    titles = [r.title for r in results]
    assert "Core Pilates" in titles
    assert "Beginner Tennis Session" in titles


def test_get_activity_by_id_found(test_db):
    created = create_pilates_activity(test_db)
    activity = service.get_activity_by_id(test_db, created.id)
    assert activity.id == created.id
    assert activity.title == "Core Pilates"


def test_get_activity_by_id_not_found(test_db):
    try:
        service.get_activity_by_id(test_db, 9999)
    except HTTPException as e:
        assert e.status_code == 404
        assert e.detail == "Activity not found"
