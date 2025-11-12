"""Database models package."""

from enum import Enum


class TaskStatus(str, Enum):
    """Task status enum."""

    TODO = "TODO"
    DOING = "DOING"
    DONE = "DONE"


class TaskPriority(str, Enum):
    """Task priority enum."""

    HIGH = "HIGH"
    MEDIUM = "MEDIUM"
    LOW = "LOW"
