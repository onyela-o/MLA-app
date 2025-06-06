from fastapi import FastAPI
app = FastAPI(title="Activity Finder Service")


@app.get("/")
def hello():
    return {"message": "Hello from Activity Finder!"}
