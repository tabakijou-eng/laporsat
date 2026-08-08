import { QrCode, ClipboardList, FileCheck2, Clock, ShieldCheck, ArrowRight, HelpCircle, Waves } from 'lucide-react';
import { type Page } from '@/components/Header';

interface CaraLaporProps {
  onNavigate: (page: Page) => void;
}

const steps = [
  { icon: QrCode, title: '1. Buka Formulir', desc: 'Akses formulir LaporSat melalui tombol "Buat Laporan" di situs. Anda juga bisa menemukan QR Code LaporSat di banner, kantor, atau tempat umum.' },
  { icon: ClipboardList, title: '2. Isi Formulir Pengaduan', desc: 'Lengkapi formulir: lokasi kejadian (wajib), jenis pelanggaran (wajib), uraian kejadian (wajib). Nama dan nomor telepon bersifat opsional jika Anda ingin anonim.' },
  { icon: FileCheck2, title: '3. Upload Foto Bukti', desc: 'Anda dapat melampirkan foto bukti pelanggaran (format .jpg, .jpeg, .png, maksimal 5MB) untuk memperkuat laporan.' },
  { icon: Clock, title: '4. Kirim & Tunggu Tindak Lanjut', desc: 'Setelah tombol "Kirim Laporan" ditekan, laporan langsung masuk ke dashboard petugas Satpol PP dan akan segera ditindaklanjuti.' },
];

const faqs = [
  { q: 'Apakah saya harus login untuk melapor?', a: 'Tidak. LaporSat dirancang agar masyarakat dapat melapor tanpa perlu membuat akun. Cukup buka link formulir.' },
  { q: 'Apakah identitas saya dirahasiakan?', a: 'Nama dan nomor telepon bersifat opsional. Jika tidak diisi, laporan akan tetap diproses dengan status anonim.' },
  { q: 'Apa saja yang bisa dilaporkan?', a: 'Pelanggaran Perda, Perkada, gangguan ketertiban umum, dan jenis pelanggaran lainnya yang berada dalam kewenangan Satpol PP.' },
  { q: 'Berapa lama laporan ditindaklanjuti?', a: 'Setiap laporan yang masuk akan segera diterima petugas Satpol PP dan ditindaklanjuti sesuai prosedur dan prioritas.' },
];

export function CaraLapor({ onNavigate }: CaraLaporProps) {
  return (
    <div className="container-page py-12 md:py-16">
      <div className="text-center">
        <span className="eyebrow bg-hijau-50 text-hijau">
          <ShieldCheck className="h-4 w-4" />
          Panduan
        </span>
        <h1 className="mt-4 text-3xl font-extrabold text-ink md:text-4xl">Cara Melapor di LaporSat</h1>
        <p className="mx-auto mt-3 max-w-xl text-ink/60">
          Empat langkah sederhana untuk melaporkan pelanggaran kepada Satpol PP
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {steps.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.title} className="card group p-7 transition hover:shadow-cardHover">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-merah text-white transition group-hover:scale-110">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-ink">{s.title}</h3>
              <p className="mt-2 text-ink/60 leading-relaxed">{s.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-16">
        <h2 className="text-center text-2xl font-extrabold text-ink">Pertanyaan Umum</h2>
        <div className="mx-auto mt-8 max-w-3xl space-y-4">
          {faqs.map((f) => (
            <div key={f.q} className="card p-6 transition hover:shadow-cardHover">
              <div className="flex items-start gap-3">
                <HelpCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-kuning-600" />
                <div>
                  <h3 className="font-semibold text-ink">{f.q}</h3>
                  <p className="mt-1.5 text-sm text-ink/60 leading-relaxed">{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 text-center">
        <button onClick={() => onNavigate('formulir')} className="btn-red px-8 py-3.5 text-base">
          Mulai Buat Laporan
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
