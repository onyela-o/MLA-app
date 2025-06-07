from fastapi import FastAPI
from app.logging_config import setup_logging
from app.error_handlers import (
    http_exception_handler,
    validation_exception_handler,
    internal_server_error_handler,
)
from fastapi.exceptions import RequestValidationError
from starlette.exceptions import HTTPException
from app.routes import activities

setup_logging()

app = FastAPI(title="Activity Finder Service")

app.add_exception_handler(HTTPException, http_exception_handler)
app.add_exception_handler(RequestValidationError, validation_exception_handler)
app.add_exception_handler(Exception, internal_server_error_handler)

app.include_router(activities.router)

@app.get("/")
def hello():
    return {"message": "Hello from Activity Finder!"}
