import { type ReactNode } from 'react';
import { Header, type Page } from './Header';
import { Footer } from './Footer';

interface LayoutProps {
  page: Page;
  onNavigate: (page: Page) => void;
  children: ReactNode;
  hideFooter?: boolean;
}

export function Layout({ page, onNavigate, children, hideFooter }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header page={page} onNavigate={onNavigate} />
      <main className="flex-1">{children}</main>
      {!hideFooter && <Footer onNavigate={onNavigate} />}
    </div>
  );
}
