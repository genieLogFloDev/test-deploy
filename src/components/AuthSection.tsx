import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Eye, EyeOff, LogIn, UserPlus, Shield, Gift } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { type Lang, texts } from '@/lib/i18n';

const loginSchema = z.object({
  email: z.string().email('Adresse email invalide'),
  password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères'),
});

const registerSchema = z.object({
  firstName: z.string().min(2, 'Le prénom doit contenir au moins 2 caractères'),
  lastName: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  email: z.string().email('Adresse email invalide'),
  password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères'),
  confirmPassword: z.string().min(6, 'Veuillez confirmer votre mot de passe'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Les mots de passe ne correspondent pas",
  path: ["confirmPassword"],
});

type LoginFormData = z.infer<typeof loginSchema>;
type RegisterFormData = z.infer<typeof registerSchema>;

interface AuthSectionProps {
  lang: Lang;
}

const AuthSection = ({ lang }: AuthSectionProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const t = texts[lang];

  const loginForm = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const registerForm = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { firstName: '', lastName: '', email: '', password: '', confirmPassword: '' },
  });

  const onLogin = async (data: LoginFormData) => {
    setIsLoading(true);
    console.log('Login data:', data);
    setTimeout(() => { setIsLoading(false); alert('Connexion réussie !'); }, 2000);
  };

  const onRegister = async (data: RegisterFormData) => {
    setIsLoading(true);
    console.log('Register data:', data);
    setTimeout(() => { setIsLoading(false); alert('Inscription réussie !'); }, 2000);
  };

  const benefits = [
    { icon: User, title: 'Profil Personnalisé', desc: 'Accédez à votre historique de réservations et préférences de voyage' },
    { icon: Shield, title: 'Sécurisé', desc: 'Vos données sont protégées avec un chiffrement de bout en bout' },
    { icon: Gift, title: 'Offres Exclusives', desc: 'Recevez des promotions spéciales et des recommandations personnalisées' },
  ];

  return (
    <section className="min-h-screen py-32 relative overflow-hidden bg-cream">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-primary/[0.03] blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-accent/[0.04] blur-3xl" />

      <div className="w-[min(90%,1100px)] mx-auto px-4 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.2em] uppercase text-accent mb-5">
            <span className="w-8 h-px bg-accent" />
            Espace Membre
            <span className="w-8 h-px bg-accent" />
          </span>
          <h2 className="font-serif text-[clamp(2.2rem,4.5vw,3.5rem)] text-primary italic mb-4">
            Mon Compte
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto leading-relaxed">
            Connectez-vous ou créez votre compte pour accéder à vos réservations et bénéficier d'offres exclusives
          </p>
        </motion.div>

        {/* Auth Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[560px] mx-auto"
        >
          <div className="bg-card rounded-2xl border border-primary/[0.06] shadow-lg p-8 md:p-10">
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8 bg-secondary/60 rounded-xl p-1">
                <TabsTrigger value="login" className="flex items-center gap-2 rounded-lg data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-sm font-medium text-sm">
                  <LogIn className="w-4 h-4" />
                  Connexion
                </TabsTrigger>
                <TabsTrigger value="register" className="flex items-center gap-2 rounded-lg data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-sm font-medium text-sm">
                  <UserPlus className="w-4 h-4" />
                  Inscription
                </TabsTrigger>
              </TabsList>

              <TabsContent value="login">
                <Form {...loginForm}>
                  <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-5">
                    <FormField control={loginForm.control} name="email" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2 text-xs font-mono tracking-[0.08em] uppercase text-muted-foreground">
                          <Mail className="w-3.5 h-3.5" /> {t.email}
                        </FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="votre@email.com" className="h-12 rounded-xl border-border bg-background/50 focus:border-primary/30 focus:ring-primary/10" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <FormField control={loginForm.control} name="password" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2 text-xs font-mono tracking-[0.08em] uppercase text-muted-foreground">
                          <Lock className="w-3.5 h-3.5" /> Mot de passe
                        </FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input type={showPassword ? "text" : "password"} placeholder="••••••••" className="h-12 rounded-xl border-border bg-background/50 focus:border-primary/30 pr-12" {...field} />
                            <Button type="button" variant="ghost" size="sm" className="absolute right-0 top-0 h-full px-3 text-muted-foreground hover:text-primary hover:bg-transparent" onClick={() => setShowPassword(!showPassword)}>
                              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </Button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <div className="flex items-center justify-end">
                      <a href="#" className="text-xs text-accent hover:text-accent/80 transition-colors font-medium">
                        Mot de passe oublié ?
                      </a>
                    </div>

                    <Button type="submit" className="magnetic-btn w-full h-12 rounded-xl bg-primary text-primary-foreground hover:bg-forest-mid font-medium text-sm transition-all duration-300" disabled={isLoading}>
                      {isLoading ? 'Connexion...' : 'Se connecter'}
                    </Button>
                  </form>
                </Form>
              </TabsContent>

              <TabsContent value="register">
                <Form {...registerForm}>
                  <form onSubmit={registerForm.handleSubmit(onRegister)} className="space-y-5">
                    <div className="grid grid-cols-2 gap-4">
                      <FormField control={registerForm.control} name="firstName" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-mono tracking-[0.08em] uppercase text-muted-foreground">{t.first_name}</FormLabel>
                          <FormControl>
                            <Input placeholder="Jean" className="h-12 rounded-xl border-border bg-background/50" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={registerForm.control} name="lastName" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs font-mono tracking-[0.08em] uppercase text-muted-foreground">{t.last_name}</FormLabel>
                          <FormControl>
                            <Input placeholder="Dupont" className="h-12 rounded-xl border-border bg-background/50" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>

                    <FormField control={registerForm.control} name="email" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2 text-xs font-mono tracking-[0.08em] uppercase text-muted-foreground">
                          <Mail className="w-3.5 h-3.5" /> {t.email}
                        </FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="votre@email.com" className="h-12 rounded-xl border-border bg-background/50" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <FormField control={registerForm.control} name="password" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2 text-xs font-mono tracking-[0.08em] uppercase text-muted-foreground">
                          <Lock className="w-3.5 h-3.5" /> Mot de passe
                        </FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input type={showPassword ? "text" : "password"} placeholder="••••••••" className="h-12 rounded-xl border-border bg-background/50 pr-12" {...field} />
                            <Button type="button" variant="ghost" size="sm" className="absolute right-0 top-0 h-full px-3 text-muted-foreground hover:text-primary hover:bg-transparent" onClick={() => setShowPassword(!showPassword)}>
                              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </Button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <FormField control={registerForm.control} name="confirmPassword" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2 text-xs font-mono tracking-[0.08em] uppercase text-muted-foreground">
                          <Lock className="w-3.5 h-3.5" /> Confirmer
                        </FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input type={showConfirmPassword ? "text" : "password"} placeholder="••••••••" className="h-12 rounded-xl border-border bg-background/50 pr-12" {...field} />
                            <Button type="button" variant="ghost" size="sm" className="absolute right-0 top-0 h-full px-3 text-muted-foreground hover:text-primary hover:bg-transparent" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                              {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </Button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <p className="text-xs text-muted-foreground leading-relaxed">
                      En vous inscrivant, vous acceptez nos{' '}
                      <a href="#" className="text-accent hover:underline">conditions d'utilisation</a>{' '}
                      et notre{' '}
                      <a href="#" className="text-accent hover:underline">politique de confidentialité</a>
                    </p>

                    <Button type="submit" className="magnetic-btn w-full h-12 rounded-xl bg-primary text-primary-foreground hover:bg-forest-mid font-medium text-sm transition-all duration-300" disabled={isLoading}>
                      {isLoading ? 'Inscription...' : "S'inscrire"}
                    </Button>
                  </form>
                </Form>
              </TabsContent>
            </Tabs>
          </div>
        </motion.div>

        {/* Benefits */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-card rounded-2xl p-7 border border-primary/[0.06] hover:border-primary/15 shadow-sm hover:shadow-md transition-all duration-500 text-center"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-accent/5 flex items-center justify-center mx-auto mb-5 group-hover:from-primary group-hover:to-forest-mid group-hover:scale-110 transition-all duration-500">
                <b.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-lg text-primary mb-2">{b.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AuthSection;
