from datetime import datetime, timedelta
from typing import List

from pymongo.collection import Collection

from analytics.db_connection import DATE_FORMAT


USERNAME = "username"
EXERCISE_TYPE = "exerciseType"


class StatsService:
    def __init__(self, exercises_collection: Collection):
        self.collection = exercises_collection

    def get_all_users_stats(self):
        """Get total exercise durations grouped by user and exercise type for all users."""
        return list(self.collection.aggregate(self._build_pipeline_grouped_by_user()))

    def get_user_stats(self, username):
        """Get total exercise durations grouped by exercise type for a specific user."""
        return list(
            self.collection.aggregate(self._build_pipeline_grouped_by_user(username))
        )

    def get_user_activity_dates(self, username: str) -> List[datetime]:
        """Return all activity dates for a user in ascending order."""
        query = {USERNAME: username}
        projection = {"_id": 0, "date": 1}
        results = self.collection.find(query, projection).sort("date", 1)
        return [doc["date"] for doc in results if "date" in doc]

    def get_user_weekly_stats(self, username, start_str, end_str):
        """
        Get exercise stats for a user within a date range, grouped by exercise type.
        Dates must be in 'YYYY-MM-DD' format.
        """
        start_date, end_date = self._parse_date_range(start_str, end_str)
        pipeline = self._build_pipeline_weekly_stats(username, start_date, end_date)
        return list(self.collection.aggregate(pipeline))

    def _build_pipeline_grouped_by_user(self, username=None):
        """
        Build a pipeline to aggregate total exercise durations grouped by exercise type,
        optionally filtered by username.
        """
        pipeline = []

        if username:
            pipeline.append({"$match": {USERNAME: username}})

        pipeline += [
            self._group_by_username_and_exercise_type(),
            self._group_by_username(),
            self._project_username_and_exercises(),
        ]

        return pipeline

    def _build_pipeline_weekly_stats(self, username, start_date, end_date):
        return [
            {
                "$match": {
                    USERNAME: username,
                    "date": {"$gte": start_date, "$lt": end_date},
                }
            },
            {
                "$group": {
                    "_id": {EXERCISE_TYPE: "$exerciseType"},
                    "totalDuration": {"$sum": "$duration"},
                }
            },
            {
                "$project": {
                    "_id": 0,
                    EXERCISE_TYPE: "$_id.exerciseType",
                    "totalDuration": 1,
                }
            },
        ]

    def _group_by_username_and_exercise_type(self):
        return {
            "$group": {
                "_id": {USERNAME: "$username", EXERCISE_TYPE: "$exerciseType"},
                "totalDuration": {"$sum": "$duration"},
            }
        }

    def _group_by_username(self):
        return {
            "$group": {
                "_id": "$_id.username",
                "exercises": {
                    "$push": {
                        EXERCISE_TYPE: "$_id.exerciseType",
                        "totalDuration": "$totalDuration",
                    }
                },
            }
        }

    def _project_username_and_exercises(self):
        return {"$project": {"_id": 0, USERNAME: "$_id", "exercises": 1}}

    def _parse_date_range(self, start_str, end_str):
        """
        Parse a start and end date string into datetime objects.
        The end date includes the entire day (end + 1 day).
        Raises ValueError if format is invalid.
        """
        try:
            start_date = datetime.strptime(start_str, DATE_FORMAT)
            end_date = datetime.strptime(end_str, DATE_FORMAT) + timedelta(days=1)
            return start_date, end_date
        except ValueError as e:
            raise ValueError("Invalid date format") from e
    
    def delete_user_exercise(self, username: str, exercise_id: str):
        """
        Delete a specific exercise for a user by username and exercise ID.
        """
        result = self.collection.delete_one({
            USERNAME: username,
            "_id": exercise_id
        })
        return result.deleted_count > 0

    
        
        
   