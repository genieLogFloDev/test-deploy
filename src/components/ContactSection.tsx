import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, ArrowUpRight } from 'lucide-react';
import { type Lang, texts } from '@/lib/i18n';
import { toast } from 'sonner';
import PhoneInput from '@/components/PhoneInput';

interface ContactSectionProps {
  lang: Lang;
}

const ContactSection = ({ lang }: ContactSectionProps) => {
  const t = texts[lang];
  const [sending, setSending] = useState(false);
  const [phoneValue, setPhoneValue] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success(lang === 'fr' ? 'Message envoyé avec succès !' : 'Message sent successfully!');
      (e.target as HTMLFormElement).reset();
      setPhoneValue('');
    }, 1000);
  };

  const inputClass = "w-full px-5 py-4 border border-border rounded-xl bg-background font-sans text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary focus:bg-card focus:ring-[3px] focus:ring-primary/8 transition-all duration-300";

  return (
    <section id="contact" className="py-32 bg-cream relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-accent/[0.04] blur-3xl" />

      <div className="w-[min(90%,1400px)] mx-auto px-4 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.2em] uppercase text-accent mb-5">
            <span className="w-8 h-px bg-accent" />
            {t.contact_eyebrow}
            <span className="w-8 h-px bg-accent" />
          </span>
          <h2 className="font-serif text-[clamp(2.2rem,4.5vw,3.5rem)] text-primary italic">
            {t.contact_title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-10 items-start">
          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-primary rounded-2xl p-10 text-primary-foreground sticky top-28 overflow-hidden relative"
          >
            {/* Decorative circles */}
            <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-primary-foreground/[0.04]" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-primary-foreground/[0.03]" />

            <div className="relative">
              <h3 className="font-serif text-2xl italic text-primary-foreground mb-2">{t.contact_info_title}</h3>
              <p className="text-primary-foreground/50 text-sm mb-10 leading-relaxed">{t.contact_info_sub}</p>

              <div className="space-y-6">
                {[
                  { icon: MapPin, label: lang === 'fr' ? 'Adresse' : 'Address', value: t.address },
                  { icon: Mail, label: 'Email', value: 'contact@madagascartravel.mg' },
                  { icon: Phone, label: lang === 'fr' ? 'Téléphone' : 'Phone', value: '+261 34 00 000 00' },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4 group/item">
                    <div className="w-10 h-10 rounded-lg bg-primary-foreground/[0.08] flex items-center justify-center shrink-0 group-hover/item:bg-primary-foreground/15 transition-colors">
                      <item.icon className="w-4 h-4 text-gold" strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="font-mono text-[0.65rem] tracking-[0.1em] uppercase text-primary-foreground/40 mb-0.5">{item.label}</p>
                      <p className="text-sm font-medium">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social */}
              <div className="flex gap-3 mt-10 pt-8 border-t border-primary-foreground/10">
                {['Facebook', 'Instagram', 'WhatsApp'].map((s) => (
                  <a
                    key={s}
                    href="#"
                    className="px-4 py-2 rounded-lg bg-primary-foreground/[0.06] hover:bg-accent text-primary-foreground/60 hover:text-primary-foreground text-xs font-medium tracking-wide transition-all duration-300 flex items-center gap-1"
                  >
                    {s}
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card rounded-2xl p-10 shadow-sm border border-primary/[0.06]"
          >
            <h3 className="font-serif text-2xl text-primary italic mb-1.5">
              {lang === 'fr' ? 'Envoyez-nous un message' : 'Send us a message'}
            </h3>
            <p className="text-muted-foreground text-sm mb-10">{t.contact_subtitle}</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[0.7rem] font-semibold tracking-[0.1em] uppercase text-primary mb-2.5">{t.first_name} *</label>
                  <input required type="text" className={inputClass} />
                </div>
                <div>
                  <label className="block text-[0.7rem] font-semibold tracking-[0.1em] uppercase text-primary mb-2.5">{t.last_name} *</label>
                  <input required type="text" className={inputClass} />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[0.7rem] font-semibold tracking-[0.1em] uppercase text-primary mb-2.5">{t.email} *</label>
                  <input required type="email" className={inputClass} />
                </div>
                <div>
                  <label className="block text-[0.7rem] font-semibold tracking-[0.1em] uppercase text-primary mb-2.5">{t.phone}</label>
                  <PhoneInput
                    value={phoneValue}
                    onChange={setPhoneValue}
                    placeholder={t.phone_placeholder || 'Numéro de téléphone'}
                  />
                </div>
              </div>
              <div>
                <label className="block text-[0.7rem] font-semibold tracking-[0.1em] uppercase text-primary mb-2.5">{t.message} *</label>
                <textarea required rows={5} className={`${inputClass} resize-y`} />
              </div>
              <button
                type="submit"
                disabled={sending}
                className="magnetic-btn inline-flex items-center justify-center gap-2.5 px-9 py-4 rounded-xl bg-accent text-accent-foreground font-medium text-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-60"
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
