from pydantic import BaseModel

class Activity(BaseModel):
    id: int
    name: str
    type: str
    duration: int
    location: str

    class Config:
        orm_mode = True
