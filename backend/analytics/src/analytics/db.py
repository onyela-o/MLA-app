import os
from typing import List

from dotenv import load_dotenv
from pymongo import MongoClient
from pymongo.collection import Collection

load_dotenv()
mongo_uri = os.getenv('MONGO_URI')
mongo_db = os.getenv('MONGO_DB')

client = MongoClient(mongo_uri)
db = client[mongo_db]

DATE_FORMAT = "%Y-%m-%d"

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
