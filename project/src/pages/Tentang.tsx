import { ShieldCheck, Target, Users, MapPin, ArrowRight, Waves, Anchor } from 'lucide-react';
import { type Page } from '@/components/Header';

interface TentangProps {
  onNavigate: (page: Page) => void;
}

const values = [
  { icon: ShieldCheck, title: 'Amanah', desc: 'Setiap laporan ditangani dengan profesional dan kerahasiaan terjaga.' },
  { icon: Target, title: 'Tepat Sasaran', desc: 'Penindakan dilakukan sesuai jenis pelanggaran dan kewenangan Satpol PP.' },
  { icon: Users, title: 'Partisipasi Masyarakat', desc: 'Membuka ruang bagi warga untuk ikut menjaga ketertiban daerah.' },
];

export function Tentang({ onNavigate }: TentangProps) {
  return (
    <div className="container-page py-12 md:py-16">
      <div className="text-center">
        <span className="eyebrow bg-kuning-100 text-kuning-700">
          <Anchor className="h-4 w-4" />
          Tentang Kami
        </span>
        <h1 className="mt-4 text-3xl font-extrabold text-ink md:text-4xl">Tentang LaporSat</h1>
        <p className="mx-auto mt-3 max-w-xl text-ink/60">
          Sistem pengaduan masyarakat digital Satpol PP Kabupaten Kuantan Singingi
        </p>
      </div>

      <div className="mt-12 card p-8 md:p-10">
        <div className="grid gap-8 md:grid-cols-5 md:items-center">
          <div className="md:col-span-3">
            <h2 className="text-2xl font-bold text-ink">Apa itu LaporSat?</h2>
            <p className="mt-4 leading-relaxed text-ink/60">
              LaporSat adalah sistem pengaduan masyarakat berbasis digital yang
              memudahkan warga Kabupaten Kuantan Singingi melaporkan pelanggaran
              Perda, Perkada, atau gangguan ketertiban umum. Masyarakat cukup
              buka link, isi formulir, dan laporan langsung masuk ke petugas
              Satpol PP untuk ditindaklanjuti.
            </p>
            <p className="mt-3 leading-relaxed text-ink/60">
              LaporSat hadir untuk mempercepat respons Satpol PP terhadap
              pelanggaran, meningkatkan partisipasi masyarakat dalam menjaga
              ketertiban, serta mewujudkan pelayanan publik yang transparan
              dan akuntabel.
            </p>
          </div>
          <div className="md:col-span-2">
            <div className="rounded-lg bg-ink p-6 text-center text-white">
              <ShieldCheck className="mx-auto h-12 w-12 text-kuning" />
              <p className="mt-3 text-sm font-semibold text-white/90">
                Satpol PP Kabupaten Kuantan Singingi
              </p>
              <p className="mt-1 flex items-center justify-center gap-1 text-xs text-white/60">
                <Waves className="h-3 w-3 text-hijau-300" />
                Menjaga Ketertiban, Melayani Masyarakat
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {values.map((v) => {
          const Icon = v.icon;
          return (
            <div key={v.title} className="card group p-7 transition hover:shadow-cardHover">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-kuning text-ink transition group-hover:scale-110">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-ink">{v.title}</h3>
              <p className="mt-2 text-ink/60 leading-relaxed">{v.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-12 card overflow-hidden">
        <div className="bg-ink p-8 md:p-10">
          <h2 className="text-2xl font-bold text-white">Kontak Kantor</h2>
          <div className="mt-5 space-y-3 text-white/80">
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-kuning" />
              Jalan Komplek Perkantoran Pemkab/Kawasan Sungai Jering, Kuantan Tengah, Kabupaten Kuantan Singingi, Riau 29513
            </p>
            <p className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 flex-shrink-0 text-kuning" />
              Satpol PP Kabupaten Kuantan Singingi
            </p>
          </div>
          <button onClick={() => onNavigate('formulir')} className="btn-gold mt-8 px-6 py-3">
            Buat Laporan
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
