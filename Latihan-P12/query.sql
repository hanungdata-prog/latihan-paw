-- ============================================================
-- Tugas Praktikum Minggu 12 — NIM 124140207
-- A = 7 (digit terakhir), B = 3 (digit kedua dari belakang)
-- Simpan semua query di berkas ini supaya bisa dipakai lagi.
-- ============================================================

-- ------------------------------------------------------------
-- Bagian 1.1 — Buat basis data, lalu jalankan schema.sql & seed.sql
-- Dari psql -d postgres:
--   CREATE DATABASE krs_124140207;
-- Dari terminal:
--   psql -U postgres -d krs_124140207 -f schema.sql
--   psql -U postgres -d krs_124140207 -f seed.sql
-- ------------------------------------------------------------

-- Bagian 1.2 — Tambahkan diri sendiri ke tabel mahasiswa
INSERT INTO mahasiswa (nim, nama)
VALUES ('124140207', 'Hanung');

-- Ambil mata kuliah semester 3.
-- Teks tugas menulis "tiga mata kuliah"; lembar hands-on P12 meminta
-- 3 + (A mod 3) = 3 + (7 mod 3) = 4. Di sini dipakai 4 sesuai NIM.
INSERT INTO krs (mahasiswa_id, matkul_id, semester)
SELECT m.id, k.id, 3
FROM mahasiswa AS m
CROSS JOIN matkul AS k
WHERE m.nim = '124140207'
  AND k.kode IN ('IF25-22014', 'IF25-22017', 'IF25-21012', 'IF25-21020');

-- Bagian 1.2 tambahan — lihat mata kuliah SKS 3 urut nama, sebelum UPDATE
SELECT kode, nama, sks
FROM matkul
WHERE sks = 3
ORDER BY nama;

-- Ubah SKS salah satu mata kuliah pilihan
UPDATE matkul
SET sks = 4
WHERE kode = 'IF25-21020';

-- Lihat hasil sesudah UPDATE
SELECT kode, nama, sks
FROM matkul
WHERE kode = 'IF25-21020';

-- Bagian 1.3 — KRS lengkap semester 3 dengan JOIN tiga tabel
SELECT m.nim,
       m.nama AS mahasiswa,
       k.nama AS mata_kuliah,
       k.sks,
       r.semester
FROM krs AS r
JOIN mahasiswa AS m ON m.id = r.mahasiswa_id
JOIN matkul AS k ON k.id = r.matkul_id
WHERE r.semester = 3
ORDER BY m.nim, k.nama;

-- Bagian 1.4 — Total SKS per mahasiswa yang di atas 6 + B = 9
SELECT m.nim,
       m.nama,
       SUM(k.sks) AS total_sks
FROM krs AS r
JOIN mahasiswa AS m ON m.id = r.mahasiswa_id
JOIN matkul AS k ON k.id = r.matkul_id
GROUP BY m.nim, m.nama
HAVING SUM(k.sks) > 9
ORDER BY total_sks DESC;
