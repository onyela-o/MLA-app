from unittest.mock import MagicMock, patch

import pytest
from analytics import db_connection
from analytics.db_connection import ExerciseDB
from pymongo.errors import ServerSelectionTimeoutError

mock_exercises = [{"username": "charlotte", "duration": 30}]
db_path = "analytics.db_connection.db"
        
@pytest.fixture
def mock_db():
    mock_exercises_db = MagicMock()
    mock_exercises_db.find.return_value = mock_exercises
    return mock_exercises_db

def test_get_all_exercises(mock_db):
    with patch(db_path) as mock_db_instance:
        mock_db_instance.exercises = mock_db
        exercises_list = ExerciseDB.get_exercises_list()
        assert exercises_list == mock_exercises


def test_get_exercises_collection(mock_db):
    with patch(db_path) as mock_db_instance:
        mock_db_instance.exercises = mock_db
        collection = ExerciseDB.get_exercises_collection()
        assert collection == mock_db