# simple-todo-list Development Guidelines

Auto-generated from all feature plans. Last updated: 2025-11-12

## Project Overview

A simple drag-and-drop task board application with three status columns (TODO, DOING, DONE).

## Active Technologies

### Backend
- Python 3.11+
- FastAPI - Web framework
- SQLAlchemy - ORM
- SQLite - Database
- Pydantic - Data validation
- Alembic - Database migrations

### Frontend
- Vanilla JavaScript (ES2022+)
- Vite - Build tool
- HTML5 Drag and Drop API
- CSS Custom Properties

### Testing & Quality
- Backend: pytest (async mode enabled)
- Frontend: vitest, playwright (E2E)
- Linting: ruff (backend), eslint (frontend)
- Formatting: black (backend), prettier (frontend)

## Project Structure

```
backend/
├── todo_list/
│   ├── api/          # API routes and dependencies
│   ├── models/       # SQLAlchemy models
│   ├── schemas/      # Pydantic schemas
│   ├── services/     # Business logic
│   ├── config.py     # Configuration
│   ├── database.py   # Database setup
│   └── main.py       # FastAPI app
├── tests/            # Tests
├── alembic/          # Database migrations
└── requirements.txt

frontend/
├── src/
│   ├── components/   # UI components
│   ├── services/     # API client
│   ├── styles/       # CSS files
│   ├── utils/        # Helper functions
│   └── main.js       # Entry point
├── index.html
├── package.json
└── vite.config.js
```

## Development Standards

### Backend (Python)
- Line length: 100 characters
- Target version: Python 3.11
- Ruff linting rules: E, F, W, I, N, UP, B, C4, SIM
- Allow F401 (unused imports) in `__init__.py` files
- Use async/auto mode for pytest

### Frontend (JavaScript)
- Module type: ES modules
- Build tool: Vite 5.x
- Support legacy browsers via @vitejs/plugin-legacy

## API Endpoints

- `GET /api/tasks` - List all tasks (optional ?status filter)
- `POST /api/tasks` - Create a new task
- `GET /api/tasks/{id}` - Get a specific task
- `PUT /api/tasks/{id}` - Update a task (full)
- `PATCH /api/tasks/{id}` - Partially update a task
- `DELETE /api/tasks/{id}` - Delete a task

API documentation available at `http://localhost:8000/docs`

## Development Commands

### Backend
```bash
cd backend
source .venv/bin/activate
uvicorn todo_list.main:app --reload  # Start server
pytest                                # Run tests
black todo_list tests                 # Format code
ruff check todo_list tests            # Lint code
alembic revision --autogenerate -m "description"  # Create migration
alembic upgrade head                  # Apply migrations
```

### Frontend
```bash
cd frontend
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm test             # Run unit tests
npm run test:e2e     # Run E2E tests
npm run lint         # Lint code
npm run format       # Format code
```

## Features

- View tasks organized by status in three columns
- Create new tasks with title, due date, priority, and tags
- Edit existing tasks
- Delete tasks with confirmation
- Drag and drop tasks between status columns
- Responsive design for desktop screens (1024px+)
