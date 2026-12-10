# Server API Documentation

Base URL: `http://localhost:5000/api/v1`

## Health Check

### `GET /api/v1/health`
Verifies that the Express API server is running and responsive.

- **Auth required**: No
- **Request body**: None

#### Response `200 OK`
```json
{
  "statusCode": 200,
  "data": {
    "status": "ok",
    "environment": "development",
    "timestamp": "2026-12-10T14:15:00.000Z"
  },
  "message": "Server is healthy",
  "success": true
}
```

#### Error Response `404 Not Found` (Unknown Route)
```json
{
  "success": false,
  "statusCode": 404,
  "message": "Route not found: GET /api/v1/unknown",
  "errors": []
}
```
