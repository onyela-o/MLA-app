from pydantic_settings import BaseSettings

class TestSettings(BaseSettings):
    test_database_url: str

# reads from the Docker environment
test_settings = TestSettings() # pyright: ignore[reportCallIssue]