import { useState } from 'react';
import { Menu, X, Waves } from 'lucide-react';
import { Logo } from './Logo';

type Page = 'beranda' | 'formulir' | 'cara-lapor' | 'tentang' | 'login' | 'dashboard';

interface HeaderProps {
  page: Page;
  onNavigate: (page: Page) => void;
}

const navItems: { label: string; page: Page }[] = [
  { label: 'Beranda', page: 'beranda' },
  { label: 'Cara Lapor', page: 'cara-lapor' },
  { label: 'Tentang', page: 'tentang' },
  { label: 'Login Admin', page: 'login' },
];

export function Header({ page, onNavigate }: HeaderProps) {
  const [open, setOpen] = useState(false);

  const go = (p: Page) => {
    onNavigate(p);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-merah-100 bg-white/95 backdrop-blur-md">
      <div className="pacu-stripe h-1 w-full" />
      <div className="container-page flex h-16 items-center justify-between">
        <button
          onClick={() => go('beranda')}
          className="flex items-center gap-3 transition hover:opacity-90"
        >
          <Logo className="h-10 w-10" />
          <div className="text-left leading-tight">
            <span className="block text-lg font-extrabold tracking-tight text-ink">
              Lapor<span className="text-merah">Sat</span>
            </span>
            <span className="flex items-center gap-1 text-[11px] font-medium text-ink/60">
              <Waves className="h-3 w-3 text-hijau" />
              Satpol PP Kab. Kuantan Singingi
            </span>
          </div>
        </button>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const active = page === item.page;
            return (
              <button
                key={item.page}
                onClick={() => go(item.page)}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                  active
                    ? 'bg-ink text-white shadow-sm'
                    : 'text-ink/70 hover:bg-merah-50 hover:text-merah'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            onClick={() => go('formulir')}
            className="btn-red ml-2 px-4 py-2 text-sm"
          >
            Buat Laporan
          </button>
        </nav>

        <button
          className="rounded-lg p-2 text-ink hover:bg-merah-50 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Buka menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-merah-100 bg-white px-4 py-3 md:hidden">
          {navItems.map((item) => {
            const active = page === item.page;
            return (
              <button
                key={item.page}
                onClick={() => go(item.page)}
                className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition ${
                  active ? 'bg-ink text-white' : 'text-ink/70 hover:bg-merah-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            onClick={() => go('formulir')}
            className="btn-red mt-2 w-full px-4 py-2.5 text-sm"
          >
            Buat Laporan
          </button>
        </nav>
      )}
    </header>
  );
}

export type { Page };
