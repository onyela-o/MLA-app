from fastapi import FastAPI
from .routes import router

app = FastAPI(title="Activity Finder Service")


@app.get("/")
def hello():
    return {"message": "Hello from Activity Finder!"}
    
app.include_router(router, prefix="/activities")
