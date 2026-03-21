import { useState, useEffect } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { type Lang } from '@/lib/i18n';

interface HeaderProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
}

const Header = ({ lang, onLangChange }: HeaderProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = lang === 'fr'
    ? [{ label: 'Accueil', href: '/' }, { label: 'Services', href: '#services' }, { label: 'Circuits', href: '#circuits' }, { label: 'Galerie', href: '/gallery' }, { label: 'Blog', href: '/blog' }, { label: 'Carte', href: '/map' }, { label: 'Recherche', href: '/search' }, { label: 'Compte', href: '/account' }, { label: 'Contact', href: '#contact' }]
    : [{ label: 'Home', href: '/' }, { label: 'Services', href: '#services' }, { label: 'Circuits', href: '#circuits' }, { label: 'Gallery', href: '/gallery' }, { label: 'Blog', href: '/blog' }, { label: 'Map', href: '/map' }, { label: 'Search', href: '/search' }, { label: 'Account', href: '/account' }, { label: 'Contact', href: '#contact' }];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'py-2 bg-background/80 backdrop-blur-2xl shadow-sm border-b border-border/50'
          : 'py-3'
      }`}
    >
      <div className="w-[min(90%,1400px)] mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 shrink-0 group">
          <img 
            src={scrolled ? "/src/assets/Madagasacar_Travel_Agency2.png" : "/src/assets/Madagasacar_Travel_Agency.png"} 
            alt="Madagascar Travel Agency" 
            className="h-16 w-auto object-contain"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            item.href.startsWith('/') ? (
              <Link
                key={item.href}
                to={item.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-primary/5 ${
                  scrolled
                    ? 'text-foreground/70 hover:text-primary'
                    : 'text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10'
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-primary/5 ${
                  scrolled
                    ? 'text-foreground/70 hover:text-primary'
                    : 'text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10'
                }`}
              >
                {item.label}
              </a>
            )
          ))}
        </nav>

        {/* Right */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Language Switcher */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-300 border ${
                scrolled
                  ? 'border-border text-foreground hover:border-primary'
                  : 'border-primary-foreground/25 text-primary-foreground hover:border-primary-foreground/60 hover:bg-primary-foreground/5'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              {lang === 'fr' ? 'FR' : 'EN'}
            </button>
            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full mt-2 right-0 bg-card rounded-xl shadow-lg border border-border overflow-hidden min-w-[150px] z-50"
                >
                  <button
                    onClick={() => { 
                      onLangChange('fr'); 
                      setLangOpen(false);
                      // Update URL without page reload
                      const newUrl = window.location.pathname + (window.location.search ? window.location.search.replace(/lang=[^&]*/, 'lang=fr') : '?lang=fr');
                      window.history.pushState({}, '', newUrl);
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-3 text-sm font-medium hover:bg-cream transition-colors"
                  >
                    🇫🇷 Français
                  </button>
                  <button
                    onClick={() => { 
                      onLangChange('en'); 
                      setLangOpen(false);
                      // Update URL without page reload
                      const newUrl = window.location.pathname + (window.location.search ? window.location.search.replace(/lang=[^&]*/, 'lang=en') : '?lang=en');
                      window.history.pushState({}, '', newUrl);
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-3 text-sm font-medium hover:bg-cream transition-colors"
                  >
                    🇬🇧 English
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              scrolled ? 'hover:bg-muted' : 'hover:bg-primary-foreground/10 text-primary-foreground'
            }`}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-card/95 backdrop-blur-2xl border-t border-border overflow-hidden"
          >
            <div className="py-4 px-6">
              {navItems.map((item) => (
                item.href.startsWith('/') ? (
                  <Link
                    key={item.href}
                    to={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-3 text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-3 text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                  >
                    {item.label}
                  </a>
                )
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
