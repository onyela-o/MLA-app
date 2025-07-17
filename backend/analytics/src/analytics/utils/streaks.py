import pandas as pd
from typing import List, Optional, Union 
from datetime import datetime

def compute_streaks(dates: List[datetime]) ->  dict[str, Optional[Union[int, datetime]]]:
    """
    Compute the longest and current streaks of consecutive daily activities from a list of dates.
    A streak is defined as a sequence of dates where each date is exactly one day after the previous date.
    This function returns the longest streak found, the current streak up to the latest date, and the last
    date in the current streak.
    Args:
        dates (List[datetime]): A list of datetime objects representing activity dates.
    Returns:
        dict: A dictionary with the following keys:
            - 'totalDays' (int): The total number of unique days of excerise.
            - 'longestStreak' (int): The length of the longest consecutive-day streak.
            - 'currentStreak' (int): The length of the current consecutive-day streak ending with the latest date.
            - 'lastDateInStreak' (datetime or None): The last date in the current streak, or None if input is empty.
    Example:
        >>> compute_streaks([
            datetime(2025, 6, 1),
            datetime(2025, 6, 2),
            datetime(2025, 6, 3),
            datetime(2025, 6, 5),
            datetime(2025, 6, 6)
        ])
        {'totalDays': 5, 'longestStreak': 3, 'currentStreak': 2, 'lastDateInStreak': datetime.datetime(2025, 6, 6)}
    """

    if not dates:
        return {"totalDays": 0, "longestStreak": 0, "currentStreak": 0, "lastDateInStreak": None}

    # Create pandas Series of dates sorted and deduplicated
    days = pd.Series(pd.to_datetime(sorted(set(dates))))

    # Calculate difference in days between consecutive dates
    diff = days.diff().dt.days.fillna(1)

    # Identify streak breaks where difference > 1 day
    streak_id = (diff > 1).cumsum()

    # Calculate lengths of each streak group
    streak_lengths = streak_id.value_counts().sort_index()

    longest_streak = streak_lengths.max()

    # Current streak
    today = datetime.now().date()
    last_exercise_date = days.iloc[-1].date()

    if (today - last_exercise_date).days == 0:
        # User has exercised today
        current_streak = streak_lengths.iloc[-1]
    elif (today - last_exercise_date).days == 1:
        # User hasn't exercised today, but streak is still valid as they still have time to exercise
        current_streak = streak_lengths.iloc[-1]
    else:
        # Streak is broken
        current_streak = 0

    last_date_in_streak = days.iloc[-1]

    return {
        "totalDays": len(days),
        "longestStreak": int(longest_streak),
        "currentStreak": int(current_streak),
        "lastDateInStreak": last_date_in_streak.to_pydatetime()
    }