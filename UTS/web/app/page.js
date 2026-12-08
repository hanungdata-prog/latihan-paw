"use client";

import { useEffect, useState } from "react";
import BukuItem from "../components/BukuItem";
import styles from "./page.module.css";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
const FORM_KOSONG = {
  judul: "",
  penulis: "",
  tahun: 2026,
  deskripsi: "",
  kategori_id: "",
};

export default function Beranda() {
  const [buku, setBuku] = useState([]);
  const [kategori, setKategori] = useState([]);
  const [form, setForm] = useState(FORM_KOSONG);
  const [editId, setEditId] = useState(null);
  const [memuat, setMuat] = useState(true);
  const [galat, setGalat] = useState("");
  const [pesan, setPesan] = useState("");

  async function ambilData() {
    const [resBuku, resKategori] = await Promise.all([
      fetch(`${API}/item`),
      fetch(`${API}/kategori`),
    ]);
    if (!resBuku.ok || !resKategori.ok) {
      throw new Error("Gagal menghubungi API");
    }
    setBuku(await resBuku.json());
    setKategori(await resKategori.json());
  }

  useEffect(() => {
    ambilData()
      .catch((err) => setGalat(err.message))
      .finally(() => setMuat(false));
  }, []);

  function ubah(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function tampilkanGalat(data) {
    if (Array.isArray(data.detail)) {
      setGalat(data.detail.map((d) => d.msg).join("; "));
    } else {
      setGalat(String(data.detail));
    }
  }

  async function simpan(e) {
    e.preventDefault();
    setGalat("");
    setPesan("");

    const body = {
      judul: form.judul,
      penulis: form.penulis,
      tahun: Number(form.tahun),
      deskripsi: form.deskripsi || null,
      kategori_id: form.kategori_id === "" ? null : Number(form.kategori_id),
    };

    const res = await fetch(editId ? `${API}/item/${editId}` : `${API}/item`, {
      method: editId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();

    if (!res.ok) {
      tampilkanGalat(data);
      return;
    }

    setPesan(editId ? "Buku berhasil diubah" : "Buku berhasil ditambahkan");
    setForm(FORM_KOSONG);
    setEditId(null);
    await ambilData();
  }

  function isiForm(b) {
    setForm({
      judul: b.judul,
      penulis: b.penulis,
      tahun: b.tahun,
      deskripsi: b.deskripsi || "",
      kategori_id: b.kategori_id ?? "",
    });
    setEditId(b.id);
    setPesan("");
  }

  async function hapus(id) {
    const res = await fetch(`${API}/item/${id}`, { method: "DELETE" });
    if (res.status === 204) {
      setPesan("Buku berhasil dihapus");
      await ambilData();
    } else {
      const data = await res.json();
      tampilkanGalat(data);
    }
  }

  if (memuat) return <p className={styles.pesan}>Memuat katalog...</p>;

  return (
    <main className={styles.utama}>
      <h1>Katalog Buku</h1>

      <form className={styles.form} onSubmit={simpan}>
        <label>
          Judul
          <input name="judul" value={form.judul} onChange={ubah} required />
        </label>
        <label>
          Penulis
          <input name="penulis" value={form.penulis} onChange={ubah} required />
        </label>
        <label>
          Tahun
          <input name="tahun" type="number" value={form.tahun} onChange={ubah} />
        </label>
        <label>
          Kategori
          <select name="kategori_id" value={form.kategori_id} onChange={ubah}>
            <option value="">Tanpa kategori</option>
            {kategori.map((k) => (
              <option key={k.id} value={k.id}>{k.nama}</option>
            ))}
          </select>
        </label>
        <label>
          Deskripsi
          <textarea name="deskripsi" value={form.deskripsi} onChange={ubah} />
        </label>
        <button type="submit">{editId ? "Simpan perubahan" : "Tambah buku"}</button>
      </form>

      {galat && <p className={styles.galat}>{galat}</p>}
      {pesan && <p className={styles.pesan}>{pesan}</p>}

      <ul className={styles.daftar}>
        {buku.map((b) => (
          <BukuItem key={b.id} buku={b} onEdit={isiForm} onHapus={hapus} />
        ))}
      </ul>
    </main>
  );
}
