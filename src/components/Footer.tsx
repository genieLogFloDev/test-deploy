import { MapPin, Mail, Phone, ArrowUpRight } from 'lucide-react';
import { type Lang, texts } from '@/lib/i18n';

interface FooterProps {
  lang: Lang;
}

const Footer = ({ lang }: FooterProps) => {
  const t = texts[lang];

  return (
    <footer className="bg-dark text-primary-foreground/70 relative overflow-hidden">
      {/* Top accent */}
      <div className="h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      <div className="pt-20 pb-8">
        <div className="w-[min(90%,1400px)] mx-auto px-4">
          {/* Main grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] gap-12 mb-16">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <img 
                  src="/src/assets/Madagasacar_Travel_Agency.png" 
                  alt="Madagascar Travel Agency" 
                  className="h-28 w-auto object-contain"
                />
              </div>
              <p className="text-sm leading-relaxed mb-6 max-w-[280px]">{t.footer_desc}</p>
              <div className="flex gap-2">
                {['Fb', 'Ig', 'Wa'].map((s) => (
                  <a
                    key={s}
                    href="#"
                    className="w-9 h-9 rounded-lg bg-primary-foreground/[0.06] hover:bg-accent flex items-center justify-center text-primary-foreground/50 hover:text-primary-foreground text-xs font-mono font-medium transition-all duration-300 hover:-translate-y-1"
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-serif text-base text-primary-foreground italic mb-5">{t.quick_links}</h4>
              <ul className="space-y-3">
                {[
                  { label: t.home, href: '#' },
                  { label: t.our_services, href: '#services' },
                  { label: t.recommended_circuits, href: '#circuits' },
                  { label: t.contact_us, href: '#contact' },
                ].map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="text-sm text-primary-foreground/50 hover:text-gold hover:pl-1 transition-all duration-200 flex items-center gap-1 group/link">
                      {item.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Destinations */}
            <div>
              <h4 className="font-serif text-base text-primary-foreground italic mb-5">{t.destinations}</h4>
              <ul className="space-y-3">
                {['Andasibe', 'Nosy Be', 'Isalo', 'Tsingy', 'Morondava', 'Antananarivo'].map((d) => (
                  <li key={d}>
                    <span className="text-sm text-primary-foreground/50">{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-serif text-base text-primary-foreground italic mb-5">Contact</h4>
              <div className="space-y-4">
                {[
                  { icon: MapPin, text: t.address },
                  { icon: Mail, text: 'contact@madagascartravel.mg' },
                  { icon: Phone, text: '+261 34 00 000 00' },
                ].map((item) => (
                  <div key={item.text} className="flex items-start gap-3 text-sm">
                    <item.icon className="w-4 h-4 text-gold mt-0.5 shrink-0" strokeWidth={1.5} />
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="pt-8 border-t border-primary-foreground/[0.06] flex items-center justify-between flex-wrap gap-4">
            <p className="text-xs text-primary-foreground/30 font-mono tracking-wide">
              © {new Date().getFullYear()} Madagascar Travel Agency — {lang === 'fr' ? 'Tous droits réservés' : 'All rights reserved'}
            </p>
            <div className="flex gap-6">
              {[
                lang === 'fr' ? 'Politique de confidentialité' : 'Privacy Policy',
                lang === 'fr' ? 'Mentions légales' : 'Legal Notice',
              ].map((link) => (
                <a key={link} href="#" className="text-xs text-primary-foreground/30 hover:text-primary-foreground/50 transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
