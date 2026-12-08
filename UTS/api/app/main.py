from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import select
from sqlalchemy.orm import Session

from .database import get_db
from .models import Item, Kategori
from .schemas import ItemIn, ItemOut, KategoriIn, KategoriOut

app = FastAPI(title="API Katalog Buku")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/kategori", response_model=list[KategoriOut])
def daftar_kategori(db: Session = Depends(get_db)):
    return db.scalars(select(Kategori).order_by(Kategori.nama)).all()


@app.post("/kategori", status_code=status.HTTP_201_CREATED, response_model=KategoriOut)
def tambah_kategori(data: KategoriIn, db: Session = Depends(get_db)):
    if db.scalar(select(Kategori).where(Kategori.nama == data.nama)):
        raise HTTPException(status_code=409, detail="Nama kategori sudah ada")

    kategori = Kategori(**data.model_dump())
    db.add(kategori)
    db.commit()
    db.refresh(kategori)
    return kategori


@app.get("/item", response_model=list[ItemOut])
def daftar_item(kategori_id: int | None = None, db: Session = Depends(get_db)):
    query = select(Item)
    if kategori_id is not None:
        query = query.where(Item.kategori_id == kategori_id)
    return db.scalars(query.order_by(Item.judul)).all()


@app.get("/item/{item_id}", response_model=ItemOut)
def detail_item(item_id: int, db: Session = Depends(get_db)):
    item = db.get(Item, item_id)
    if item is None:
        raise HTTPException(status_code=404, detail="Buku tidak ditemukan")
    return item


@app.post("/item", status_code=status.HTTP_201_CREATED, response_model=ItemOut)
def tambah_item(data: ItemIn, db: Session = Depends(get_db)):
    if data.kategori_id is not None and db.get(Kategori, data.kategori_id) is None:
        raise HTTPException(status_code=422, detail="Kategori tidak ditemukan")

    item = Item(**data.model_dump())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@app.put("/item/{item_id}", response_model=ItemOut)
def ubah_item(item_id: int, data: ItemIn, db: Session = Depends(get_db)):
    item = db.get(Item, item_id)
    if item is None:
        raise HTTPException(status_code=404, detail="Buku tidak ditemukan")
    if data.kategori_id is not None and db.get(Kategori, data.kategori_id) is None:
        raise HTTPException(status_code=422, detail="Kategori tidak ditemukan")

    for field, value in data.model_dump().items():
        setattr(item, field, value)

    db.commit()
    db.refresh(item)
    return item


@app.delete("/item/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
def hapus_item(item_id: int, db: Session = Depends(get_db)):
    item = db.get(Item, item_id)
    if item is None:
        raise HTTPException(status_code=404, detail="Buku tidak ditemukan")

    db.delete(item)
    db.commit()
