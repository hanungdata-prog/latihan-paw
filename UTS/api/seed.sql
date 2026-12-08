-- Data contoh untuk database uts_124140207 (setelah alembic upgrade head).
INSERT INTO kategori (nama) VALUES
  ('Fiksi'), ('Nonfiksi'), ('Teknologi');

INSERT INTO item (judul, penulis, tahun, deskripsi, kategori_id)
SELECT 'Laskar Pelangi', 'Andrea Hirata', 2005,
       'Novel tentang pendidikan di Belitung.',
       id FROM kategori WHERE nama = 'Fiksi';

INSERT INTO item (judul, penulis, tahun, deskripsi, kategori_id)
SELECT 'Clean Code', 'Robert C. Martin', 2008,
       'Panduan menulis kode yang mudah dibaca.',
       id FROM kategori WHERE nama = 'Teknologi';
