from typing import Generator
from sqlalchemy import MetaData, create_engine
from sqlalchemy.orm import declarative_base, sessionmaker, Session

from app.config import settings

# Base class for all models
# Required for table creation and Alembic migrations
Base = declarative_base()

# Load the database URL from .env file
DATABASE_URL = settings.database_url

# Sets up the database engine and handles connections to the DB
engine = create_engine(DATABASE_URL)

# Sets up a factory that creates new sessions to interact with the DB
SessionLocal = sessionmaker(
    autocommit=False,  # Must call commit manually
    autoflush=False,  # Changes are not pushed until commit
    bind=engine,
)

# Metadata object used by Alembic to generate and apply DB migrations
metadata = MetaData()


# Function to provide a database session to each request
# It opens a connection at the start and closes it when the request is done
def get_db() -> Generator[Session, None, None]:
    db_session = SessionLocal()
    try:
        yield db_session
    finally:
        db_session.close()
