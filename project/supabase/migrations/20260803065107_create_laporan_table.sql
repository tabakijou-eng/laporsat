/*
# Buat tabel laporan LaporSat

1. Tujuan
   Menyimpan pengaduan masyarakat untuk Satpol PP Kabupaten Kuantan Singingi.
   Aplikasi publik (tanpa login) mengirim laporan; admin (petugas) login untuk
   melihat dan menindaklanjuti.

2. Tabel baru: laporan
   - id            uuid, primary key, default gen_random_uuid()
   - created_at    timestamptz, default now()
   - nama          text, nullable (pelapor boleh anonim)
   - telepon       text, nullable
   - lokasi        text, NOT NULL (lokasi kejadian)
   - jenis_pelanggaran text, NOT NULL (Perda / Perkada / Gangguan Ketertiban / Lainnya)
   - uraian        text, NOT NULL (uraian kejadian)
   - foto          text, nullable (URL publik foto dari Storage)
   - status        text, NOT NULL, default 'Baru' (Baru / Proses / Selesai)

3. Keamanan (RLS)
   - RLS diaktifkan pada tabel laporan.
   - Aplikasi publik (anon) hanya boleh INSERT (mengirim laporan baru).
   - SELECT, UPDATE, DELETE hanya untuk petugas yang terautentikasi (admin).
   - Dengan demikian masyarakat dapat melapor tanpa login, tetapi tidak dapat
     melihat/mengubah/menghapus laporan orang lain.

4. Catatan
   - Tidak ada kolom user_id karena laporan dikirim publik (tanpa login).
   - Admin diatur melalui Supabase Auth (email/password).
*/

CREATE TABLE IF NOT EXISTS laporan (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  nama text,
  telepon text,
  lokasi text NOT NULL,
  jenis_pelanggaran text NOT NULL,
  uraian text NOT NULL,
  foto text,
  status text NOT NULL DEFAULT 'Baru'
);

ALTER TABLE laporan ENABLE ROW LEVEL SECURITY;

-- Public: siapa saja (anon) boleh mengirim laporan baru
DROP POLICY IF EXISTS "anon_insert_laporan" ON laporan;
CREATE POLICY "anon_insert_laporan" ON laporan FOR INSERT
  TO anon, authenticated WITH CHECK (true);

-- Admin: petugas terautentikasi dapat melihat semua laporan
DROP POLICY IF EXISTS "auth_select_laporan" ON laporan;
CREATE POLICY "auth_select_laporan" ON laporan FOR SELECT
  TO authenticated USING (true);

-- Admin: petugas terautentikasi dapat memperbarui status laporan
DROP POLICY IF EXISTS "auth_update_laporan" ON laporan;
CREATE POLICY "auth_update_laporan" ON laporan FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

-- Admin: petugas terautentikasi dapat menghapus laporan
DROP POLICY IF EXISTS "auth_delete_laporan" ON laporan;
CREATE POLICY "auth_delete_laporan" ON laporan FOR DELETE
  TO authenticated USING (true);

-- Index untuk pengurutan berdasarkan waktu terbaru
CREATE INDEX IF NOT EXISTS laporan_created_at_idx ON laporan (created_at DESC);
