/*
# Buat storage bucket "foto-laporan"

1. Tujuan
   Menyimpan foto bukti yang diupload masyarakat saat melaporkan pelanggaran.

2. Storage bucket baru: foto-laporan
   - Public bucket (file dapat diakses publik melalui URL publik)
   - Digunakan oleh aplikasi publik (anon) untuk upload foto

3. Keamanan
   - anon boleh INSERT (upload) ke bucket
   - Semua role boleh SELECT (membaca URL publik foto)
   - Hanya authenticated (admin) yang boleh DELETE foto
*/

INSERT INTO storage.buckets (id, name, public)
VALUES ('foto-laporan', 'foto-laporan', true)
ON CONFLICT (id) DO NOTHING;

-- anon boleh upload foto
DROP POLICY IF EXISTS "anon_upload_foto" ON storage.objects;
CREATE POLICY "anon_upload_foto" ON storage.objects FOR INSERT
  TO anon, authenticated
  WITH CHECK (bucket_id = 'foto-laporan');

-- semua role boleh membaca foto (public bucket)
DROP POLICY IF EXISTS "read_foto_laporan" ON storage.objects;
CREATE POLICY "read_foto_laporan" ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'foto-laporan');

-- hanya admin (authenticated) yang boleh menghapus foto
DROP POLICY IF EXISTS "auth_delete_foto" ON storage.objects;
CREATE POLICY "auth_delete_foto" ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'foto-laporan');
