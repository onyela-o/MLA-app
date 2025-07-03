import logging
from datetime import datetime
from typing import List

import strawberry
from pydantic import BaseModel, Field

from analytics.db_connection import DATE_FORMAT, ExerciseDB
from analytics.stats_service import StatsService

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

@strawberry.type
class Mutation:
    @strawberry.mutation
    def update_user_exercise(
        self, username: str, exercise_type: str, new_duration: int
    ) -> ExerciseSummary:
        """Update the total duration for a specific exercise type for a user  ."""
        username = username.lower()
        exercise_type = exercise_type.lower()
        
        print("Updating:", username, exercise_type, new_duration)

        stats_service = StatsService(ExerciseDB.get_exercises_collection())

     
        updated_summary = stats_service.update_exercise_duration(
            username, exercise_type, new_duration
        )

        return ExerciseSummary.from_pydantic(
            ExerciseSummaryModel(**updated_summary)
        )
    
    @strawberry.mutation
    def delete_user_single_exercise(
        self, username: str, exercise_id: str
    ) -> bool:
        """Delete a single exercise entry for a user by its ID."""
        username = username.lower()
        exercise_id = exercise_id.lower()

        logger.info(f"Deleting exercise {exercise_id} for user {username}")

        stats_service = StatsService(ExerciseDB.get_exercises_collection())
        return stats_service.delete_single_exercise(username, exercise_id
    )
        