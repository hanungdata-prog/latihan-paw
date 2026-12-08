"""Tambah kolom deskripsi ke tabel matkul.

Revision ID: 0002
Revises: 0001
"""

from alembic import op
import sqlalchemy as sa

revision = "0002"
down_revision = "0001"
branch_labels = None
depends_on = None


def upgrade():
    op.add_column(
        "matkul",
        sa.Column("deskripsi", sa.String(length=500), nullable=True),
    )


def downgrade():
    op.drop_column("matkul", "deskripsi")
