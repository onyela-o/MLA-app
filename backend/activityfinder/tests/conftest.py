import pytest
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from app.db import Base

SQLALCHEMY_DATABASE_URL = "sqlite:///:memory:"

engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
TestingSessionLocal = sessionmaker(bind=engine, autocommit=False, autoflush=False)

@pytest.fixture(scope="function")
def db():
    Base.metadata.create_all(bind=engine)
    test_db = TestingSessionLocal()
    try:
        yield test_db
    finally:
        test_db.rollback()
        test_db.close()
        Base.metadata.drop_all(bind=engine)
