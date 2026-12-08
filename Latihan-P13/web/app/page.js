import Link from "next/link";

export default function Beranda() {
  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: 24 }}>
      <h1>Ringkas Deskripsi Buku</h1>
      <p><Link href="/ringkas">Buka halaman ringkas</Link></p>
    </main>
  );
}
