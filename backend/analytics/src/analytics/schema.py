import logging
from datetime import datetime
from typing import List

import strawberry
from analytics.db import DATE_FORMAT, ExerciseDB
from pydantic import BaseModel, Field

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


@strawberry.type
class Query:
    @strawberry.field
    def exercises(self) -> List[Exercise]:
        """Query to get all exercises from the database"""
        return [
            Exercise.from_pydantic(ExerciseModel.from_dict(exercise))
            for exercise in ExerciseDB.get_all_exercises()
        ]

    # @strawberry.field
    # def stats(self) -> List[ExerciseStats]:
    #    pass
    #    """Query to get aggregated stats grouped by exerciseType"""

    # @strawberry.field
    # def user_stats(self, username: str) -> List[ExerciseStats]:
    #    pass
    #    """Query to get aggregated stats for a specific user"""

    # @strawberry.field
    #    """Query to get weekly aggregated stats for a specific user"""
    # def weekly_user_stats(self, username: str, start_date: str, end_date: str) -> List[ExerciseStats]:
    #    pass
