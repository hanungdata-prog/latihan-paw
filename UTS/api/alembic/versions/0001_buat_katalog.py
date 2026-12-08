"""Buat tabel kategori dan item untuk katalog buku.

Revision ID: 0001
Revises: None
"""

from alembic import op
import sqlalchemy as sa

revision = "0001"
down_revision = None
branch_labels = None
depends_on = None


def upgrade():
    op.create_table(
        "kategori",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("nama", sa.String(length=100), nullable=False, unique=True),
    )
    op.create_table(
        "item",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("judul", sa.String(length=200), nullable=False),
        sa.Column("penulis", sa.String(length=100), nullable=False),
        sa.Column("tahun", sa.Integer(), nullable=False),
        sa.Column("deskripsi", sa.Text(), nullable=True),
        sa.Column(
            "kategori_id",
            sa.Integer(),
            sa.ForeignKey("kategori.id", ondelete="SET NULL"),
            nullable=True,
        ),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.func.now(),
            nullable=False,
        ),
        sa.CheckConstraint("tahun BETWEEN 1900 AND 2100", name="ck_item_tahun"),
    )


def downgrade():
    op.drop_table("item")
    op.drop_table("kategori")
