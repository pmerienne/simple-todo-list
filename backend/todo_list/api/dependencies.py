"""API dependencies."""

from typing import Generator

from sqlalchemy.orm import Session

from todo_list.database import get_db


# Database session dependency
def get_db_session() -> Generator[Session, None, None]:
    """Get database session."""
    yield from get_db()
