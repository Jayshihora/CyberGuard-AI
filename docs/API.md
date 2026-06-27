# CyberGuard AI — API Reference

Base URL: `http://localhost:8000`

Interactive docs: http://localhost:8000/docs (Swagger UI)

---

## Authentication

All protected endpoints require a `Bearer` token in the `Authorization` header:

```
Authorization: Bearer <access_token>
```

---

## Endpoints

### Health Check
`GET /`

Returns API status.

**Response:**
```json
{
  "status": "online",
  "app": "CyberGuard AI",
  "version": "1.0.0",
  "environment": "development"
}
```

---

### Auth

#### Register
`POST /auth/register`

```json
{
  "email": "user@example.com",
  "username": "jdoe",
  "password": "securepassword123",
  "full_name": "John Doe"
}
```

#### Login
`POST /auth/login`

```json
{ "email": "user@example.com", "password": "securepassword123" }
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "expires_in": 3600
}
```

#### Logout
`POST /auth/logout`

---

### Users

#### Get Current User
`GET /users/me` 🔒

#### Update Profile
`PATCH /users/me` 🔒

```json
{ "full_name": "Jane Doe", "avatar_url": "https://..." }
```

---

### Scans

#### Start Network Scan (stub)
`POST /scans/network` 🔒

```json
{ "target": "192.168.1.0/24", "scan_type": "network" }
```

#### Start Website Scan (stub)
`POST /scans/website` 🔒

```json
{ "target": "https://example.com", "scan_type": "website" }
```

#### List Scans
`GET /scans/?skip=0&limit=50` 🔒

#### Get Scan
`GET /scans/{scan_id}` 🔒

---

### Reports

#### Create Report
`POST /reports/` 🔒

```json
{
  "title": "Weekly Security Summary",
  "description": "...",
  "threat_level": "high",
  "content": "# Report\n\n...",
  "scan_id": 1
}
```

#### List Reports
`GET /reports/?skip=0&limit=50` 🔒

#### Get Report
`GET /reports/{report_id}` 🔒

#### Delete Report
`DELETE /reports/{report_id}` 🔒

---

### AI Assistant

#### Chat
`POST /ai/chat` 🔒

```json
{
  "message": "Explain CVE-2024-1234",
  "history": [
    { "role": "user", "content": "previous question" },
    { "role": "assistant", "content": "previous answer" }
  ]
}
```

**Response:**
```json
{
  "reply": "CVE-2024-1234 is...",
  "model": "gemini-1.5-pro"
}
```

---

## Error Responses

All errors follow this schema:

```json
{
  "detail": "Error message here",
  "code": "optional_error_code"
}
```

| Status | Meaning |
|---|---|
| 400 | Bad Request — validation error |
| 401 | Unauthorized — invalid or missing token |
| 403 | Forbidden — insufficient permissions |
| 404 | Not Found |
| 422 | Unprocessable Entity — request body invalid |
| 500 | Internal Server Error |
| 503 | Service Unavailable (AI service offline) |
