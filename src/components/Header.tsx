import { useState, useEffect } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { type Lang } from '@/lib/i18n';

interface HeaderProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
}

const Header = ({ lang, onLangChange }: HeaderProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = lang === 'fr'
    ? [{ label: 'Accueil', href: '#' }, { label: 'Services', href: '#services' }, { label: 'Circuits', href: '#circuits' }, { label: 'Contact', href: '#contact' }]
    : [{ label: 'Home', href: '#' }, { label: 'Services', href: '#services' }, { label: 'Circuits', href: '#circuits' }, { label: 'Contact', href: '#contact' }];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-background/95 backdrop-blur-xl shadow-md'
          : 'py-5'
      }`}
    >
      <div className="w-[min(90%,1400px)] mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 shrink-0">
          <div className="flex flex-col leading-tight">
            <strong className="font-serif text-xl font-bold text-primary">Mada Tours</strong>
            <span className="font-mono text-[0.65rem] tracking-[0.15em] uppercase text-accent">Madagascar</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3.5 py-2 rounded-md text-sm font-medium text-foreground/80 hover:text-primary hover:bg-primary/5 transition-all duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Language Switcher */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-md border border-border text-sm font-medium hover:border-primary transition-colors"
            >
              <Globe className="w-4 h-4" />
              {lang === 'fr' ? 'FR' : 'EN'}
            </button>
            {langOpen && (
              <div className="absolute top-full mt-2 right-0 bg-card rounded-xl shadow-lg border border-border overflow-hidden min-w-[140px] z-50">
                <button
                  onClick={() => { onLangChange('fr'); setLangOpen(false); }}
                  className="w-full flex items-center gap-2.5 px-4 py-3 text-sm font-medium hover:bg-cream transition-colors"
                >
                  🇫🇷 Français
                </button>
                <button
                  onClick={() => { onLangChange('en'); setLangOpen(false); }}
                  className="w-full flex items-center gap-2.5 px-4 py-3 text-sm font-medium hover:bg-cream transition-colors"
                >
                  🇬🇧 English
                </button>
              </div>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-md hover:bg-muted transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <div className="md:hidden bg-card border-t border-border mt-2 py-4 px-6 shadow-lg">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
