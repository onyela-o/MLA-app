import logging
from fastapi import Request, HTTPException
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from starlette.status import (
    HTTP_500_INTERNAL_SERVER_ERROR,
    HTTP_422_UNPROCESSABLE_ENTITY,
)

logger = logging.getLogger(__name__)

async def http_exception_handler(request: Request, exc: HTTPException):
    """
    Handles HTTPExceptions, like 404 Not Found or 403 Forbidden.
    """
    logger.warning(f"HTTP {exc.status_code} on {request.url.path}: {exc.detail}")
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail}
    )

async def internal_server_error_handler(request: Request, exc: Exception):
    """
    Catches any other unexpected exceptions and returns a generic 500 error message.
    """
    logger.exception(f"Unhandled error: {exc}")
    return JSONResponse(
        status_code=HTTP_500_INTERNAL_SERVER_ERROR,
        content={"detail": "An unexpected error occurred. Please try again later."}
    )

async def validation_exception_handler(request: Request, exc: RequestValidationError):
    """
    Handles data validation errors (e.g. missing fields, wrong types).
    """
    logger.warning(f"Validation error at {request.url.path}", exc_info=exc)
    return JSONResponse(
        status_code=HTTP_422_UNPROCESSABLE_ENTITY,
        content={
            "detail": exc.errors(),
            "message": "Invalid input. Please check your request data."
        }
    )