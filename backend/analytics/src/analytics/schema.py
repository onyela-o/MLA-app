import logging
from datetime import datetime
from typing import List, Optional

import strawberry
from pydantic import BaseModel, Field

from analytics.db_connection import DATE_FORMAT, ExerciseDB
from analytics.stats_service import StatsService
from analytics.utils.streaks import compute_streaks

logger = logging.getLogger(__name__)


class ExerciseModel(BaseModel):
    # id: str = Field(..., alias='_id') # TODO should not expose id
    username: str
    date: str
    description: str
    duration: int
    exercise_type: str = Field(..., alias="exerciseType")

    class Config:
        from_attributes = True

    @classmethod
    def from_dict(cls, data: dict):
        if isinstance(data.get("date"), datetime):
            data["date"] = data["date"].strftime(DATE_FORMAT)

        return cls(**data)


@strawberry.experimental.pydantic.type(model=ExerciseModel, all_fields=True)
class Exercise:
    pass


class ExerciseSummaryModel(BaseModel):
    exerciseType: str
    totalDuration: float


@strawberry.experimental.pydantic.type(model=ExerciseSummaryModel, all_fields=True)
class ExerciseSummary:
    pass


class UserSummaryModel(BaseModel):
    username: str
    exercises: List[ExerciseSummaryModel]


@strawberry.experimental.pydantic.type(model=UserSummaryModel, all_fields=True)
class UserSummary:
    pass

@strawberry.type
class StreakSummary:
    totalDays: int
    longestStreak: int
    currentStreak: int
    lastDateInStreak: datetime
@strawberry.type
class Query:
    @strawberry.field
    def exercises(self) -> List[Exercise]:
        """Query to get all exercises from the database"""
        return [
            Exercise.from_pydantic(ExerciseModel.from_dict(exercise))
            for exercise in ExerciseDB.get_exercises_list()
        ]

    @strawberry.field
    def users_stats(self) -> List[UserSummary]:
        """Query to get aggregated stats grouped by username"""
        stats_service = StatsService(ExerciseDB.get_exercises_collection())
        stats = stats_service.get_all_users_stats()
        return [UserSummary.from_pydantic(UserSummaryModel(**stat)) for stat in stats]

    @strawberry.field
    def user_stats(self, username: str) -> List[ExerciseSummary]:
        """Query to get aggregated stats for a specific user"""
        stats_service = StatsService(ExerciseDB.get_exercises_collection())
        stats = stats_service.get_user_stats(username)
        return [
            ExerciseSummary.from_pydantic(ExerciseSummaryModel(**exercise))
            for user in stats
            for exercise in user.get("exercises", [])
        ]

    @strawberry.field
    def weekly_user_stats(
        self, username: str, start_date: str, end_date: str
    ) -> List[ExerciseSummary]:
        """Query to get weekly aggregated stats for a specific user"""
        stats_service = StatsService(ExerciseDB.get_exercises_collection())
        stats = stats_service.get_user_weekly_stats(username, start_date, end_date)
        return [
            ExerciseSummary.from_pydantic(ExerciseSummaryModel(**stat))
            for stat in stats
        ]

    @strawberry.field
    def user_activities(self, username: str) -> List[Exercise]:
        """Query to get all activities for a specific user in ascending order"""
        stats_service = StatsService(ExerciseDB.get_exercises_collection())
        all_activities = [
            Exercise.from_pydantic(ExerciseModel.from_dict(doc))
            for doc in stats_service.get_user_activities(username)
        ]
        return all_activities

    @strawberry.field
    def user_streak_summary(self, username: str) -> Optional[StreakSummary]:
        """Query to return the user's current and longest activity streaks."""
        stats_service = StatsService(ExerciseDB.get_exercises_collection())
        activity_dates = stats_service.get_user_activity_dates(username)

        if not activity_dates:
            return None

        streaks = compute_streaks(activity_dates)

        return StreakSummary(
            totalDays=streaks["totalDays"],
            longestStreak=streaks["longestStreak"],
            currentStreak=streaks["currentStreak"],
            lastDateInStreak=streaks["lastDateInStreak"],
    )

    @strawberry.field
    def delete_user_exercise(self, username: str, exercise_id: str) -> bool:
        """Mutation to delete a specific exercise for a user."""
        stats_service = StatsService(ExerciseDB.get_exercises_collection())
        return stats_service.delete_user_exercise(username, exercise_id)






