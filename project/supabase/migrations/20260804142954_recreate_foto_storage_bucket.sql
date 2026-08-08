/*
# Buat ulang storage bucket "foto-laporan"

Bucket ini hilang dari database, menyebabkan upload foto dari formulir
pengaduan gagal. Migration ini membuat ulang bucket publik dan kebijakan
RLS yang mengizinkan anon upload + read, serta admin delete.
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
