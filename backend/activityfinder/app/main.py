from contextlib import asynccontextmanager
from fastapi.middleware.cors import CORSMiddleware

import redis.asyncio as redis
from fastapi import FastAPI
from fastapi.exceptions import RequestValidationError
from fastapi_limiter import FastAPILimiter
from starlette.exceptions import HTTPException

from app.config import settings
from app.error_handlers import (
    http_exception_handler,
    internal_server_error_handler,
    validation_exception_handler,
)
from app.logging_config import setup_logging
from app.routes import router

setup_logging()

# TODO both URLs should be in env variables or secrets
DEV_ORIGINS = ["http://localhost:3000"]
PROD_ORIGINS = ["https://mla-fitness-tracker.web.app"]

ALLOWED_ORIGINS = DEV_ORIGINS + PROD_ORIGINS

@asynccontextmanager
async def lifespan(app: FastAPI):
    redis_client = redis.from_url(
        settings.redis_url, encoding="utf-8", decode_responses=True
    )
    await FastAPILimiter.init(redis_client)
    yield


app = FastAPI(title="Activity Finder Service", lifespan=lifespan)

app.add_exception_handler(HTTPException, http_exception_handler)
app.add_exception_handler(RequestValidationError, validation_exception_handler)
app.add_exception_handler(Exception, internal_server_error_handler)

app.include_router(router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["Authorization", "Content-Type"], 
)