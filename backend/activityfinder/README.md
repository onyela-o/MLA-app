# ActivityFinder Microservice

The ActivityFinder is a FastAPI microservice that provides an API for retrieving fitness activities. It supports filtering, pagination, and rate-limiting. It uses PostgreSQL for data storage and Redis for request tracking.

## Features

- `/activities` endpoint with optional filters (category, day, query)
- Pagination using `skip` and `limit` query parameters (default: `skip=0`, `limit=10`, max: 100)
- PostgreSQL as the data store
- Redis for rate limiting in read and post endpoints
- Alembic for versioned database migrations

## Development Notes

- The `alembic upgrade head` command runs at container startup to apply any pending database migrations.
- If you modify SQLAlchemy models, generate a new migration with:

  ```bash
  alembic revision --autogenerate -m "your message"
  ```

## Tech Stack

- FastAPI – API framework
- PostgreSQL – persistent storage
- Redis – used for rate limiting
- SQLAlchemy – ORM for database interactions
- Alembic – handles database schema migrations

## API Response Codes

This service follows standard HTTP status codes to indicate success or failure.

### Success

| Status Code | Description                                              |
| ----------- | -------------------------------------------------------- |
| 200 OK      | The request was successful (GET endpoints)               |
| 201 Created | The resource was successfully created (POST /activities) |

### Client Errors

| Status Code              | Description                                                            |
| ------------------------ | ---------------------------------------------------------------------- |
| 400 Bad Request          | Request format is invalid (e.g. malformed JSON)                        |
| 404 Not Found            | The requested resource (e.g. activity) does not exist                  |
| 422 Unprocessable Entity | Validation failed (e.g. missing fields, invalid types, bad email)      |
| 429 Too Many Requests    | Rate limit exceeded (10 requests per minute per IP on GET /activities) |

### Server Errors

| Status Code               | Description                                                        |
| ------------------------- | ------------------------------------------------------------------ |
| 500 Internal Server Error | An unexpected error occurred (e.g. DB failure, uncaught exception) |

### TODO

Google Maps Integration:
A Google Maps component was developed to display activity locations visually. This feature was demonstrated during the sprint demo using local data and image previews. The integration was implemented in a local branch, and the final version was intended to be deployed with secrets securely managed using a secrets manager.

However, due to time constraints and the setup required for storing the Google Maps API key securely, the key was not set up in time for the final submission. The deployed version would have included the key managed through a proper secrets system. This is why the map is not visible in the current version, though it was part of the intended scope.

![Map preview](media/map_preview.png)

🎥 [Click here to watch the sprint demo video](media/activity_finder_demo.mp4)

## TODOs & Known Limitations

- **Authentication for all services**:  
  Currently, only the `authservice` is protected. The original plan was to use **Firebase Authentication** across all services (including `activityfinder`) to secure endpoints and user-specific data. This is not yet implemented.

- **Secrets Management**:  
  Environment variables such as database URLs and API keys are currently set in `docker-compose.yml`. The intended approach was to move all sensitive config (e.g. `GOOGLE_MAPS_API_KEY`, `DATABASE_URL`) into a **secure secrets manager**, especially for production use.

- **CORS Settings**:  
  CORS has been **intentionally restricted** to limit allowed origins during development. This is a partial security measure, but full production hardening is still pending.

## Getting Started

### Prerequisites

- Docker & Docker Compose installed
- Python 3.9+ (only if running the backend manually)
- PostgreSQL and Redis are containerized (already set up in `docker-compose.yml`)

### Running the Full App (with Docker Compose)

This service is intended to run as part of the full application using Docker Compose.

To start all services (frontend, backend microservices, databases, Redis, and Nginx):

```bash
docker compose up --build
```

This command will:

- Build and start all services
- Run Alembic migrations automatically
- Expose services via Nginx
- Frontend: http://localhost
- Backend API: http://localhost:8000 (or via Nginx routes)

To stop:

```bash
- docker compose down
```
