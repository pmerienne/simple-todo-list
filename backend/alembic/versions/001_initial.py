"""Initial migration - create tasks table

Revision ID: 001
Revises:
Create Date: 2025-11-12

"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision: str = "001"
down_revision: Union[str, None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.create_table(
        "tasks",
        sa.Column("id", sa.String(36), primary_key=True),
        sa.Column("title", sa.String(200), nullable=False),
        sa.Column("due_date", sa.String(10), nullable=False),
        sa.Column("status", sa.String(10), nullable=False),
        sa.Column("priority", sa.String(10), nullable=True),
        sa.Column("tag", sa.String(50), nullable=True),
        sa.Column("order_position", sa.Integer, nullable=False),
        sa.Column("created_at", sa.DateTime, nullable=False),
        sa.Column("updated_at", sa.DateTime, nullable=False),
        sa.CheckConstraint("LENGTH(TRIM(title)) > 0", name="title_not_empty"),
        sa.CheckConstraint("status IN ('TODO', 'DOING', 'DONE')", name="valid_status"),
        sa.CheckConstraint(
            "priority IS NULL OR priority IN ('HIGH', 'MEDIUM', 'LOW')", name="valid_priority"
        ),
        sa.CheckConstraint("order_position >= 0", name="order_non_negative"),
        sa.CheckConstraint("LENGTH(title) <= 200", name="title_max_length"),
        sa.CheckConstraint("tag IS NULL OR LENGTH(tag) <= 50", name="tag_max_length"),
    )

    # Create indexes
    op.create_index("idx_tasks_status_order", "tasks", ["status", "order_position"])
    op.create_index(
        "idx_tasks_created_at", "tasks", ["created_at"], postgresql_ops={"created_at": "DESC"}
    )


def downgrade() -> None:
    op.drop_index("idx_tasks_created_at", table_name="tasks")
    op.drop_index("idx_tasks_status_order", table_name="tasks")
    op.drop_table("tasks")
