import { MapPin, Phone, Mail, Facebook, Instagram, Youtube, Waves } from 'lucide-react';
import { Logo } from './Logo';

interface FooterProps {
  onNavigate: (page: 'beranda' | 'formulir' | 'cara-lapor' | 'tentang' | 'login' | 'dashboard') => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative mt-20 bg-ink text-white">
      <div className="pacu-stripe h-1.5 w-full" />
      <div className="container-page py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <Logo className="h-10 w-10" />
              <div className="leading-tight">
                <span className="block text-lg font-extrabold text-white">
                  Lapor<span className="text-kuning">Sat</span>
                </span>
                <span className="flex items-center gap-1 text-xs text-white/70">
                  <Waves className="h-3 w-3 text-hijau-300" />
                  Satpol PP Kab. Kuantan Singingi
                </span>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              Sistem pengaduan masyarakat digital untuk menjaga ketertiban umum
              dan pelaksanaan Perda di Kabupaten Kuantan Singingi.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-kuning">
              Alamat Kantor
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-kuning" />
                <span>
                  Jalan Komplek Perkantoran Pemkab/Kawasan Sungai Jering,
                  <br />
                  Kuantan Tengah, Kabupaten Kuantan Singingi, Riau 29513
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 flex-shrink-0 text-kuning" />
                <span>(0761) 234567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 flex-shrink-0 text-kuning" />
                <span>satpolpppkpkabks@gmail.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-kuning">
              Tautan & Media Sosial
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <button onClick={() => onNavigate('formulir')} className="text-white/80 hover:text-kuning">
                  Buat Laporan
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('cara-lapor')} className="text-white/80 hover:text-kuning">
                  Cara Lapor
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('tentang')} className="text-white/80 hover:text-kuning">
                  Tentang LaporSat
                </button>
              </li>
            </ul>
            <div className="mt-5 flex items-center gap-3">
              <a href="#" aria-label="Facebook" className="rounded-lg bg-white/10 p-2 text-white/80 transition hover:bg-kuning hover:text-ink">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" aria-label="Instagram" className="rounded-lg bg-white/10 p-2 text-white/80 transition hover:bg-kuning hover:text-ink">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" aria-label="YouTube" className="rounded-lg bg-white/10 p-2 text-white/80 transition hover:bg-kuning hover:text-ink">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/60">
          &copy; {new Date().getFullYear()} Satpol PP Kabupaten Kuantan Singingi. Semua hak dilindungi.
        </div>
      </div>
    </footer>
  );
}
