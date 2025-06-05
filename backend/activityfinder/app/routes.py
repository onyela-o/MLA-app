from fastapi import APIRouter
from .models import Activity
from .service import get_activities

router = APIRouter()

@router.get("/", response_model=list[Activity])
def list_activities():
    return get_activities()