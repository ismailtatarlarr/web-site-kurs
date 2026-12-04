import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {SITE_CONFIG} from '../data/siteConfig';

interface NavbarProps {
  onSelectCta: () => void;
}

const NAV_LINKS = [
  {label: 'Eğitim Modeli', href: '#egitim-modeli'},
  {label: 'Programlar', href: '#programlar'},
  {label: 'Başarılar', href: '#basarilar'},
  {label: 'Şubeler', href: '#subeler'},
];

export function Navbar({onSelectCta}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAFBFD]/95 backdrop-blur-sm border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#"
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 rounded-sm"
        >
          {SITE_CONFIG.brandName}
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Ana gezinme"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-slate-900 underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onSelectCta}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-slate-950 bg-accent hover:bg-accent-dark rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
          >
            Ön Kayıt &amp; Bilgi Al
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
      <div className="h-[3px] bg-gradient-to-r from-slate-950 via-accent to-hot" />

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-6 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-sm font-medium text-slate-700 hover:text-hot"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onSelectCta();
            }}
            className="w-full mt-2 px-4 py-2.5 text-sm font-semibold text-slate-950 bg-accent hover:bg-accent-dark rounded-full transition-colors cursor-pointer"
          >
            Ön Kayıt &amp; Bilgi Al
          </button>
        </div>
      )}
    </header>
  );
}
