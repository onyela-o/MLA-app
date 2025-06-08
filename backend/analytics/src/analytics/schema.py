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



    @strawberry.field(name="userExerciseEntries")
    def user_exercise_entries(
        self, username: str, start_date: str, end_date: str
    ) -> List[Exercise]:
        all_exercises = ExerciseDB.get_exercises_list()


        start_dt = datetime.strptime(start_date, DATE_FORMAT)
        end_dt = datetime.strptime(end_date, DATE_FORMAT)

        filtered = []
        for ex in all_exercises:
            ex_dt = ex["date"]
            if isinstance(ex_dt, str):
                try:
                    ex_dt = datetime.strptime(ex_dt, DATE_FORMAT)
                except ValueError:
                    continue  

            if (
                ex["username"].lower() == username.lower()
                and start_dt <= ex_dt <= end_dt
            ):
                ex["date"] = ex_dt.strftime(DATE_FORMAT)  
                filtered.append(ex)

        return [Exercise.from_pydantic(ExerciseModel.from_dict(ex)) for ex in filtered]


@strawberry.type
class Mutation:
    @strawberry.mutation
    def update_exercise_entry(
        self,
        username: str,
        date: str,
        exercise_type: str,
        duration: int,
        description: str
    ) -> bool:
        stats_service = StatsService(ExerciseDB.get_exercises_collection())

        success = stats_service.update_exercise_entry(
            username, date, exercise_type, duration, description
        )

        print(f"[DEBUG] Update attempted for {username} on {date} | Success: {success}")
        return success







