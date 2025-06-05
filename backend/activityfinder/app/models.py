from pydantic import BaseModel

class Activity(BaseModel):
    id: int
    name: str
    type: str
    duration: int