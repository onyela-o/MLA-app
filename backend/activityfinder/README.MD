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