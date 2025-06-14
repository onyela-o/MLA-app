# ActivityFinder Microservice

The ActivityFinder is a FastAPI microservice that provides an API for retrieving fitness activities. It supports filtering, pagination, and rate-limiting. It uses PostgreSQL for data storage and Redis for request tracking.

## Features

- `/activities` endpoint with optional filters (category, day, query)
- Pagination using `skip` and `limit` query parameters (default: `skip=0`, `limit=10`, max: 100)
- PostgreSQL as the data store
- Redis for rate limiting in read endpoints
- Alembic for versioned database migrations

## Development Notes

- The `alembic upgrade head` command runs at container startup to apply any pending database migrations.
- If you modify SQLAlchemy models, generate a new migration with:

  ```bash
  alembic revision --autogenerate -m "your message"

## Tech Stack
- FastAPI – API framework
- PostgreSQL – persistent storage
- Redis – used for rate limiting
- SQLAlchemy – ORM for database interactions
- Alembic – handles database schema migrations

## API Response Codes

This service follows standard HTTP status codes to indicate success or failure.

### Success

| Status Code | Description                                |
|-------------|--------------------------------------------|
| 200 OK      | The request was successful (GET endpoints) |
| 201 Created | The resource was successfully created (POST /activities) |

### Client Errors

| Status Code | Description                                                                 |
|-------------|-----------------------------------------------------------------------------|
| 400 Bad Request | Request format is invalid (e.g. malformed JSON)                         |
| 404 Not Found   | The requested resource (e.g. activity) does not exist                   |
| 422 Unprocessable Entity | Validation failed (e.g. missing fields, invalid types, bad email) |
| 429 Too Many Requests    | Rate limit exceeded (10 requests per minute per IP on GET /activities) |

### Server Errors

| Status Code | Description                                                  |
|-------------|--------------------------------------------------------------|
| 500 Internal Server Error | An unexpected error occurred (e.g. DB failure, uncaught exception) |