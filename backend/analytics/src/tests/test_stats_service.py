import pytest
from unittest.mock import MagicMock
from datetime import datetime
from analytics.stats_service import StatsService

def test_get_user_stats_returns_correct_data():
    mock_collection = MagicMock()
    mock_collection.aggregate.return_value = [
        {
            "username": "val457",
            "exercises": [
                {"exerciseType": "running", "totalDuration": 120},
                {"exerciseType": "yoga", "totalDuration": 60}
            ]
        }
    ]

    service = StatsService(mock_collection)

    result = service.get_user_stats("val457")

    assert len(result) == 1
    assert result[0]["username"] == "val457"
    assert result[0]["exercises"][0]["exerciseType"] == "running"
    assert result[0]["exercises"][0]["totalDuration"] == 120


def test_parse_date_range_valid():
    service = StatsService(MagicMock())
    start, end = service._parse_date_range("2024-01-01", "2024-01-07")
    
    assert start == datetime(2024, 1, 1)
    assert end == datetime(2024, 1, 8)  # +1 day to include 2024-01-07

def test_parse_date_range_invalid():
    service = StatsService(MagicMock())
    with pytest.raises(ValueError):
        service._parse_date_range("invalid_input", "2024-01-07")
