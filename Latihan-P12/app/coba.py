from sqlalchemy import select

from .database import SessionLocal
from .models import Matkul


def main():
    with SessionLocal() as db:
        query = (
            select(Matkul)
            .where(Matkul.sks == 3)
            .order_by(Matkul.nama)
        )
        for matkul in db.scalars(query):
            print(f"{matkul.kode} | {matkul.nama} | {matkul.sks} SKS")


if __name__ == "__main__":
    main()
