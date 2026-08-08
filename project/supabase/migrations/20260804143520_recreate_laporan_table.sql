/*
# Buat ulang tabel laporan LaporSat

Tabel laporan hilang dari database, menyebabkan formulir pengaduan dan
dashboard gagal memuat/menyimpan data. Migration ini membuat ulang tabel
beserta kebijakan RLS dan data contoh.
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
