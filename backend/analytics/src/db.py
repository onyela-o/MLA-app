import os
from typing import List

from dotenv import load_dotenv
from pymongo import MongoClient

load_dotenv()
mongo_uri = os.getenv('MONGO_URI')
mongo_db = os.getenv('MONGO_DB')

client = MongoClient(mongo_uri)
db = client[mongo_db]

DATE_FORMAT = "%Y-%m-%d"

class ExerciseDB:

    @staticmethod
    def get_all_exercises() -> List[dict]:
        """Get all exercises from the database"""
        exercises = db.exercises.find()
        return list(exercises)