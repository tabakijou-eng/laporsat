import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Layout } from '@/components/Layout';
import { type Page } from '@/components/Header';
import { Beranda } from '@/pages/Beranda';
import { Formulir } from '@/pages/Formulir';
import { CaraLapor } from '@/pages/CaraLapor';
import { Tentang } from '@/pages/Tentang';
import { Login } from '@/pages/Login';
import { Dashboard } from '@/pages/Dashboard';

export default function App() {
  const [page, setPage] = useState<Page>('beranda');
  const [session, setSession] = useState<boolean | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(!!data.session);
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, sess) => {
      (async () => {
        setSession(!!sess);
      })();
    });

    return () => sub.subscription.unsubscribe();
  }, []);

  const navigate = (p: Page) => {
    if (p === 'dashboard' && !session) {
      setPage('login');
      return;
    }
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSession(false);
    setPage('beranda');
  };

  const handleLoginSuccess = () => {
    setSession(true);
    setPage('dashboard');
  };

  const formUrl = typeof window !== 'undefined' ? `${window.location.origin}/#/formulir` : '';

  const renderPage = () => {
    switch (page) {
      case 'beranda':
        return <Beranda onNavigate={navigate} formUrl={formUrl} />;
      case 'formulir':
        return <Formulir onNavigate={navigate} />;
      case 'cara-lapor':
        return <CaraLapor onNavigate={navigate} />;
      case 'tentang':
        return <Tentang onNavigate={navigate} />;
      case 'login':
        return <Login onNavigate={navigate} onLoginSuccess={handleLoginSuccess} />;
      case 'dashboard':
        if (!session) return <Login onNavigate={navigate} onLoginSuccess={handleLoginSuccess} />;
        return <Dashboard onLogout={handleLogout} onNavigate={navigate} />;
      default:
        return <Beranda onNavigate={navigate} formUrl={formUrl} />;
    }
  };

  // Dashboard and login use their own full-screen layout (no footer)
  if (page === 'dashboard' && session) {
    return <Layout page={page} onNavigate={navigate} hideFooter>{renderPage()}</Layout>;
  }

  return <Layout page={page} onNavigate={navigate}>{renderPage()}</Layout>;
}
