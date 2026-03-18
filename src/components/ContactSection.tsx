import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { type Lang, texts } from '@/lib/i18n';
import { toast } from 'sonner';

interface ContactSectionProps {
  lang: Lang;
}

const ContactSection = ({ lang }: ContactSectionProps) => {
  const t = texts[lang];
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success(lang === 'fr' ? 'Message envoyé avec succès !' : 'Message sent successfully!');
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <section id="contact" className="py-28 bg-cream">
      <div className="w-[min(90%,1400px)] mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-[72px]">
          <span className="inline-block font-mono text-xs tracking-[0.18em] uppercase text-accent px-4 py-1.5 border border-accent/30 rounded-full bg-accent/5 mb-4">
            {t.contact_eyebrow}
          </span>
          <h2 className="font-serif text-[clamp(2rem,4vw,3.2rem)] text-primary italic">
            {t.contact_title}
          </h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-accent to-gold mx-auto mt-6 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-14 items-start">
          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-primary rounded-3xl p-12 text-primary-foreground sticky top-28"
          >
            <h3 className="font-serif text-3xl italic text-primary-foreground mb-2">{t.contact_info_title}</h3>
            <p className="text-primary-foreground/60 text-sm mb-10">{t.contact_info_sub}</p>

            <div className="space-y-7">
              {[
                { icon: MapPin, label: lang === 'fr' ? 'Adresse' : 'Address', value: t.address },
                { icon: Mail, label: 'Email', value: 'contact@madagascartravel.mg' },
                { icon: Phone, label: lang === 'fr' ? 'Téléphone' : 'Phone', value: '+261 34 00 000 00' },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-lg bg-primary-foreground/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-4 h-4 text-gold" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-mono text-[0.75rem] tracking-[0.08em] uppercase text-primary-foreground/50 mb-0.5">{item.label}</p>
                    <p className="text-sm font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-3xl p-12 shadow-sm border border-primary/5"
          >
            <h3 className="font-serif text-2xl text-primary italic mb-1.5">
              {lang === 'fr' ? 'Envoyez-nous un message' : 'Send us a message'}
            </h3>
            <p className="text-muted-foreground text-sm mb-9">{t.contact_subtitle}</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold tracking-wide uppercase text-primary mb-2">{t.first_name} *</label>
                  <input
                    required
                    type="text"
                    className="w-full px-4 py-3.5 border-[1.5px] border-border rounded-xl bg-background font-sans text-sm text-foreground focus:outline-none focus:border-primary focus:bg-card focus:ring-4 focus:ring-primary/10 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold tracking-wide uppercase text-primary mb-2">{t.last_name} *</label>
                  <input
                    required
                    type="text"
                    className="w-full px-4 py-3.5 border-[1.5px] border-border rounded-xl bg-background font-sans text-sm text-foreground focus:outline-none focus:border-primary focus:bg-card focus:ring-4 focus:ring-primary/10 transition-all"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold tracking-wide uppercase text-primary mb-2">{t.email} *</label>
                  <input
                    required
                    type="email"
                    className="w-full px-4 py-3.5 border-[1.5px] border-border rounded-xl bg-background font-sans text-sm text-foreground focus:outline-none focus:border-primary focus:bg-card focus:ring-4 focus:ring-primary/10 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold tracking-wide uppercase text-primary mb-2">{t.phone}</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3.5 border-[1.5px] border-border rounded-xl bg-background font-sans text-sm text-foreground focus:outline-none focus:border-primary focus:bg-card focus:ring-4 focus:ring-primary/10 transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold tracking-wide uppercase text-primary mb-2">{t.message} *</label>
                <textarea
                  required
                  rows={5}
                  className="w-full px-4 py-3.5 border-[1.5px] border-border rounded-xl bg-background font-sans text-sm text-foreground focus:outline-none focus:border-primary focus:bg-card focus:ring-4 focus:ring-primary/10 transition-all resize-y"
                />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-accent text-accent-foreground font-medium text-sm hover:bg-accent/90 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 disabled:opacity-60"
              >
                <Send className="w-4 h-4" strokeWidth={1.5} />
                {sending ? '...' : t.send_message}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
