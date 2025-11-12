"""Task model."""

import uuid
from datetime import datetime

from sqlalchemy import CheckConstraint, Column, DateTime, Integer, String

from todo_list.database import Base


class Task(Base):
    """Task model."""

    __tablename__ = "tasks"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    title = Column(String(200), nullable=False)
    due_date = Column(String(10), nullable=False)  # ISO-8601 date format
    status = Column(String(10), nullable=False, default="TODO")
    priority = Column(String(10), nullable=True)
    tag = Column(String(50), nullable=True)
    order_position = Column(Integer, nullable=False, default=0)
    created_at = Column(DateTime, nullable=False, default=datetime.utcnow)
    updated_at = Column(DateTime, nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow)

    __table_args__ = (
        CheckConstraint("LENGTH(TRIM(title)) > 0", name="title_not_empty"),
        CheckConstraint("status IN ('TODO', 'DOING', 'DONE')", name="valid_status"),
        CheckConstraint(
            "priority IS NULL OR priority IN ('HIGH', 'MEDIUM', 'LOW')", name="valid_priority"
        ),
        CheckConstraint("order_position >= 0", name="order_non_negative"),
        CheckConstraint("LENGTH(title) <= 200", name="title_max_length"),
        CheckConstraint("tag IS NULL OR LENGTH(tag) <= 50", name="tag_max_length"),
    )

    def __repr__(self):
        """String representation."""
        return f"<Task(id={self.id}, title={self.title}, status={self.status})>"
