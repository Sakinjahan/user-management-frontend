# API Frontend Handoff

Base URL: `http://localhost:5000/api`

This document is based on the live mounted routes in [src/routes/index.ts](/c:/self projects/user-management/user-management-backend/src/routes/index.ts) and the current controller behavior in `src/controllers`.

## Live Route Map

| Method | Route | Auth |
| --- | --- | --- |
| `POST` | `/auth/register` | No |
| `POST` | `/auth/login` | No |
| `POST` | `/auth/refresh` | No |
| `POST` | `/auth/logout` | No |
| `GET` | `/health` | No |
| `GET` | `/health/details` | No |
| `GET` | `/dashboard/summary` | Yes |
| `GET` | `/tasks` | Yes |
| `POST` | `/tasks` | Yes |
| `GET` | `/tasks/recent` | Yes |
| `GET` | `/tasks/upcoming` | Yes |
| `PATCH` | `/tasks/:id` | Yes |
| `PATCH` | `/tasks/:id/complete` | Yes |
| `PATCH` | `/tasks/:id/progress` | Yes |
| `DELETE` | `/tasks/:id` | Yes |
| `GET` | `/users` | Yes |
| `GET` | `/teams/:id` | Yes |

## Authentication

Protected routes require:

```http
Authorization: Bearer <accessToken>
```

Auth middleware returns these common `401` errors:

```json
{
  "success": false,
  "message": "Access token required"
}
```

```json
{
  "success": false,
  "message": "Invalid or expired access token"
}
```

```json
{
  "success": false,
  "message": "User not found"
}
```

Current token defaults:

- Access token expiry: `15m`
- Refresh token expiry: `7d`

## Common Response Patterns

Success:

```json
{
  "success": true
}
```

Error:

```json
{
  "success": false,
  "message": "Human-readable error message"
}
```

For health endpoints, responses do not use the `success` wrapper.

## Shared Types

```ts
export interface ApiErrorResponse {
  success: false;
  message: string;
}

export interface UserSummary {
  _id?: string;
  id?: string;
  name: string;
  email: string;
  avatar: string | null;
}

export interface Task {
  _id: string;
  title: string;
  description?: string;
  status: 'pending' | 'completed' | 'paused';
  priority: 'low' | 'medium' | 'high';
  category: 'work' | 'personal' | 'health' | 'finance' | 'other';
  dueDate?: string;
  progress: number;
  createdBy: string | UserSummary;
  assignedTo: Array<string | UserSummary>;
  createdAt: string;
  updatedAt: string;
}

export interface Team {
  _id: string;
  name: string;
  users: UserSummary[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}
```

## Auth Endpoints

### `POST /auth/register`

Creates a new user and returns auth tokens immediately.

Request:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

Success `201`:

```json
{
  "success": true,
  "accessToken": "jwt-access-token",
  "refreshToken": "jwt-refresh-token",
  "user": {
    "id": "67fcb0d7c8f9f0a123456789",
    "name": "John Doe",
    "email": "john@example.com",
    "avatar": null
  }
}
```

Known errors:

- `400` `"All fields required"`
- `400` `"Invalid email"`
- `400` `"Password must be at least 6 characters"`
- `400` `"Email already exists"`

### `POST /auth/login`

Request:

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

Success `200`:

```json
{
  "success": true,
  "accessToken": "jwt-access-token",
  "refreshToken": "jwt-refresh-token",
  "user": {
    "id": "67fcb0d7c8f9f0a123456789",
    "name": "John Doe",
    "email": "john@example.com",
    "avatar": null
  }
}
```

Known errors:

- `400` `"Email and password required"`
- `401` `"Invalid credentials"`

### `POST /auth/refresh`

Request:

```json
{
  "refreshToken": "jwt-refresh-token"
}
```

Success `200`:

```json
{
  "success": true,
  "accessToken": "new-jwt-access-token"
}
```

Known errors:

- `401` `"Refresh token required"`
- `401` `"Invalid or expired refresh token"`
- `401` `"Refresh token not found or expired"`
- `401` `"User not found"`

Frontend note:

- This route returns a new `accessToken` only
- Keep the existing `refreshToken` until login or logout

### `POST /auth/logout`

Request:

```json
{
  "refreshToken": "jwt-refresh-token"
}
```

Success `200`:

```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

Frontend note:

- Clear local auth state even if the request fails

## Health Endpoints

### `GET /health`

Success `200` when DB is connected, `503` when unhealthy.

Healthy example:

```json
{
  "status": "healthy",
  "timestamp": "2026-04-15T08:00:00.000Z",
  "uptime": 1234.56,
  "database": {
    "connected": true,
    "status": "connected"
  },
  "memory": {
    "rss": "110 MB",
    "heapTotal": "60 MB",
    "heapUsed": "42 MB"
  },
  "version": "1.0.0"
}
```

Unhealthy example:

```json
{
  "status": "unhealthy",
  "timestamp": "2026-04-15T08:00:00.000Z",
  "uptime": 1234.56,
  "database": {
    "connected": false,
    "status": "disconnected"
  },
  "memory": {
    "rss": "110 MB",
    "heapTotal": "60 MB",
    "heapUsed": "42 MB"
  },
  "version": "1.0.0"
}
```

### `GET /health/details`

Success `200`:

```json
{
  "service": "Zentask Backend API",
  "status": "operational",
  "timestamp": "2026-04-15T08:00:00.000Z",
  "version": "1.0.0",
  "uptime": 1234.56,
  "pid": 12345,
  "platform": "win32",
  "arch": "x64",
  "nodeVersion": "v22.0.0",
  "environment": "development",
  "database": {
    "connected": true,
    "readyState": 1,
    "host": "localhost",
    "name": "zentask",
    "port": 27017
  },
  "system": {
    "memory": {
      "total": "16 GB",
      "free": "9 GB",
      "used": "7 GB",
      "processRss": "110 MB",
      "processHeap": "42 MB"
    },
    "cpu": {
      "cores": 8,
      "loadAverage": [0, 0, 0]
    }
  }
}
```

## Dashboard

### `GET /dashboard/summary`

Returns summary data for tasks created by or assigned to the authenticated user.

Success `200`:

```json
{
  "success": true,
  "data": {
    "totalTasks": 18,
    "completedTasks": 7,
    "pendingTasks": 9,
    "weeklyPerformance": [
      { "day": "Thu", "completed": 1, "pending": 0 },
      { "day": "Fri", "completed": 0, "pending": 2 },
      { "day": "Sat", "completed": 1, "pending": 1 },
      { "day": "Sun", "completed": 0, "pending": 1 },
      { "day": "Mon", "completed": 2, "pending": 1 },
      { "day": "Tue", "completed": 1, "pending": 2 },
      { "day": "Wed", "completed": 2, "pending": 2 }
    ]
  }
}
```

Suggested type:

```ts
export interface DashboardSummaryResponse {
  success: true;
  data: {
    totalTasks: number;
    completedTasks: number;
    pendingTasks: number;
    weeklyPerformance: Array<{
      day: string;
      completed: number;
      pending: number;
    }>;
  };
}
```

## Tasks

Task visibility rules:

- Users can read tasks they created
- Users can read tasks assigned to them
- Users can update tasks they created or are assigned to
- Users can delete only tasks they created

Enum values used by backend:

- `status`: `pending | completed | paused`
- `priority`: `low | medium | high`
- `category`: `work | personal | health | finance | other`

### `POST /tasks`

Request:

```json
{
  "title": "Prepare sprint review",
  "description": "Collect metrics and finalize slides",
  "priority": "high",
  "category": "work",
  "dueDate": "2026-04-20T12:00:00.000Z",
  "assignedTo": ["67fcb0d7c8f9f0a123456789"]
}
```

Success `201`:

```json
{
  "success": true,
  "data": {
    "_id": "67fcb1f5c8f9f0a123456790",
    "title": "Prepare sprint review",
    "description": "Collect metrics and finalize slides",
    "status": "pending",
    "priority": "high",
    "category": "work",
    "dueDate": "2026-04-20T12:00:00.000Z",
    "progress": 0,
    "createdBy": "67fcb0d7c8f9f0a123456789",
    "assignedTo": ["67fcb0d7c8f9f0a123456789"],
    "createdAt": "2026-04-15T08:00:00.000Z",
    "updatedAt": "2026-04-15T08:00:00.000Z"
  }
}
```

Known errors:

- `400` `"Title is required"`

### `GET /tasks`

Query params:

- `status`
- `priority`
- `category`
- `search`
- `page` default `1`
- `limit` default `20`

Example:

`GET /tasks?status=pending&priority=high&search=sprint&page=1&limit=10`

Success `200`:

```json
{
  "success": true,
  "data": [
    {
      "_id": "67fcb1f5c8f9f0a123456790",
      "title": "Prepare sprint review",
      "description": "Collect metrics and finalize slides",
      "status": "pending",
      "priority": "high",
      "category": "work",
      "dueDate": "2026-04-20T12:00:00.000Z",
      "progress": 40,
      "createdBy": {
        "_id": "67fcb0d7c8f9f0a123456789",
        "name": "John Doe",
        "email": "john@example.com",
        "avatar": null
      },
      "assignedTo": [],
      "createdAt": "2026-04-15T08:00:00.000Z",
      "updatedAt": "2026-04-15T10:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  }
}
```

### `GET /tasks/recent`

Returns up to 10 tasks sorted by `updatedAt desc`.

Success `200`:

```json
{
  "success": true,
  "data": [
    {
      "_id": "67fcb1f5c8f9f0a123456790",
      "title": "Prepare sprint review",
      "status": "pending",
      "priority": "high",
      "category": "work",
      "progress": 40,
      "createdBy": {
        "_id": "67fcb0d7c8f9f0a123456789",
        "name": "John Doe",
        "avatar": null
      },
      "assignedTo": [],
      "createdAt": "2026-04-15T08:00:00.000Z",
      "updatedAt": "2026-04-15T10:00:00.000Z"
    }
  ]
}
```

### `GET /tasks/upcoming`

Returns non-completed tasks due within the next 7 days.

Success `200`:

```json
{
  "success": true,
  "data": [
    {
      "_id": "67fcb1f5c8f9f0a123456790",
      "title": "Prepare sprint review",
      "status": "pending",
      "priority": "high",
      "category": "work",
      "dueDate": "2026-04-20T12:00:00.000Z",
      "progress": 40,
      "createdBy": {
        "_id": "67fcb0d7c8f9f0a123456789",
        "name": "John Doe",
        "avatar": null
      },
      "assignedTo": [],
      "createdAt": "2026-04-15T08:00:00.000Z",
      "updatedAt": "2026-04-15T10:00:00.000Z"
    }
  ]
}
```

### `PATCH /tasks/:id`

Request body can include any subset of:

```json
{
  "title": "Prepare sprint review",
  "description": "Updated notes",
  "status": "paused",
  "priority": "medium",
  "category": "work",
  "dueDate": "2026-04-21T12:00:00.000Z",
  "progress": 60,
  "assignedTo": ["67fcb0d7c8f9f0a123456789"]
}
```

Success `200`:

```json
{
  "success": true,
  "data": {
    "_id": "67fcb1f5c8f9f0a123456790",
    "title": "Prepare sprint review",
    "description": "Updated notes",
    "status": "paused",
    "priority": "medium",
    "category": "work",
    "dueDate": "2026-04-21T12:00:00.000Z",
    "progress": 60,
    "createdBy": {
      "_id": "67fcb0d7c8f9f0a123456789",
      "name": "John Doe",
      "avatar": null
    },
    "assignedTo": [],
    "createdAt": "2026-04-15T08:00:00.000Z",
    "updatedAt": "2026-04-15T11:00:00.000Z"
  }
}
```

Known errors:

- `404` `"Task not found or access denied"`

### `PATCH /tasks/:id/complete`

Marks the task as completed and sets progress to `100`.

Success `200`:

```json
{
  "success": true,
  "data": {
    "_id": "67fcb1f5c8f9f0a123456790",
    "status": "completed",
    "progress": 100
  }
}
```

Known errors:

- `404` `"Task not found or access denied"`

### `PATCH /tasks/:id/progress`

Request:

```json
{
  "progress": 60
}
```

Behavior:

- If `progress === 100`, backend sets `status` to `completed`
- Otherwise backend sets `status` to `pending`

Success `200`:

```json
{
  "success": true,
  "data": {
    "_id": "67fcb1f5c8f9f0a123456790",
    "progress": 60,
    "status": "pending"
  }
}
```

Known errors:

- `400` `"Progress must be between 0-100"`
- `404` `"Task not found or access denied"`

### `DELETE /tasks/:id`

Success `200`:

```json
{
  "success": true,
  "message": "Task deleted"
}
```

Known errors:

- `404` `"Task not found or access denied"`

## Users

### `GET /users`

Query params:

- `search`

Example:

`GET /users?search=john`

Success `200`:

```json
{
  "success": true,
  "data": [
    {
      "_id": "67fcb0d7c8f9f0a123456789",
      "name": "John Doe",
      "email": "john@example.com",
      "avatar": null
    }
  ]
}
```

Notes:

- Returns up to `50` users
- Search matches `name` or `email`

## Teams

### `GET /teams/:id`

Success `200`:

```json
{
  "success": true,
  "data": {
    "_id": "67fcb2b0c8f9f0a123456791",
    "name": "Product Team",
    "users": [
      {
        "_id": "67fcb0d7c8f9f0a123456789",
        "name": "John Doe",
        "email": "john@example.com",
        "avatar": null
      }
    ],
    "createdBy": "67fcb0d7c8f9f0a123456789",
    "createdAt": "2026-04-15T08:00:00.000Z",
    "updatedAt": "2026-04-15T08:00:00.000Z"
  }
}
```

Known errors:

- `404` `"Team not found"`

## Frontend Integration Notes

### Suggested auth storage

- Store `accessToken`
- Store `refreshToken`
- Store `user`

### Suggested refresh flow

1. Send protected request with `Authorization` header
2. If request returns `401`, try `POST /auth/refresh` once
3. Save returned `accessToken`
4. Retry original request
5. If refresh fails, clear auth state and redirect to login

### Axios starter

```ts
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  const accessToken = localStorage.getItem('accessToken');

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const refreshToken = localStorage.getItem('refreshToken');

      if (!refreshToken) {
        throw error;
      }

      try {
        const { data } = await axios.post(`${api.defaults.baseURL}/auth/refresh`, {
          refreshToken
        });

        localStorage.setItem('accessToken', data.accessToken);
        originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;

        return api(originalRequest);
      } catch (refreshError) {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
        throw refreshError;
      }
    }

    throw error;
  }
);

export default api;
```

## Important Notes

- There is a `src/routes/todo.route.ts` file in the repo, but it is not mounted in the current router and should not be used by the frontend
- Task `updateProgress` resets non-100 progress updates to status `pending`
- Health endpoints are public and do not use the `success` wrapper
- Most non-health controller failures return `500` with the raw error message from the catch block
