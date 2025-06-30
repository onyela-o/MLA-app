from dotenv import load_dotenv
from pydantic_settings import BaseSettings

# For local dev, load .env
load_dotenv()

class TestSettings(BaseSettings):
    test_database_url: str

# reads from the Docker environment
test_settings = TestSettings() # pyright: ignore[reportCallIssue]