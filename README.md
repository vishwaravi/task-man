# TaskMan - Task Manager Application

A full-stack task management application built with Angular and ASP.NET Core, featuring UI and RESTful API with MongoDB integration.

## Screenshots

![Task Manager UI](images/Screenshot%202026-01-19%20121940.png)

![Task List View](images/Screenshot%202026-01-19%20122001.png)

![Task Details](images/Screenshot%202026-01-19%20122106.png)

## Overview

TaskMan is a comprehensive task management system that allows users to create, read, update, and delete tasks. The application consists of:
- **Frontend**: Angular 21 single-page application
- **Backend**: ASP.NET Core 10.0 Web API
- **Database**: MongoDB for data persistence

## 🏗️ Architecture

### Backend (TaskManagerApi)
- **Framework**: ASP.NET Core 10.0
- **Database**: MongoDB
- **API Style**: RESTful
- **CORS**: Configured for Angular development server

### Frontend (task-manager-ui)
- **Framework**: Angular 21.1.0
- **Package Manager**: npm 10.9.4

## 📁 Project Structure

```
TaskMan/
├── TaskManagerApi/          # ASP.NET Core API
│   ├── Controllers/         # API controllers
│   │   └── TasksController.cs
│   ├── Models/              # Data models
│   │   ├── TaskItem.cs
│   │   └── MongoDbSettings.cs
│   ├── Services/            # Business logic
│   │   └── TaskService.cs
│   ├── Program.cs           # API entry point
│   └── appsettings.json     # Configuration
│
└── task-manager-ui/         # Angular frontend
    └── src/
        ├── app/             # Angular application
        │   ├── models/      # TypeScript models
        │   ├── services/    # Angular services
        │   └── app.ts       # Root component
        └── index.html       # Entry HTML
```

## 🚀 Getting Started

### Prerequisites

- [.NET 10.0 SDK](https://dotnet.microsoft.com/download)
- [Node.js](https://nodejs.org/) (v18 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) (v4.4 or higher)
- npm 10.9.4 or higher

### MongoDB Setup

1. Install MongoDB locally or use MongoDB Atlas
2. Ensure MongoDB is running on `mongodb://localhost:27017`
3. The database and collection will be created automatically on first run

### Backend Setup

1. Navigate to the API directory:
   ```bash
   cd TaskManagerApi
   ```

2. Restore dependencies:
   ```bash
   dotnet restore
   ```

3. Update MongoDB connection string in `appsettings.json` if needed:
   ```json
   {
     "MongoDbSettings": {
       "ConnectionString": "mongodb://localhost:27017",
       "DatabaseName": "TaskManagerDb",
       "TasksCollectionName": "Tasks"
     }
   }
   ```

4. Run the API:
   ```bash
   dotnet run
   ```

   The API will start on `http://localhost:5000` (or the port specified in launchSettings.json)

### Frontend Setup

1. Navigate to the UI directory:
   ```bash
   cd task-manager-ui
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

   The application will open at `http://localhost:4200`

## 🔌 API Endpoints

### Tasks API (`/api/tasks`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/{id}` | Get a specific task by ID |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/{id}` | Update an existing task |
| DELETE | `/api/tasks/{id}` | Delete a task |

### Task Model

```json
{
  "id": "string (MongoDB ObjectId)",
  "title": "string",
  "description": "string",
  "isCompleted": "boolean",
  "createdAt": "datetime"
}
```

### Example Requests

**Create a Task (POST /api/tasks)**
```json
{
  "title": "Complete project documentation",
  "description": "Write comprehensive README for the project",
  "isCompleted": false
}
```

**Update a Task (PUT /api/tasks/{id})**
```json
{
  "title": "Complete project documentation",
  "description": "Write comprehensive README for the project",
  "isCompleted": true
}
```

## 🔒 CORS Configuration

The API is configured to accept requests from:
- `http://localhost:4200` (default Angular dev server)
- `http://localhost:4201` (alternate port)

To add additional origins, modify the CORS policy in [Program.cs](TaskManagerApi/Program.cs).

## 🗄️ Database Schema

### Tasks Collection

| Field | Type | Description |
|-------|------|-------------|
| `_id` | ObjectId | MongoDB unique identifier |
| `title` | String | Task title |
| `description` | String | Task description |
| `isCompleted` | Boolean | Completion status |
| `createdAt` | DateTime | UTC creation timestamp |

## 🚀 Production Build

### Backend
```bash
cd TaskManagerApi
dotnet publish -c Release -o ./publish
```

### Frontend
```bash
cd task-manager-ui
npm run build
```

The production build will be available in the `dist/` directory.

## 🔧 Configuration

### Environment-Specific Settings

- **Development**: Use `appsettings.Development.json` for development overrides
- **Production**: Update `appsettings.json` with production MongoDB connection strings

### Frontend Environment

Configure API endpoints in the Angular service files located in `task-manager-ui/src/app/services/`.
