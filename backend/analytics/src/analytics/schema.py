import logging
from datetime import datetime
from typing import List

import strawberry
from pydantic import BaseModel, Field

from analytics.db_connection import DATE_FORMAT, ExerciseDB
from analytics.stats_service import StatsService

logger = logging.getLogger(__name__)




class ExerciseModel(BaseModel):
    id: str = Field(..., alias='_id')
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
        if "_id" in data:
            data["_id"] = str(data["_id"])
        return cls(**data)


class ExerciseSummaryModel(BaseModel):
    exerciseType: str
    totalDuration: float


class UserSummaryModel(BaseModel):
    username: str
    exercises: List[ExerciseSummaryModel]




@strawberry.type
class Exercise:
    id: str
    username: str
    date: str
    description: str
    duration: int
    exercise_type: str

    @staticmethod
    def from_model(model: ExerciseModel) -> "Exercise":
        return Exercise(
            id=model.id,
            username=model.username,
            date=model.date,
            description=model.description,
            duration=model.duration,
            exercise_type=model.exercise_type
        )


@strawberry.experimental.pydantic.type(model=ExerciseSummaryModel, all_fields=True)
class ExerciseSummary:
    pass


@strawberry.experimental.pydantic.type(model=UserSummaryModel, all_fields=True)
class UserSummary:
    pass




@strawberry.type
class Query:
    @strawberry.field
    def exercises(self) -> List[Exercise]:
        return [
            Exercise.from_model(ExerciseModel.from_dict(ex))
            for ex in ExerciseDB.get_exercises_list()
        ]

    @strawberry.field
    def users_stats(self) -> List[UserSummary]:
        stats_service = StatsService(ExerciseDB.get_exercises_collection())
        stats = stats_service.get_all_users_stats()
        return [UserSummary.from_pydantic(UserSummaryModel(**stat)) for stat in stats]

    @strawberry.field
    def user_stats(self, username: str) -> List[ExerciseSummary]:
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

        return [Exercise.from_model(ExerciseModel.from_dict(ex)) for ex in filtered]




@strawberry.type
class Mutation:
    @strawberry.mutation
    def update_exercise_entry(
        self,
        id: str,
        duration: int,
        description: str
    ) -> bool:
        collection = ExerciseDB.get_exercises_collection()
        from bson import ObjectId

        result = collection.update_one(
            {"_id": ObjectId(id)},
            {"$set": {"duration": duration, "description": description}}
        )
        print(f"[DEBUG] Update by ID: matched={result.matched_count}, modified={result.modified_count}")
        return result.modified_count > 0








