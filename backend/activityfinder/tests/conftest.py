import pytest
from app.db import Base, get_db
from app.main import app
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.exc import ArgumentError
from sqlalchemy.orm import sessionmaker

from tests.config import test_settings

db_url = test_settings.test_database_url

if "activities_test" not in db_url:
    raise RuntimeError("URL must point to a test database")

try:
    engine = create_engine(db_url)
except ArgumentError as e:
    raise RuntimeError(f"Invalid TEST_DATABASE_URL: {e}")

TestingSessionLocal = sessionmaker(bind=engine)


@pytest.fixture(scope="function")
def test_db():
    Base.metadata.create_all(bind=engine)
    session = TestingSessionLocal()
    try:
        yield session
    finally:
        session.rollback()
        session.close()
        Base.metadata.drop_all(bind=engine)


@pytest.fixture(scope="function")
def client(test_db):
    def override_get_test_db():
        yield test_db

    app.dependency_overrides[get_db] = override_get_test_db
    client = TestClient(app)
    yield client
    app.dependency_overrides.clear()
