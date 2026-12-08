from sqlalchemy import (
    CheckConstraint,
    Column,
    DateTime,
    ForeignKey,
    Integer,
    String,
    Text,
    func,
)
from sqlalchemy.orm import relationship

from .database import Base


class Kategori(Base):
    __tablename__ = "kategori"

    id = Column(Integer, primary_key=True)
    nama = Column(String(100), unique=True, nullable=False)
    items = relationship("Item", back_populates="kategori")


class Item(Base):
    __tablename__ = "item"

    id = Column(Integer, primary_key=True)
    judul = Column(String(200), nullable=False)
    penulis = Column(String(100), nullable=False)
    tahun = Column(Integer, nullable=False)
    deskripsi = Column(Text, nullable=True)
    kategori_id = Column(
        Integer,
        ForeignKey("kategori.id", ondelete="SET NULL"),
        nullable=True,
    )
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    kategori = relationship("Kategori", back_populates="items")

    __table_args__ = (
        CheckConstraint("tahun BETWEEN 1900 AND 2100", name="ck_item_tahun"),
    )
