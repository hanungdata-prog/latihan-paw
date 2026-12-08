from sqlalchemy import select

from .database import SessionLocal
from .models import Matkul

KODE = "IF25-20999"


def main():
    with SessionLocal() as db:
        sudah_ada = db.scalar(select(Matkul).where(Matkul.kode == KODE))
        if sudah_ada:
            print(f"{KODE} sudah ada, tidak ditambahkan lagi")
            return

        matkul = Matkul(kode=KODE, nama="Literasi Data", sks=2)
        db.add(matkul)
        db.commit()
        print(f"Ditambahkan: {KODE}")


if __name__ == "__main__":
    main()
