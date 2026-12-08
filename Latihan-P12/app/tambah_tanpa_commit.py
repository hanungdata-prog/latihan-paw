from sqlalchemy import select

from .database import SessionLocal
from .models import Matkul

KODE = "IF25-20998"


def main():
    with SessionLocal() as db:
        db.add(Matkul(kode=KODE, nama="Tanpa Commit", sks=2))
        # db.commit() sengaja dihapus untuk melihat apa yang terjadi.

        masih_di_session = db.scalar(select(Matkul).where(Matkul.kode == KODE))
        print("Masih terlihat di session ini:", masih_di_session is not None)

    # Setelah `with` selesai, session ditutup dan transaksi belum commit
    # sehingga perubahan dibatalkan (rollback).


if __name__ == "__main__":
    main()
