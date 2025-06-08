from app import schemas, service
from app.enums import Weekday
from fastapi import HTTPException

def create_pilates_activity(db):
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
        external_id=None
    )
    return service.create_activity(db, activity)

def test_create_activity(db):
    activity = create_pilates_activity(db)
    assert activity.id is not None
    assert activity.title == "Core Pilates"

def test_search_by_category(db):
    create_pilates_activity(db)
    results = service.search_activities(db, category="pilates")
    assert len(results) == 1
    assert results[0].category == "pilates"

def test_search_by_day(db):
    create_pilates_activity(db)
    results = service.search_activities(db, day=Weekday.wednesday.value)
    assert len(results) == 1
    assert Weekday.wednesday.value in results[0].day

def test_search_by_query(db):
    create_pilates_activity(db)
    results = service.search_activities(db, query="strength")
    assert len(results) == 1
    assert "strength" in results[0].description

def test_search_combined_filters(db):
    create_pilates_activity(db)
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
        external_id=None
    )

    service.create_activity(db, activity2)
    results = service.search_activities(db, day=Weekday.monday.value)
    assert len(results) == 2
    titles = [r.title for r in results]
    assert "Core Pilates" in titles
    assert "Beginner Tennis Session" in titles

def test_get_activity_by_id_found(db):
    created = create_pilates_activity(db)
    activity = service.get_activity_by_id(db, created.id)
    assert activity.id == created.id
    assert activity.title == "Core Pilates"

def test_get_activity_by_id_not_found(db):
    try:
        service.get_activity_by_id(db, 9999)
    except HTTPException as e:
        assert e.status_code == 404
        assert e.detail == "Activity not found"