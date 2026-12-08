from pydantic import BaseModel, Field


class KategoriIn(BaseModel):
    nama: str = Field(min_length=2, max_length=100)


class KategoriOut(KategoriIn):
    id: int

    model_config = {"from_attributes": True}


class ItemIn(BaseModel):
    judul: str = Field(min_length=2, max_length=200)
    penulis: str = Field(min_length=2, max_length=100)
    tahun: int = Field(ge=1900, le=2100)
    deskripsi: str | None = None
    kategori_id: int | None = None


class ItemOut(ItemIn):
    id: int
    kategori: KategoriOut | None = None

    model_config = {"from_attributes": True}
