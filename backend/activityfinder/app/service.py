import logging
from typing import List, Optional

from fastapi import HTTPException
from sqlalchemy import or_
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from app import models, schemas

logger = logging.getLogger(__name__)


def create_activity(db: Session, activity: schemas.ActivityCreate) -> models.Activity:
    try:
        db_activity = models.Activity(
            title=activity.title,
            description=activity.description,
            category=activity.category.value,
            day=activity.day,
            time=activity.time,
            location=activity.location,
            latitude=activity.latitude,
            longitude=activity.longitude,
            organisation=activity.organisation,
            contact_email=activity.contact_email,
            source=activity.source or "manual",
            external_id=activity.external_id,
        )

        db.add(db_activity)
        db.commit()
        db.refresh(db_activity)
        logger.info(f"Activity created: {db_activity}")
        return db_activity

    except SQLAlchemyError as e:
        db.rollback()
        logger.exception(f"Database error while creating activity: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")


def search_activities(
    db: Session,
    category: Optional[str] = None,
    day: Optional[str] = None,
    query: Optional[str] = None,
) -> List[models.Activity]:
    try:
        query_set = db.query(models.Activity)

        if category:
            query_set = query_set.filter(models.Activity.category == category)
        if day:
            day = day.capitalize()
            query_set = query_set.filter(models.Activity.day.contains([day]))
        if query:
            query_set = query_set.filter(
                or_(
                    models.Activity.title.ilike(f"%{query}%"),
                    models.Activity.description.ilike(f"%{query}%"),
                )
            )

        results = query_set.all()
        logger.info(f"Found {len(results)} activities matching filters.")
        return results

    except SQLAlchemyError as e:
        logger.exception(f"Error while searching for activities: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")


def get_activity_by_id(db: Session, activity_id: int) -> models.Activity:
    try:
        activity = (
            db.query(models.Activity).filter(models.Activity.id == activity_id).first()
        )
        if not activity:
            raise HTTPException(status_code=404, detail="Activity not found")
        return activity
    except SQLAlchemyError as e:
        logger.exception(f"Error fetching activity with ID {activity_id}: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")
