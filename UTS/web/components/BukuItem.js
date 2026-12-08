export default function BukuItem({ buku, onEdit, onHapus }) {
  return (
    <li>
      <strong>{buku.judul}</strong>
      <span> — {buku.penulis}, {buku.tahun}</span>
      {buku.kategori && <em> · {buku.kategori.nama}</em>}
      <div>
        <button type="button" onClick={() => onEdit(buku)}>Ubah</button>
        <button type="button" onClick={() => onHapus(buku.id)}>Hapus</button>
      </div>
    </li>
  );
}
