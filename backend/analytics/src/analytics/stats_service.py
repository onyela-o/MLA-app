from datetime import datetime, timedelta

from pymongo.collection import Collection

from analytics.db_connection import DATE_FORMAT

# Document Keys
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
        
        
    def update_exercise_duration(self, username: str, exercise_type: str, new_duration: int) -> dict:
        collection = self.collection

        print(f"Searching for: username={username}, exercise_type={exercise_type}")

        latest_entry = collection.find_one(
            {
                "username": {"$regex": f"^{username}$", "$options": "i"},
                "exerciseType": {"$regex": f"^{exercise_type}$", "$options": "i"}
            },
            sort=[("date", -1)]
        )

        if not latest_entry:
            print("No matching document found.")
            return {"exerciseType": exercise_type, "totalDuration": 0}

        print("Found latest entry:", latest_entry)

      
        collection.update_one(
            {"_id": latest_entry["_id"]},
            {"$set": {"duration": int(new_duration)}}
        )

        updated_document = collection.find_one({"_id": latest_entry["_id"]})
        print("After update:", updated_document)

        # Aggregation pipeline again
        pipeline = [
            {
                "$match": {
                "username": {"$regex": f"^{username}$", "$options": "i"},
                "exerciseType": {"$regex": f"^{exercise_type}$", "$options": "i"}
            }
        },
        {
            "$group": {
                "_id": "$exercise_type",
                "totalDuration": {"$sum": "$duration"},
            }
          }
        ]

        summary = list(collection.aggregate(pipeline))
        print("Aggregation:", summary)

        return {
        "exerciseType": exercise_type,
        "totalDuration": summary[0]["totalDuration"] if summary else 0
    }

    def delete_user_single_exercise(self, username: str, exercise_type: str) -> dict:
        collection = self.collection

        print(f"Deleting exercise for: username={username}, exercise_type={exercise_type}")

        result = collection.delete_one(
            {
                "username": {"$regex": f"^{username}$", "$options": "i"},
                "exerciseType": {"$regex": f"^{exercise_type}$", "$options": "i"}
            }
        )

        if result.deleted_count == 0:
            print("No matching document found to delete.")
            return {"exerciseType": exercise_type, "totalDuration": 0}

        print(f"Deleted {result.deleted_count} document(s).")

        # Return a summary of the deleted exercise
        return {"exerciseType": exercise_type, "totalDuration": 0}