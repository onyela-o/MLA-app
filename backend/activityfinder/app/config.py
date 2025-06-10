from dotenv import load_dotenv
from pydantic_settings import BaseSettings

# For local dev, load .env
load_dotenv()

class Settings(BaseSettings):
    database_url: str
    redis_url: str

# reads from the Docker environment
settings = Settings() # pyright: ignore[reportCallIssue]