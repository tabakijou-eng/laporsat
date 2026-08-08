import { useState, type FormEvent } from 'react';
import { Upload, ImagePlus, CheckCircle2, ArrowLeft, FileWarning, Waves } from 'lucide-react';
import { supabase, FOTO_BUCKET } from '@/lib/supabase';
import { JENIS_PELANGGARAN, type JenisPelanggaran } from '@/lib/types';
import { type Page } from '@/components/Header';
import { Spinner } from '@/components/Spinner';
import { Alert } from '@/components/Alert';

interface FormulirProps {
  onNavigate: (page: Page) => void;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_TYPES = ['image/jpeg', 'image/jpg', 'image/png'];

export function Formulir({ onNavigate }: FormulirProps) {
  const [nama, setNama] = useState('');
  const [telepon, setTelepon] = useState('');
  const [lokasi, setLokasi] = useState('');
  const [jenis, setJenis] = useState<JenisPelanggaran | ''>('');
  const [uraian, setUraian] = useState('');
  const [foto, setFoto] = useState<File | null>(null);
  const [fotoPreview, setFotoPreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState('');

  const handleFoto = (file: File | undefined) => {
    if (!file) return;
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setErrors((e) => ({ ...e, foto: 'Format file harus .jpg, .jpeg, atau .png' }));
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setErrors((e) => ({ ...e, foto: 'Ukuran file maksimal 5MB' }));
      return;
    }
    setFoto(file);
    setFotoPreview(URL.createObjectURL(file));
    setErrors((e) => ({ ...e, foto: '' }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!lokasi.trim()) e.lokasi = 'Lokasi kejadian wajib diisi';
    if (!jenis) e.jenis = 'Jenis pelanggaran wajib dipilih';
    if (!uraian.trim()) e.uraian = 'Uraian kejadian wajib diisi';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const uploadFoto = async (file: File): Promise<string | null> => {
    const ext = file.name.split('.').pop() || 'jpg';
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}.${ext}`;
    const { error } = await supabase.storage.from(FOTO_BUCKET).upload(fileName, file, {
      contentType: file.type,
      cacheControl: '3600',
    });
    if (error) throw new Error('Gagal mengunggah foto: ' + error.message);
    const { data } = supabase.storage.from(FOTO_BUCKET).getPublicUrl(fileName);
    return data.publicUrl;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      let fotoUrl: string | null = null;
      if (foto) fotoUrl = await uploadFoto(foto);

      const { error } = await supabase.from('laporan').insert({
        nama: nama.trim() || null,
        telepon: telepon.trim() || null,
        lokasi: lokasi.trim(),
        jenis_pelanggaran: jenis,
        uraian: uraian.trim(),
        foto: fotoUrl,
        status: 'Baru',
      });

      if (error) throw new Error(error.message);

      setSuccess(true);
      setNama('');
      setTelepon('');
      setLokasi('');
      setJenis('');
      setUraian('');
      setFoto(null);
      setFotoPreview(null);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Terjadi kesalahan saat mengirim laporan');
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="container-page flex min-h-[60vh] items-center justify-center py-16">
        <div className="card w-full max-w-lg p-10 text-center animate-scale-in">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-hijau-100">
            <CheckCircle2 className="h-11 w-11 text-hijau" />
          </div>
          <h2 className="mt-6 text-2xl font-extrabold text-ink">Laporan Terkirim!</h2>
          <p className="mt-3 text-ink/60 leading-relaxed">
            Terima kasih! Laporan Anda telah terkirim dan akan segera ditindaklanjuti
            oleh petugas Satpol PP Kabupaten Kuantan Singingi.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button onClick={() => setSuccess(false)} className="btn-gold px-6 py-3">
              Buat Laporan Lagi
            </button>
            <button onClick={() => onNavigate('beranda')} className="btn-outline px-6 py-3">
              Kembali ke Beranda
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-page py-10 md:py-14">
      <button
        onClick={() => onNavigate('beranda')}
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink/60 hover:text-merah"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Beranda
      </button>

      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <span className="eyebrow bg-merah-50 text-merah">
            <Waves className="h-4 w-4" />
            Formulir Pengaduan
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-ink">FORMULIR PENGADUAN LAPORSAT</h1>
          <p className="mt-3 text-ink/60">
            Laporkan pelanggaran Perda dan gangguan ketertiban umum
          </p>
        </div>

        <form onSubmit={handleSubmit} className="card mt-8 p-6 md:p-8">
          {serverError && (
            <div className="mb-6">
              <Alert variant="error" message={serverError} onClose={() => setServerError('')} />
            </div>
          )}

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="nama">
                Nama Pelapor <span className="font-normal text-ink/40">(opsional)</span>
              </label>
              <input
                id="nama"
                type="text"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                placeholder="Nama Anda"
                className="input"
              />
            </div>
            <div>
              <label className="label" htmlFor="telepon">
                Nomor Telepon <span className="font-normal text-ink/40">(opsional)</span>
              </label>
              <input
                id="telepon"
                type="text"
                value={telepon}
                onChange={(e) => setTelepon(e.target.value)}
                placeholder="08xx-xxxx-xxxx"
                className="input"
              />
            </div>
          </div>

          <div className="mt-6">
            <label className="label" htmlFor="lokasi">
              Lokasi Kejadian <span className="text-merah">*</span>
            </label>
            <input
              id="lokasi"
              type="text"
              value={lokasi}
              onChange={(e) => setLokasi(e.target.value)}
              placeholder="Contoh: Trotoar Jl. Jenderal Sudirman, Teluk Kuantan"
              className={`input ${errors.lokasi ? 'border-merah ring-1 ring-merah-200' : ''}`}
            />
            {errors.lokasi && <p className="mt-1.5 text-sm text-merah">{errors.lokasi}</p>}
          </div>

          <div className="mt-6">
            <label className="label" htmlFor="jenis">
              Jenis Pelanggaran <span className="text-merah">*</span>
            </label>
            <select
              id="jenis"
              value={jenis}
              onChange={(e) => setJenis(e.target.value as JenisPelanggaran)}
              className={`input ${errors.jenis ? 'border-merah ring-1 ring-merah-200' : ''}`}
            >
              <option value="">Pilih jenis pelanggaran</option>
              {JENIS_PELANGGARAN.map((j) => (
                <option key={j} value={j}>{j}</option>
              ))}
            </select>
            {errors.jenis && <p className="mt-1.5 text-sm text-merah">{errors.jenis}</p>}
          </div>

          <div className="mt-6">
            <label className="label" htmlFor="uraian">
              Uraian Kejadian <span className="text-merah">*</span>
            </label>
            <textarea
              id="uraian"
              rows={5}
              value={uraian}
              onChange={(e) => setUraian(e.target.value)}
              placeholder="Jelaskan kejadian secara detail..."
              className={`input resize-y ${errors.uraian ? 'border-merah ring-1 ring-merah-200' : ''}`}
            />
            {errors.uraian && <p className="mt-1.5 text-sm text-merah">{errors.uraian}</p>}
          </div>

          <div className="mt-6">
            <label className="label">
              Upload Foto <span className="font-normal text-ink/40">(opsional)</span>
            </label>
            <div className={`rounded-lg border-2 border-dashed p-6 text-center transition ${errors.foto ? 'border-merah' : 'border-ink/15 hover:border-hijau-400'}`}>
              {fotoPreview ? (
                <div className="space-y-3">
                  <img src={fotoPreview} alt="Pratinjau foto" className="mx-auto max-h-48 rounded-lg" />
                  <button
                    type="button"
                    onClick={() => { setFoto(null); setFotoPreview(null); }}
                    className="text-sm font-semibold text-merah hover:text-merah-500"
                  >
                    Hapus foto
                  </button>
                </div>
              ) : (
                <label htmlFor="foto" className="flex cursor-pointer flex-col items-center gap-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-hijau-50 text-hijau">
                    <ImagePlus className="h-6 w-6" />
                  </div>
                  <span className="text-sm font-medium text-ink/70">
                    Klik untuk memilih foto
                  </span>
                  <span className="text-xs text-ink/40">Format .jpg, .jpeg, .png — maksimal 5MB</span>
                  <input
                    id="foto"
                    type="file"
                    accept="image/jpeg,image/jpg,image/png"
                    className="hidden"
                    onChange={(e) => handleFoto(e.target.files?.[0])}
                  />
                </label>
              )}
            </div>
            {errors.foto && <p className="mt-1.5 text-sm text-merah">{errors.foto}</p>}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn-red mt-8 w-full py-3.5 text-base"
          >
            {submitting ? (
              <>
                <Spinner className="h-5 w-5" />
                Mengirim laporan...
              </>
            ) : (
              <>
                <Upload className="h-5 w-5" />
                Kirim Laporan
              </>
            )}
          </button>

          <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-ink/40">
            <FileWarning className="h-3.5 w-3.5" />
            Pastikan data yang Anda masukkan benar. Laporan akan langsung diteruskan ke petugas.
          </p>
        </form>
      </div>
    </div>
  );
}
