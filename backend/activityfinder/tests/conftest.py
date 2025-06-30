import pytest
from app.db import Base, get_db
from app.main import app
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.exc import ArgumentError
from sqlalchemy.orm import sessionmaker

from tests.config import test_settings

pytestmark = pytest.mark.skip(reason="Skipped: integration setup not needed for now")

# Load test database URL from test config
db_url = test_settings.test_database_url

# Safety check: prevent accidental test run on non-test DB
if "activities_test" not in db_url:
    raise RuntimeError("URL must point to a test database")

# Create a shared engine for the test session
try:
    engine = create_engine(db_url)
except ArgumentError as e:
    raise RuntimeError(f"Invalid TEST_DATABASE_URL: {e}")

# Create DB schema and shared session for all tests
@pytest.fixture(scope="function")
def test_db():
    Base.metadata.create_all(bind=engine)   # Create tables once for the test DB

    connection = engine.connect()           # Open a shared DB connection
    transaction = connection.begin()        # Begin a transaction for test isolation

    TestingSessionLocal = sessionmaker(bind=connection) # Bind session to connection
    session = TestingSessionLocal()         # Create a session for test use

    try:
        yield session                       # Provide session to tests
    finally:
        session.close()                     # Close session
        transaction.rollback()              # Roll back all test DB changes
        connection.close()                  # Close DB connection


# FastAPI test client using the test DB session
@pytest.fixture(scope="function")
def client(test_db):
    # Override FastAPI's get_db dependency to use the test session
    def override_get_test_db():
        yield test_db

    app.dependency_overrides[get_db] = override_get_test_db
    client = TestClient(app)
    yield client
    app.dependency_overrides.clear()
