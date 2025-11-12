# Task Board Application

A simple drag-and-drop task board application with three status columns (TODO, DOING, DONE).

## Features

- ✅ View tasks organized by status in three columns
- ✅ Create new tasks with title, due date, priority, and tags
- ✅ Edit existing tasks
- ✅ Delete tasks with confirmation
- ✅ Drag and drop tasks between status columns
- ✅ Responsive design for desktop screens (1024px+)

## Tech Stack

**Backend:**
- Python 3.11+
- FastAPI - Web framework
- SQLAlchemy - ORM
- SQLite - Database
- Pydantic - Data validation
- Alembic - Database migrations

**Frontend:**
- Vanilla JavaScript (ES2022+)
- Vite - Build tool
- HTML5 Drag and Drop API
- CSS Custom Properties

## Prerequisites

- Python 3.11 or higher
- Node.js 18 or higher
- npm or yarn

## Installation

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv .venv
   source .venv/bin/activate  # On Windows: .venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Initialize the database:
   ```bash
   # Apply migrations
   alembic upgrade head
   ```

5. Start the backend server:
   ```bash
   uvicorn todo_list.main:app --reload
   ```

   The API will be available at `http://localhost:8000`
   API documentation at `http://localhost:8000/docs`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   The application will open at `http://localhost:5173`

## Development

### Backend

- **Run tests:** `pytest`
- **Format code:** `black todo_list tests`
- **Lint code:** `ruff check todo_list tests`
- **Create migration:** `alembic revision --autogenerate -m "description"`
- **Apply migrations:** `alembic upgrade head`

### Frontend

- **Run dev server:** `npm run dev`
- **Build for production:** `npm run build`
- **Preview production build:** `npm run preview`
- **Lint code:** `npm run lint`
- **Format code:** `npm run format`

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

## API Endpoints

- `GET /api/tasks` - List all tasks (optional ?status filter)
- `POST /api/tasks` - Create a new task
- `GET /api/tasks/{id}` - Get a specific task
- `PUT /api/tasks/{id}` - Update a task (full)
- `PATCH /api/tasks/{id}` - Partially update a task
- `DELETE /api/tasks/{id}` - Delete a task

See API documentation at `http://localhost:8000/docs` for detailed schemas.

## Usage

1. **Create a task:** Click the "+ New Task" button in the header
2. **Edit a task:** Click the edit (✏️) button on any task card
3. **Delete a task:** Click the delete (🗑️) button and confirm
4. **Move a task:** Drag and drop a task card to a different column
5. **View tasks:** Tasks are automatically organized by status

## License

MIT
