# Analytics Service (`analytics`)

[![Build Status](https://github.com/hibs28/MLA-app/actions/workflows/update-analytics-readme.yml/badge.svg)](https://github.com/hibs28/MLA-app/actions/workflows/update-analytics-readme.yml)
![Python](https://img.shields.io/badge/python-3.12-blue.svg?logo=python&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.110.0-green?logo=fastapi)
![Strawberry GraphQL](https://img.shields.io/badge/GraphQL-Strawberry%20%F0%9F%8D%93-purple)

**Last Updated Commit:** `[automatically updated commit hash]`  
**Version:** `0.1.0`

---

## Overview

The **Analytics Service** provides a high-performance API to analyze user workout data and generate exercise statistics. It supports:

- Daily/weekly user stats
- Historical activity tracking
- Personalized streak analytics
- Aggregated exercise summaries by type and user

**Tech Stack:**

- **FastAPI + Strawberry GraphQL** for the API layer
- **MongoDB** for data persistence
- **Pydantic** for strict model validation
- **Pandas** for streak analysis

---

## Features

- GraphQL endpoint for easy querying (`/graphql`)
- Aggregated stats per user and per exercise type
- Weekly statistics summaries with date range filtering
- Streak computation for motivational tracking
- MongoDB-backed data store
- Built-in test suite using `pytest`

---

##  Folder Structure

```

analytics/
├── app.py # FastAPI entry point
├── db_connection.py # MongoDB connection & collection access
├── schema.py # Strawberry GraphQL schema
├── stats_service.py # Core logic for aggregation and streaks
├── utils/
│ └── streaks.py # Streak computation logic
├── tests/
│ └── test_*.py # Unit tests

```

---

##  Prerequisites

- Python 3.12+
- [Docker](https://www.docker.com/products/docker-desktop) (for MongoDB)
- MongoDB instance (local or cloud)

**Required Python packages:**

```
pip install -r requirements.txt
```

This includes the following dependencies:

* pymongo

* uvicorn[standard]

* strawberry-graphql[fastapi]

* pandas

* freezegun

* python-dotenv


## Running the Application

Clone the Repo

```
git clone https://github.com/hibs28/MLA-app.git
```
cd MLA-app/backend/analytics


Start MongoDB with Docker
```
docker run --name mongodb -d -p 27017:27017 -v mongodbdata:/data/db mongo:latest
```
Set up .env
Create a .env file:

```
MONGO_URI=mongodb://localhost:27017
MONGO_DB=mla
```

## Start the Analytics Service
```
uvicorn analytics.app:app --reload --port 6000
```
Visit GraphQL UI: http://localhost:6000/graphql

## Available GraphQL Queries
exercises
Get all exercise entries.
```
query {
  exercises {
    username
    date
    duration
    exerciseType
  }
}
userStats(username: String)
Aggregated duration by exercise type for a user.

usersStats
Aggregated stats for all users, grouped by exercise type.

weeklyUserStats(username: String, startDate: String, endDate: String)
Weekly summaries within a date range.

userActivities(username: String)
All activity entries for a specific user.

userStreakSummary(username: String)
Returns:

totalDays

longestStreak

currentStreak

lastDateInStreak
```

## Running Tests
Ensure the test dependencies are installed:

```
pip install -r requirements.txt
```
Then run:

```
PYTHONPATH=src pytest src/analytics/tests
```
Example: Streak Output
```
{
  "totalDays": 7,
  "longestStreak": 4,
  "currentStreak": 2,
  "lastDateInStreak": "2025-07-19T00:00:00"
}
```

## Development Tips
All date formats use YYYY-MM-DD

Customize streak logic in utils/streaks.py

Mongo connection is handled in db_connection.py




