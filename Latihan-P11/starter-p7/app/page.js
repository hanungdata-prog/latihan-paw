// TODO 1.2: tampilkan 3 + (A mod 3) KartuMatkul dengan map dan key
// TODO 2: tombol Ambil mata kuliah, total SKS di atas, batas 20 + B SKS (butuh "use client")
// TODO 3: ganti array tetap dengan data dari /matkul.json (useEffect, teks memuat, pesan gagal)
"use client";
import { useEffect, useState } from "react";
import KartuMatkul from "../components/KartuMatkul";

export default function Beranda() {
  const [matkul, setMatkul] = useState([]);
  const [memuat, setMuat] = useState(true);
  const [gagal, setGagal ] = useState("");

  useEffect(() => {
    fetch("http://localhost:8000/matkul")
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((data) => setMatkul(data))
    .catch((err) => setGagal(err.message))
    .finally(() => setMuat(false));
  }, []);

  if (memuat) return <p>Memuat...</p>;
  if (gagal) return <p>Gagal memuat data: {gagal}</p>;

  return (
    <main>
      <h1>Mata Kuliah</h1>
    {matkul.map((m) => (
      <KartuMatkul key={m.kode} kode={m.kode} nama={m.nama} sks={m.sks}></KartuMatkul>
    ))}
    </main>
  )
}
