from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    database_url: str
    redis_url: str

# reads from the Docker environment
settings = Settings() # pyright: ignore[reportCallIssue]