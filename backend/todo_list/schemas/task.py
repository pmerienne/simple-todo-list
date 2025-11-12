"""Pydantic schemas for tasks."""

from datetime import date, datetime
from typing import Optional

from pydantic import BaseModel, Field, field_validator

from todo_list.models import TaskPriority, TaskStatus


class TaskBase(BaseModel):
    """Base task schema."""

    title: str = Field(..., min_length=1, max_length=200, description="Task title")
    due_date: date = Field(..., description="Task due date")
    priority: Optional[TaskPriority] = Field(None, description="Task priority")
    tag: Optional[str] = Field(None, max_length=50, description="Task tag")

    @field_validator("title")
    @classmethod
    def title_not_empty(cls, v: str) -> str:
        """Validate title is not empty or whitespace-only."""
        if not v or not v.strip():
            raise ValueError("Title cannot be empty or whitespace-only")
        return v.strip()

    @field_validator("tag")
    @classmethod
    def tag_cleanup(cls, v: Optional[str]) -> Optional[str]:
        """Clean up tag value."""
        if v is not None and v.strip() == "":
            return None
        return v.strip() if v else None


class TaskCreate(TaskBase):
    """Schema for creating a task."""

    pass


class TaskUpdate(TaskBase):
    """Schema for full task update."""

    status: TaskStatus = Field(..., description="Task status")


class TaskPartialUpdate(BaseModel):
    """Schema for partial task update."""

    title: Optional[str] = Field(None, min_length=1, max_length=200)
    due_date: Optional[date] = None
    status: Optional[TaskStatus] = None
    priority: Optional[TaskPriority] = None
    tag: Optional[str] = Field(None, max_length=50)

    @field_validator("title")
    @classmethod
    def title_not_empty(cls, v: Optional[str]) -> Optional[str]:
        """Validate title is not empty or whitespace-only."""
        if v is not None and (not v or not v.strip()):
            raise ValueError("Title cannot be empty or whitespace-only")
        return v.strip() if v else None

    @field_validator("tag")
    @classmethod
    def tag_cleanup(cls, v: Optional[str]) -> Optional[str]:
        """Clean up tag value."""
        if v is not None and v.strip() == "":
            return None
        return v.strip() if v else None


class Task(TaskBase):
    """Schema for task response."""

    id: str
    status: TaskStatus
    order_position: int
    created_at: datetime
    updated_at: datetime

    class Config:
        """Pydantic config."""

        from_attributes = True
