import { useState, type FormEvent } from 'react';
import { Lock, Mail, ArrowLeft, ShieldCheck, Waves } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { type Page } from '@/components/Header';
import { Spinner } from '@/components/Spinner';
import { Alert } from '@/components/Alert';
import { Logo } from '@/components/Logo';

interface LoginProps {
  onNavigate: (page: Page) => void;
  onLoginSuccess: () => void;
}

export function Login({ onNavigate, onLoginSuccess }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Email dan password wajib diisi');
      return;
    }
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      onLoginSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login gagal. Periksa email dan password Anda.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-canvas px-4 py-12">
      <div className="w-full max-w-md">
        <button
          onClick={() => onNavigate('beranda')}
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink/60 hover:text-merah"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Beranda
        </button>

        <div className="card overflow-hidden animate-scale-in">
          <div className="relative bg-ink p-8 text-center">
            <div className="absolute inset-x-0 top-0 pacu-stripe h-1" />
            <div className="mx-auto flex justify-center">
              <Logo className="h-14 w-14" />
            </div>
            <h1 className="mt-4 text-2xl font-extrabold text-white">Login Admin</h1>
            <p className="mt-2 flex items-center justify-center gap-1.5 text-sm text-white/70">
              <ShieldCheck className="h-4 w-4 text-kuning" />
              Khusus petugas Satpol PP
            </p>
            <p className="mt-1 flex items-center justify-center gap-1 text-xs text-white/50">
              <Waves className="h-3 w-3 text-hijau-300" />
              Kabupaten Kuantan Singingi
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 p-8">
            {error && <Alert variant="error" message={error} onClose={() => setError('')} />}

            <div>
              <label className="label" htmlFor="email">Email</label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/30" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="petugas@kuantansingingikab.go.id"
                  className="input pl-10"
                  autoComplete="email"
                />
              </div>
            </div>

            <div>
              <label className="label" htmlFor="password">Password</label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/30" />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input pl-10"
                  autoComplete="current-password"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-red w-full py-3.5 text-base"
            >
              {loading ? (
                <>
                  <Spinner className="h-5 w-5" />
                  Memproses...
                </>
              ) : (
                'Login'
              )}
            </button>

            <p className="text-center text-xs text-ink/40">
              Halaman ini khusus untuk petugas Satpol PP yang telah terdaftar.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
