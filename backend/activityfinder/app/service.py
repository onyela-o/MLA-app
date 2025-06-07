from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy import or_
from fastapi import HTTPException
from app import models, schemas
import logging
from typing import Optional

logger = logging.getLogger(__name__)

def create_activity(db: Session, activity: schemas.ActivityCreate) -> models.Activity:
    try:
        db_activity = models.Activity(
            title=activity.title,
            description=activity.description,
            category=activity.category.value,
            day=",".join(activity.day) if activity.day else None,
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
        logger.exception("Database error while creating activity")
        raise HTTPException(status_code=500, detail="Internal server error")


def search_activities(
    db: Session,
    category: Optional[str] = None,
    day: Optional[str] = None,
    query: Optional[str] = None,
):
    try:
        query_set = db.query(models.Activity)

        if category:
            query_set = query_set.filter(models.Activity.category == category)
        if day:
            query_set = query_set.filter(models.Activity.day.contains(day))
        if query:
            query_set = query_set.filter(
                or_(
                    models.Activity.title.ilike(f"%{query}%"),
                    models.Activity.description.ilike(f"%{query}%")
                )
    )

        results = query_set.all()
        logger.info(f"Found {len(results)} activities matching filters.")
        return results

    except SQLAlchemyError as e:
        logger.exception("Error while searching for activities")
        raise HTTPException(status_code=500, detail="Search failed")
