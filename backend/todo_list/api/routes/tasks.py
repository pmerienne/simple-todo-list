"""Task API routes."""

from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from todo_list.api.dependencies import get_db_session
from todo_list.models import TaskStatus
from todo_list.schemas.task import Task, TaskCreate, TaskPartialUpdate, TaskUpdate
from todo_list.services.task_service import TaskService

router = APIRouter(prefix="/tasks", tags=["tasks"])


@router.get("", response_model=dict)
async def list_tasks(
    status_filter: Optional[TaskStatus] = None,
    db: Session = Depends(get_db_session),
):
    """List all tasks with optional status filter."""
    tasks = TaskService.list_tasks(db, status=status_filter)
    return {"tasks": [Task.model_validate(task) for task in tasks], "total": len(tasks)}


@router.post("", response_model=Task, status_code=status.HTTP_201_CREATED)
async def create_task(
    task_data: TaskCreate,
    db: Session = Depends(get_db_session),
):
    """Create a new task."""
    task = TaskService.create_task(db, task_data)
    return Task.model_validate(task)


@router.get("/{task_id}", response_model=Task)
async def get_task(
    task_id: str,
    db: Session = Depends(get_db_session),
):
    """Get a task by ID."""
    task = TaskService.get_task_by_id(db, task_id)
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Task with id {task_id} not found",
        )
    return Task.model_validate(task)


@router.put("/{task_id}", response_model=Task)
async def update_task(
    task_id: str,
    task_data: TaskUpdate,
    db: Session = Depends(get_db_session),
):
    """Update a task (full replacement)."""
    task = TaskService.update_task(db, task_id, task_data)
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Task with id {task_id} not found",
        )
    return Task.model_validate(task)


@router.patch("/{task_id}", response_model=Task)
async def partial_update_task(
    task_id: str,
    task_data: TaskPartialUpdate,
    db: Session = Depends(get_db_session),
):
    """Partially update a task."""
    task = TaskService.partial_update_task(db, task_id, task_data)
    if not task:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Task with id {task_id} not found",
        )
    return Task.model_validate(task)


@router.delete("/{task_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_task(
    task_id: str,
    db: Session = Depends(get_db_session),
):
    """Delete a task."""
    deleted = TaskService.delete_task(db, task_id)
    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Task with id {task_id} not found",
        )
    return None
