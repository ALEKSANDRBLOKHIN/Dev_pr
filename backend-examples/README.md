# Todo API - Java Spring Boot Backend

This folder contains complete Java Spring Boot backend code examples for your Todo application.

## Project Structure

```
com.example.todo/
├── model/
│   └── Task.java              # JPA Entity
├── repository/
│   └── TaskRepository.java    # Data Access Layer
├── service/
│   └── TaskService.java       # Business Logic Layer
├── controller/
│   └── TaskController.java    # REST API Endpoints
└── config/
    └── CorsConfig.java        # CORS Configuration
```

## Prerequisites

- Java 17 or higher
- Maven 3.6+
- PostgreSQL database

## Setup Instructions

### 1. Create PostgreSQL Database

```sql
CREATE DATABASE todo_db;
```

### 2. Configure Database Connection

Edit `application.properties` and update:
- `spring.datasource.url` - your database URL
- `spring.datasource.username` - your database username
- `spring.datasource.password` - your database password

### 3. Install Dependencies

```bash
mvn clean install
```

### 4. Run the Application

```bash
mvn spring-boot:run
```

The API will start on `http://localhost:8080`

## API Endpoints

### Get All Tasks
```
GET /api/tasks
```

### Get Task by ID
```
GET /api/tasks/{id}
```

### Create Task
```
POST /api/tasks
Content-Type: application/json

{
  "title": "Task title"
}
```

### Toggle Task Completion
```
PATCH /api/tasks/{id}/toggle
```

### Delete Task
```
DELETE /api/tasks/{id}
```

### Clear Completed Tasks
```
DELETE /api/tasks/completed
```

### Filter Tasks by Status
```
GET /api/tasks/filter/{status}
```
Status can be: `all`, `active`, or `completed`

## Connecting Frontend

To connect your React frontend to this backend, update the `taskService.ts` file:

```typescript
const API_URL = 'http://localhost:8080/api/tasks';

export const taskService = {
  getTasks: async (): Promise<Task[]> => {
    const response = await fetch(API_URL);
    return response.json();
  },

  addTask: async (title: string): Promise<Task> => {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    });
    return response.json();
  },

  toggleTask: async (id: string): Promise<Task> => {
    const response = await fetch(`${API_URL}/${id}/toggle`, {
      method: 'PATCH',
    });
    return response.json();
  },

  deleteTask: async (id: string): Promise<void> => {
    await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    });
  },

  clearCompleted: async (): Promise<void> => {
    await fetch(`${API_URL}/completed`, {
      method: 'DELETE',
    });
  },
};
```

## Production Deployment

Before deploying to production:

1. Update CORS configuration in `CorsConfig.java` with your production frontend URL
2. Use environment variables for database credentials
3. Set `spring.jpa.hibernate.ddl-auto=validate` in production
4. Enable HTTPS
5. Add proper error handling and logging

## Additional Features to Consider

- Add user authentication (Spring Security + JWT)
- Add task categories/tags
- Add due dates and priorities
- Add pagination for large task lists
- Add full-text search
- Add task sharing between users
