import os
from typing import List

from dotenv import load_dotenv
from pymongo import MongoClient
from pymongo.collection import Collection

DATE_FORMAT = "%Y-%m-%d"


def connect_to_mongodb():
    load_dotenv()
    mongo_uri = os.getenv("MONGO_URI")
    mongo_db = os.getenv("MONGO_DB")

    client = MongoClient(mongo_uri)
    return client[mongo_db]


db = connect_to_mongodb()


class ExerciseDB:
    @staticmethod
    def get_exercises_list() -> List[dict]:
        """Returns a list of all exercises from the database"""
        exercises = db.exercises.find()
        return list(exercises)

    @staticmethod
    def get_exercises_collection() -> Collection:
        """Returns the raw MongoDB collection for advanced operations"""
        return db.exercises
