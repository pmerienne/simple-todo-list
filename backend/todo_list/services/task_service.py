"""Task service - business logic for task operations."""

from datetime import datetime
from typing import Optional

from sqlalchemy.orm import Session

from todo_list.models.task import Task
from todo_list.models import TaskStatus
from todo_list.schemas.task import TaskCreate, TaskPartialUpdate, TaskUpdate


class TaskService:
    """Service for task operations."""

    @staticmethod
    def list_tasks(db: Session, status: Optional[TaskStatus] = None) -> list[Task]:
        """List tasks, optionally filtered by status."""
        query = db.query(Task)
        if status:
            query = query.filter(Task.status == status.value)
        return query.order_by(Task.status, Task.order_position).all()

    @staticmethod
    def get_task_by_id(db: Session, task_id: str) -> Optional[Task]:
        """Get a task by ID."""
        return db.query(Task).filter(Task.id == task_id).first()

    @staticmethod
    def create_task(db: Session, task_data: TaskCreate) -> Task:
        """Create a new task."""
        # Get max order position for TODO status
        max_order = (
            db.query(Task)
            .filter(Task.status == "TODO")
            .order_by(Task.order_position.desc())
            .first()
        )
        order_position = (max_order.order_position + 1) if max_order else 0

        # Create task
        task = Task(
            title=task_data.title,
            due_date=task_data.due_date.isoformat(),
            status="TODO",
            priority=task_data.priority.value if task_data.priority else None,
            tag=task_data.tag,
            order_position=order_position,
        )

        db.add(task)
        db.commit()
        db.refresh(task)
        return task

    @staticmethod
    def update_task(db: Session, task_id: str, task_data: TaskUpdate) -> Optional[Task]:
        """Update a task (full update)."""
        task = TaskService.get_task_by_id(db, task_id)
        if not task:
            return None

        task.title = task_data.title
        task.due_date = task_data.due_date.isoformat()
        task.status = task_data.status.value
        task.priority = task_data.priority.value if task_data.priority else None
        task.tag = task_data.tag
        task.updated_at = datetime.utcnow()

        db.commit()
        db.refresh(task)
        return task

    @staticmethod
    def partial_update_task(
        db: Session, task_id: str, task_data: TaskPartialUpdate
    ) -> Optional[Task]:
        """Partial update of a task."""
        task = TaskService.get_task_by_id(db, task_id)
        if not task:
            return None

        update_data = task_data.model_dump(exclude_unset=True)

        for field, value in update_data.items():
            if field == "due_date" and value is not None:
                setattr(task, field, value.isoformat())
            elif field in ["status", "priority"] and value is not None:
                setattr(task, field, value.value)
            else:
                setattr(task, field, value)

        task.updated_at = datetime.utcnow()

        db.commit()
        db.refresh(task)
        return task

    @staticmethod
    def delete_task(db: Session, task_id: str) -> bool:
        """Delete a task and recalculate order positions."""
        task = TaskService.get_task_by_id(db, task_id)
        if not task:
            return False

        status = task.status
        order = task.order_position

        db.delete(task)

        # Recalculate order positions for tasks in the same column
        tasks_to_update = (
            db.query(Task).filter(Task.status == status, Task.order_position > order).all()
        )

        for t in tasks_to_update:
            t.order_position -= 1

        db.commit()
        return True
