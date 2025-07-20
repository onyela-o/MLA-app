import logging
from typing import Optional

from fastapi import APIRouter, Depends, Query
from fastapi_limiter.depends import RateLimiter
from sqlalchemy.orm import Session

from app import service
from app.db import get_db
from app.schemas import ActivityCreate, ActivityOut, ActivityResponse

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/activities", tags=["activities"])


@router.post(
    "/",
    response_model=ActivityOut,
    status_code=201,
    dependencies=[Depends(RateLimiter(times=5, seconds=60))],
)
def create_activity(activity: ActivityCreate, db: Session = Depends(get_db)):
    """
    Create a new activity and save it to the database.

    - **Returns**: The created activity
    - **Status code**: 201 Created
    """
    logger.info("POST /activities/ - Creating activity with title: %s", activity.title)
    created = service.create_activity(db, activity)
    logger.info("Activity created successfully: %s", created)
    return created


@router.get(
    "/",
    response_model=ActivityResponse,
    status_code=200,
    dependencies=[Depends(RateLimiter(times=10, seconds=60))],
)
def list_activities(
    category: Optional[str] = None,
    day: Optional[str] = None,
    query: Optional[str] = None,
    skip: int = Query(0, ge=0),
    limit: int = Query(10, le=100),
    db: Session = Depends(get_db),
):
    """
    Retrieve all activities, optionally filtered by category, day, or search query.

    - **Returns**: A list of matching activities
    - **Status code**: 200 OK
    """
    logger.info(
        "GET /activities/ - Filters: category=%s, day=%s, query=%s, skip=%d, limit=%d",
        category,
        day,
        query,
        skip,
        limit,
    )
    results = service.search_activities(db, category, day, query)
    paginated = results[skip : skip + limit]
    logger.info(
        "Found %d total activities, returning %d results (skip=%d, limit=%d)",
        len(results),
        len(paginated),
        skip,
        limit,
    )
    return ActivityResponse(total=len(results), items=paginated)


@router.get(
    "/{activity_id}",
    response_model=ActivityOut,
    status_code=200,
    dependencies=[Depends(RateLimiter(times=5, seconds=60))],
)
def get_activity(activity_id: int, db: Session = Depends(get_db)):
    """
    Retrieve a single activity by its ID.

    - **Returns**: The activity, if found
    - **Status code**: 200 OK
    """
    logger.info("GET /activities/%d - Fetching activity by ID", activity_id)
    activity = service.get_activity_by_id(db, activity_id)
    logger.info("Activity found: %s", activity)
    return activity
