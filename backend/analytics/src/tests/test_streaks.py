import pytest
from datetime import datetime, timedelta
from analytics.utils.streaks import compute_streaks

def to_dates(date_strs):
    return [datetime.strptime(d, "%Y-%m-%d") for d in date_strs]


def test_compute_streaks_simple_consecutive():
    dates = to_dates(["2025-06-10", "2025-06-11", "2025-06-12"])
    result = compute_streaks(dates)
    assert result["totalDays"] == 3
    assert result["longestStreak"] == 3
    assert result["currentStreak"] == 3
    assert result["lastDateInStreak"] == datetime(2025, 6, 12)


def test_compute_streaks_with_gaps():
    dates = to_dates(["2025-06-10", "2025-06-11", "2025-06-13", "2025-06-14"])
    result = compute_streaks(dates)
    assert result["totalDays"] == 4
    assert result["longestStreak"] == 2  # either 10-11 or 13-14
    assert result["currentStreak"] == 2  # streak ending on 14th
    assert result["lastDateInStreak"] == datetime(2025, 6, 14)


def test_compute_streaks_single_day():
    dates = to_dates(["2025-06-10"])
    result = compute_streaks(dates)
    assert result["totalDays"] == 1
    assert result["longestStreak"] == 1
    assert result["currentStreak"] == 1
    assert result["lastDateInStreak"] == datetime(2025, 6, 10)


def test_compute_streaks_empty():
    result = compute_streaks([])
    assert result["totalDays"] == 0
    assert result["longestStreak"] == 0
    assert result["currentStreak"] == 0
    assert result["lastDateInStreak"] is None


def test_compute_streaks_non_consecutive():
    dates = to_dates(["2025-06-10", "2025-06-12", "2025-06-14"])
    result = compute_streaks(dates)
    assert result["totalDays"] == 3
    assert result["longestStreak"] == 1
    assert result["currentStreak"] == 1
    assert result["lastDateInStreak"] == datetime(2025, 6, 14)

def test_compute_streaks_today_not_exercised():
    # Simulate today as 2025-07-17
    today = datetime(2025, 7, 17)
    dates = to_dates(["2025-07-14", "2025-07-15", "2025-07-16"])  # User exercised Mon, Tue, Wed
    result = compute_streaks(dates)

    assert result["totalDays"] == 3
    assert result["longestStreak"] == 3
    assert result["currentStreak"] == 3  # Streak is still valid as today hasn't ended
    assert result["lastDateInStreak"] == datetime(2025, 7, 16)

def test_compute_streaks_today_exercised():
    # Simulate today as 2025-07-17
    today = datetime(2025, 7, 17)
    dates = to_dates(["2025-07-14", "2025-07-15", "2025-07-16", "2025-07-17"])  # User exercised Mon, Tue, Wed, Thu
    result = compute_streaks(dates)

    assert result["totalDays"] == 4
    assert result["longestStreak"] == 4
    assert result["currentStreak"] == 4  # Streak includes today
    assert result["lastDateInStreak"] == datetime(2025, 7, 17)