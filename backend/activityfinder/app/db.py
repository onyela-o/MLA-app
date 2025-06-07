from sqlalchemy import create_engine, MetaData
from sqlalchemy.orm import sessionmaker, declarative_base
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
    autocommit=False,   # Must call commit manually
    autoflush=False,    # Changes are not pushed until commit
    bind=engine)

# Metadata object used by Alembic to generate and apply DB migrations
metadata = MetaData()