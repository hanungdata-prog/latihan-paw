"use client";

import { useRef, useState } from "react";
import styles from "./ringkas.module.css";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export default function Ringkas() {
  const [teks, setTeks] = useState("");
  const [hasil, setHasil] = useState(null);
  const [memuat, setMuat] = useState(false);
  const [galat, setGalat] = useState("");
  const pengendali = useRef(null);

  async function jalankan(e) {
    e.preventDefault();
    setGalat("");
    setHasil(null);
    setMuat(true);
    pengendali.current = new AbortController();

    try {
      const res = await fetch(`${API}/ringkas`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ teks }),
        signal: pengendali.current.signal,
      });
      const data = await res.json();

      if (!res.ok) {
        if (res.status === 502) {
          setGalat("Layanan AI gagal. Periksa koneksi atau coba lagi nanti.");
        } else if (Array.isArray(data.detail)) {
          setGalat(data.detail.map((d) => d.msg).join("; "));
        } else {
          setGalat(String(data.detail));
        }
        return;
      }

      setHasil({ poin: data.poin.join("\n"), kategori: data.kategori });
    } catch (err) {
      if (err.name === "AbortError") {
        setGalat("Ringkasan dibatalkan.");
      } else {
        setGalat("Gagal menghubungi layanan AI.");
      }
    } finally {
      setMuat(false);
      pengendali.current = null;
    }
  }

  function batal() {
    pengendali.current?.abort();
  }

  return (
    <main className={styles.utama}>
      <h1>Ringkas deskripsi buku</h1>

      <form className={styles.form} onSubmit={jalankan}>
        <label>
          Deskripsi (minimal 50 karakter)
          <textarea
            value={teks}
            onChange={(e) => setTeks(e.target.value)}
            rows={6}
          />
        </label>
        <div className={styles.aksi}>
          <button type="submit" disabled={memuat}>Ringkas</button>
          <button type="button" onClick={batal} disabled={!memuat}>Batal</button>
        </div>
        <p className={styles.status}>
          {memuat ? "Memproses... perkiraan selesai beberapa detik." : ""}
        </p>
      </form>

      {galat && <p className={styles.galat}>{galat}</p>}

      {hasil && (
        <section className={styles.hasil}>
          <strong>Dibuat AI — periksa sebelum dipakai</strong>
          <textarea
            value={hasil.poin}
            onChange={(e) => setHasil({ ...hasil, poin: e.target.value })}
            rows={4}
          />
          <label>
            Kategori
            <select
              value={hasil.kategori}
              onChange={(e) => setHasil({ ...hasil, kategori: e.target.value })}
            >
              <option value="Fiksi">Fiksi</option>
              <option value="Nonfiksi">Nonfiksi</option>
              <option value="Teknologi">Teknologi</option>
            </select>
          </label>
        </section>
      )}
    </main>
  );
}
