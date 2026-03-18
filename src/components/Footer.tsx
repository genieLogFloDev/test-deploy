import { MapPin, Mail, Phone } from 'lucide-react';
import { type Lang, texts } from '@/lib/i18n';

interface FooterProps {
  lang: Lang;
}

const Footer = ({ lang }: FooterProps) => {
  const t = texts[lang];

  return (
    <footer className="bg-dark text-primary-foreground/70 pt-20 pb-8">
      <div className="w-[min(90%,1400px)] mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <strong className="font-serif text-xl text-primary-foreground">Mada Tours</strong>
            </div>
            <p className="text-sm leading-relaxed">{t.footer_desc}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg text-primary-foreground italic mb-5">{t.quick_links}</h4>
            <ul className="space-y-2.5">
              {[
                { label: t.home, href: '#' },
                { label: t.our_services, href: '#services' },
                { label: t.recommended_circuits, href: '#circuits' },
                { label: t.contact_us, href: '#contact' },
              ].map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-sm text-primary-foreground/60 hover:text-gold hover:pl-1 transition-all">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="font-serif text-lg text-primary-foreground italic mb-5">{t.destinations}</h4>
            <ul className="space-y-2.5">
              {['Andasibe', 'Nosy Be', 'Isalo', 'Tsingy', 'Morondava', 'Antananarivo'].map((d) => (
                <li key={d}>
                  <span className="text-sm text-primary-foreground/60">{d}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg text-primary-foreground italic mb-5">Contact</h4>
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
        <div className="pt-8 border-t border-primary-foreground/10 flex items-center justify-between flex-wrap gap-4">
          <p className="text-xs text-primary-foreground/40">
            © {new Date().getFullYear()} Mada Tours. {lang === 'fr' ? 'Tous droits réservés.' : 'All rights reserved.'}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
