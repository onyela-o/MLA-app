from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from app import service, schemas
from app.schemas import ActivityResponse
from app.db import get_db
from typing import Optional
from fastapi_limiter.depends import RateLimiter
from fastapi import Depends

router = APIRouter(prefix="/activities", tags=["activities"])

@router.post("/", response_model=schemas.ActivityOut, status_code=201)
def create_activity(activity: schemas.ActivityCreate, db: Session = Depends(get_db)):
    """
    Create a new activity and save it to the database.
    
    - **Returns**: The created activity
    - **Status code**: 201 Created
    """
    return service.create_activity(db, activity)

@router.get("/", response_model=schemas.ActivityResponse, status_code=200,
dependencies=[Depends(RateLimiter(times=10, seconds=60))])
def list_activities(
    category: Optional[str] = None,
    day: Optional[str] = None,
    query: Optional[str] = None,
    skip: int = Query(0, ge=0),
    limit: int = Query(10, le=100),
    db: Session = Depends(get_db)
):
    """
    Retrieve all activities, optionally filtered by category, day, or search query.

    - **Returns**: A list of matching activities
    - **Status code**: 200 OK
    """
    results = service.search_activities(db, category, day, query)
    paginated = results[skip: skip + limit]
    return ActivityResponse(total=len(results), items=paginated)

@router.get("/{activity_id}", response_model=schemas.ActivityOut, status_code=200)
def get_activity(activity_id: int, db: Session = Depends(get_db)):
    """
    Retrieve a single activity by its ID.

    - **Returns**: The activity, if found
    - **Status code**: 200 OK
    """
    return service.get_activity_by_id(db, activity_id)