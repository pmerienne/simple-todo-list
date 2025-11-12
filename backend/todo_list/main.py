"""FastAPI application."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from todo_list.config import settings
from todo_list.api.routes.tasks import router as tasks_router

app = FastAPI(
    title="Task Board API",
    description="REST API for managing tasks in a simple board application",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {"status": "healthy"}


app.include_router(tasks_router, prefix=settings.api_prefix)
