from fastapi import FastAPI
from app.logging_config import setup_logging

setup_logging()

app = FastAPI(title="Activity Finder Service")

@app.get("/")
def hello():
    return {"message": "Hello from Activity Finder!"}
