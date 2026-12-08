from sqlalchemy import CheckConstraint, Column, Integer, String

from .database import Base


class Matkul(Base):
    __tablename__ = "matkul"

    id = Column(Integer, primary_key=True, index=True)
    kode = Column(String(12), unique=True, nullable=False, index=True)
    nama = Column(String(255), nullable=False)
    sks = Column(Integer, nullable=False)
    deskripsi = Column(String(500), nullable=True)

    __table_args__ = (
        CheckConstraint("sks BETWEEN 1 AND 6", name="ck_matkul_sks"),
    )
