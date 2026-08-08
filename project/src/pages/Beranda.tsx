import { Zap, ScanLine, Target, ArrowRight, QrCode, ClipboardList, FileCheck2, MapPin, Waves, Anchor } from 'lucide-react';
import { type Page } from '@/components/Header';

interface BerandaProps {
  onNavigate: (page: Page) => void;
  formUrl: string;
}

const benefits = [
  {
    icon: Zap,
    title: 'Cepat',
    desc: 'Laporan langsung terkirim ke petugas Satpol PP tanpa antre, tanpa antri di kantor.',
  },
  {
    icon: ScanLine,
    title: 'Mudah',
    desc: 'Cukup buka link, isi formulir singkat, dan laporan pun terkirim.',
  },
  {
    icon: Target,
    title: 'Tepat',
    desc: 'Setiap laporan langsung ditindaklanjuti oleh petugas sesuai jenis pelanggaran dan lokasi.',
  },
];

const steps = [
  { icon: QrCode, title: 'Buka Formulir', desc: 'Akses formulir LaporSat melalui tombol "Buat Laporan".' },
  { icon: ClipboardList, title: 'Isi Formulir', desc: 'Lengkapi lokasi, jenis pelanggaran, dan uraian kejadian.' },
  { icon: FileCheck2, title: 'Kirim & Tunggu', desc: 'Laporan masuk ke petugas dan akan segera ditindaklanjuti.' },
];

function PacuJalurIllustration() {
  return (
    <div className="relative">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-kuning/20 blur-3xl" />
      </div>
      <svg viewBox="0 0 400 300" className="w-full max-w-md mx-auto animate-float" role="img" aria-label="Ilustrasi perahu jalur Pacu Jalur">
        {/* Sun */}
        <circle cx="320" cy="60" r="28" fill="#F5B041" opacity="0.9" />
        <circle cx="320" cy="60" r="40" fill="#F5B041" opacity="0.2" />

        {/* River waves */}
        <g opacity="0.5">
          <path d="M0 200 Q 50 190 100 200 T 200 200 T 300 200 T 400 200" stroke="#1B7340" strokeWidth="2" fill="none" />
          <path d="M0 220 Q 50 210 100 220 T 200 220 T 300 220 T 400 220" stroke="#1B7340" strokeWidth="2" fill="none" opacity="0.7" />
          <path d="M0 240 Q 50 230 100 240 T 200 240 T 300 240 T 400 240" stroke="#1B7340" strokeWidth="2" fill="none" opacity="0.5" />
          <path d="M0 260 Q 50 250 100 260 T 200 260 T 300 260 T 400 260" stroke="#1B7340" strokeWidth="2" fill="none" opacity="0.3" />
        </g>

        {/* Jalur boat hull */}
        <path d="M80 180 L 320 180 L 290 210 L 110 210 Z" fill="#C8102E" />
        <path d="M80 180 L 320 180 L 290 210 L 110 210 Z" fill="none" stroke="#840F22" strokeWidth="2" />

        {/* Boat trim */}
        <rect x="80" y="175" width="240" height="8" rx="2" fill="#F5B041" />
        <rect x="80" y="175" width="240" height="3" rx="1" fill="#1B7340" />

        {/* Paddlers */}
        {[100, 140, 180, 220, 260, 300].map((x, i) => (
          <g key={i}>
            <circle cx={x} cy="160" r="8" fill="#1A2B22" />
            <rect x={x - 4} y="168" width="8" height="12" rx="2" fill="#F5B041" />
            {/* Paddle */}
            <line x1={x} y1="164" x2={x + 18} y2="150" stroke="#8B4513" strokeWidth="2" />
            <ellipse cx={x + 22} cy="148" rx="6" ry="3" fill="#8B4513" transform={`rotate(30 ${x + 22} 148)`} />
          </g>
        ))}

        {/* Decorative flag at bow */}
        <line x1="320" y1="180" x2="320" y2="130" stroke="#1A2B22" strokeWidth="2" />
        <path d="M320 130 L 345 138 L 320 146 Z" fill="#1B7340" />

        {/* Sparkle accents */}
        <circle cx="60" cy="80" r="3" fill="#F5B041" opacity="0.6" />
        <circle cx="50" cy="110" r="2" fill="#C8102E" opacity="0.5" />
        <circle cx="350" cy="120" r="2.5" fill="#1B7340" opacity="0.5" />
      </svg>
    </div>
  );
}

export function Beranda({ onNavigate }: BerandaProps) {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-hijau-700 via-hijau-600 to-ink">
        <div className="absolute inset-0 river-pattern opacity-40" />
        <div className="absolute inset-x-0 bottom-0 h-24 wave-divider opacity-60" />

        <div className="container-page relative py-16 md:py-24">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div className="animate-slide-up">
              <span className="eyebrow bg-kuning/20 text-kuning-100 ring-1 ring-kuning/40">
                <span className="h-2 w-2 rounded-full bg-kuning" />
                LaporSat Kuansing — Satu Hati, Satu Layanan
              </span>
              <h1 className="mt-5 text-4xl font-extrabold leading-tight text-white md:text-5xl">
                Laporkan Pelanggaran
                <br />
                <span className="text-kuning">dalam Genggaman</span>
              </h1>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-white/80">
                LaporSat memudahkan warga Kabupaten Kuantan Singingi melaporkan
                pelanggaran Perda, Perkada, atau gangguan ketertiban umum. Cukup
                buka link, isi formulir, laporan langsung masuk ke petugas Satpol PP.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button onClick={() => onNavigate('formulir')} className="btn-red px-6 py-3 text-base shadow-lg">
                  Buat Laporan Sekarang
                  <ArrowRight className="h-5 w-5" />
                </button>
                <button onClick={() => onNavigate('cara-lapor')} className="btn-outline border-white/30 bg-white/10 text-white hover:bg-white/20 px-6 py-3 text-base">
                  Cara Lapor
                </button>
              </div>
            </div>

            <div className="flex justify-center md:justify-end">
              <PacuJalurIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="container-page py-16 md:py-20">
        <div className="text-center">
          <span className="eyebrow bg-merah-50 text-merah">
            <Anchor className="h-4 w-4" />
            Keunggulan
          </span>
          <h2 className="section-title mt-3">Kenapa LaporSat?</h2>
          <p className="mx-auto mt-3 max-w-xl text-ink/60">
            Tiga keunggulan yang membuat pengaduan masyarakat menjadi lebih baik
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {benefits.map((b) => {
            const Icon = b.icon;
            return (
              <div
                key={b.title}
                className="card group p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-cardHover"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-merah text-white transition group-hover:scale-110">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-ink">{b.title}</h3>
                <p className="mt-2 text-ink/60 leading-relaxed">{b.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Cara Lapor / Contoh Kasus */}
      <section className="bg-hijau-50/60 py-16 md:py-20">
        <div className="container-page">
          <div className="text-center">
            <span className="eyebrow bg-kuning-100 text-kuning-700">
              <Waves className="h-4 w-4" />
              Panduan
            </span>
            <h2 className="section-title mt-3">Cara Menggunakan LaporSat</h2>
            <p className="mx-auto mt-3 max-w-xl text-ink/60">
              Tiga langkah sederhana untuk melaporkan pelanggaran
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="card relative p-8">
                  <span className="absolute right-6 top-6 text-5xl font-extrabold text-hijau-50">
                    {i + 1}
                  </span>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-kuning text-ink">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-ink">{s.title}</h3>
                  <p className="mt-2 text-sm text-ink/60 leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Contoh kasus */}
          <div className="mt-12 card overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="bg-ink p-8 md:p-10">
                <span className="inline-block rounded-full bg-kuning/20 px-3 py-1 text-xs font-bold text-kuning">
                  Contoh Kasus
                </span>
                <h3 className="mt-4 text-2xl font-bold text-white">
                  Melaporkan Berjualan di Trotoar
                </h3>
                <p className="mt-3 text-white/80 leading-relaxed">
                  Bu Sari melihat pedagang berjualan di trotoar sehingga pejalan kaki
                  terpaksa turun ke jalan dan mengganggu lalu lintas. Ia membuka
                  LaporSat, memilih jenis pelanggaran "Gangguan Ketertiban", menuliskan
                  lokasi dan uraian, lalu mengirim. Dalam hitungan menit, laporan masuk
                  ke petugas Satpol PP dan langsung ditindaklanjuti.
                </p>
                <button
                  onClick={() => onNavigate('formulir')}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-kuning hover:text-kuning-300"
                >
                  Coba buat laporan seperti Bu Sari
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <div className="flex items-center justify-center bg-hijau-50 p-8 md:p-10">
                <div className="space-y-4">
                  {[
                    { icon: MapPin, label: 'Lokasi: Trotoar Jl. Jenderal Sudirman' },
                    { icon: ClipboardList, label: 'Jenis: Gangguan Ketertiban' },
                    { icon: FileCheck2, label: 'Status: Diterima petugas' },
                  ].map((row) => {
                    const Icon = row.icon;
                    return (
                      <div key={row.label} className="flex items-center gap-3 rounded-lg bg-white p-4 shadow-card">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-hijau text-white">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="text-sm font-medium text-ink">{row.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-page py-16 md:py-20">
        <div className="card overflow-hidden bg-gradient-to-r from-merah to-merah-500 p-10 text-center md:p-14">
          <h2 className="text-3xl font-extrabold text-white">Sudah melihat pelanggaran?</h2>
          <p className="mx-auto mt-3 max-w-lg text-white/90">
            Jangan tunggu. Laporkan sekarang dan bantu menjaga ketertiban Kabupaten Kuantan Singingi.
          </p>
          <button onClick={() => onNavigate('formulir')} className="btn-gold mx-auto mt-8 px-8 py-3.5 text-base shadow-lg">
            Kirim Laporan
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </section>
    </div>
  );
}
