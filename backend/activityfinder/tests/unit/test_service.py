from unittest.mock import MagicMock, patch

import pytest
from app import models, schemas, service
from app.enums import Weekday
from fastapi import HTTPException
from sqlalchemy.exc import SQLAlchemyError

"""
Unit tests for service layer.

These tests use mocks to validate:
- Correct behavior of service functions
- Handling of DB session methods (.add, .commit, .rollback)
- Expected HTTPException responses for errors

Note: No DB or query logic is executed.
"""


PATCH_ACTIVITY_MODEL = "app.service.models.Activity"


def make_activity_data():
    return schemas.ActivityCreate(
        title="Yoga",
        description="Morning yoga",
        category="yoga",
        day=[Weekday.monday.value],
        time="08:00",
        location="Studio A",
        latitude="0.0",
        longitude="0.0",
        organisation="Zen Club",
        contact_email="zen@example.com",
        source="manual",
        external_id=None,
    )


def test_create_activity_success():
    fake_db = MagicMock()
    mock_activity = MagicMock(spec=models.Activity)
    activity_data = make_activity_data()

    with patch(PATCH_ACTIVITY_MODEL, return_value=mock_activity):
        result = service.create_activity(fake_db, activity_data)

    fake_db.add.assert_called_once_with(mock_activity)
    fake_db.commit.assert_called_once()
    fake_db.refresh.assert_called_once_with(mock_activity)
    assert result == mock_activity


def test_create_activity_db_error():
    fake_db = MagicMock()
    activity_data = MagicMock()

    with patch(PATCH_ACTIVITY_MODEL, side_effect=SQLAlchemyError("fail")):
        with pytest.raises(HTTPException) as exc:
            service.create_activity(fake_db, activity_data)

    fake_db.rollback.assert_called_once()
    assert exc.value.status_code == 500
    assert exc.value.detail == "Internal server error"


def test_search_activities_returns_db_results():
    fake_db = MagicMock()
    fake_results = [MagicMock(), MagicMock()]
    fake_db.query().all.return_value = fake_results

    results = service.search_activities(fake_db)

    assert results == fake_results


def test_search_activities_db_error():
    fake_db = MagicMock()
    fake_db.query.side_effect = SQLAlchemyError("db error")

    with pytest.raises(HTTPException) as exc:
        service.search_activities(fake_db)

    assert exc.value.status_code == 500
    assert exc.value.detail == "Internal server error"


def test_get_activity_by_id_success():
    fake_db = MagicMock()
    mock_activity = MagicMock()
    fake_db.query().filter().first.return_value = mock_activity

    result = service.get_activity_by_id(fake_db, 1)
    assert result == mock_activity


def test_get_activity_by_id_not_found():
    fake_db = MagicMock()
    fake_db.query().filter().first.return_value = None

    with pytest.raises(HTTPException) as exc:
        service.get_activity_by_id(fake_db, 999)

    assert exc.value.status_code == 404
    assert exc.value.detail == "Activity not found"
