import { useState, useRef, forwardRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Eye, EyeOff, LogIn, UserPlus, Shield, Gift, Compass, ArrowRight, CheckCircle, AlertCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useSessionContext } from '@/context/SessionContext';
import { type Lang, texts } from '@/lib/i18n';
import PhoneInput from '@/components/PhoneInput';

// Types
interface AuthSectionProps {
  lang: Lang;
  onAuthSuccess?: (user: any) => void;
  redirectTo?: string;
}

type LoginFormData = {
  email: string;
  password: string;
};

type RegisterFormData = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone?: string;
};

type NotificationType = 'success' | 'error' | 'info';

interface NotificationState {
  type: NotificationType;
  message: string;
  visible: boolean;
}

// Schemas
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
  phone: z.string().optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Les mots de passe ne correspondent pas",
  path: ["confirmPassword"],
});

const AuthSection = ({ lang, onAuthSuccess, redirectTo = '/dashboard' }: AuthSectionProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [notification, setNotification] = useState<NotificationState>({ type: 'info', message: '', visible: false });
  
  const t = texts[lang];
  const { login, register, isLoading, error, clearError } = useSessionContext();

  const loginForm = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const registerForm = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { firstName: '', lastName: '', email: '', password: '', confirmPassword: '', phone: '' },
  });

  // Notification system
  const showNotification = (type: NotificationType, message: string) => {
    setNotification({ type, message, visible: true });
    setTimeout(() => {
      setNotification(prev => ({ ...prev, visible: false }));
    }, 5000);
  };

  const hideNotification = () => {
    setNotification(prev => ({ ...prev, visible: false }));
  };

  // Gérer la connexion avec le contexte de session
  const handleLogin = async (data: LoginFormData) => {
    console.log('🚀 Login started with session context');
    
    try {
      const result = await login(data);
      
      if (result.success) {
        console.log('✅ Login successful:', result.user);
        
        // Call parent callback if provided
        if (onAuthSuccess) {
          onAuthSuccess(result.user);
        }
        
        // Show success notification
        showNotification('success', `Bon retour ${result.user.first_name} !`);
        
        // Redirect after delay
        setTimeout(() => {
          if (redirectTo) {
            window.location.href = redirectTo;
          }
        }, 2000);
      } else {
        console.error('❌ Login failed:', result.error);
        showNotification('error', result.error || 'Erreur de connexion');
      }
    } catch (error) {
      console.error('💥 Login error:', error);
      showNotification('error', 'Erreur de connexion. Veuillez réessayer.');
    }
  };

  // Gérer l'inscription avec le contexte de session
  const handleRegister = async (data: RegisterFormData) => {
    console.log('🚀 Register started with session context');
    
    try {
      const userData = {
        email: data.email,
        password: data.password,
        first_name: data.firstName,
        last_name: data.lastName,
        phone: data.phone || null,
      };
      
      const result = await register(userData);
      
      if (result.success) {
        console.log('✅ Register successful:', result.user);
        
        // Call parent callback if provided
        if (onAuthSuccess) {
          onAuthSuccess(result.user);
        }
        
        // Show success notification
        showNotification('success', `Bienvenue ${result.user.first_name} ! Votre compte a été créé avec succès.`);
        
        // Redirect after delay
        setTimeout(() => {
          if (redirectTo) {
            window.location.href = redirectTo;
          }
        }, 2500);
      } else {
        console.error('❌ Register failed:', result.error);
        showNotification('error', result.error || 'Erreur d\'inscription');
      }
    } catch (error) {
      console.error('💥 Register error:', error);
      showNotification('error', 'Erreur d\'inscription. Veuillez réessayer.');
    }
  };

  const benefits = [
    { icon: Compass, title: t.exclusive_offers || 'Circuits Exclusifs', desc: 'Accédez à des itinéraires sur mesure créés par nos experts locaux' },
    { icon: Shield, title: t.secure_login || 'Voyage Sécurisé', desc: 'Assurance complète et assistance 24h/24 pendant votre séjour' },
    { icon: Gift, title: t.personalized_recommendations || 'Programme Fidélité', desc: 'Cumulez des points et bénéficiez de réductions sur vos prochains voyages' },
  ];

  const InputField = forwardRef(({ icon: Icon, label, type = 'text', placeholder, showToggle, isVisible, onToggle, ...fieldProps }: any, ref) => {
    const internalRef = useRef<HTMLInputElement>(null);
    const inputRef = ref || internalRef;
    
    return (
      <FormItem>
        <FormLabel className="flex items-center gap-2 text-[10px] font-mono tracking-[0.15em] uppercase text-muted-foreground">
          <Icon className="w-3 h-3" /> {label}
        </FormLabel>
        <FormControl>
          <div className="relative">
            <Input
              ref={inputRef}
              type={showToggle ? (isVisible ? 'text' : 'password') : type}
              placeholder={placeholder}
              className="h-12 rounded-xl border-border bg-background focus:border-primary/30 focus:ring-primary/10 pr-12"
              {...fieldProps}
            />
            {showToggle && (
              <Button 
                type="button" 
                variant="ghost" 
                size="sm" 
                className="absolute right-0 top-0 h-full px-3 text-muted-foreground hover:text-primary hover:bg-transparent" 
                onClick={() => {
                  onToggle();
                  // Remettre le focus sur l'input après le clic
                  setTimeout(() => {
                    (inputRef as React.RefObject<HTMLInputElement>)?.current?.focus();
                  }, 0);
                }}
              >
                {isVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </Button>
            )}
          </div>
        </FormControl>
        <FormMessage />
      </FormItem>
    );
  });

  InputField.displayName = 'InputField';

  return (
    <section className="min-h-screen relative overflow-hidden bg-background">
      {/* Notification Toast */}
      {notification.visible && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.95 }}
          className="fixed top-4 right-4 z-50 max-w-sm"
        >
          <Alert 
            className={`${
              notification.type === 'success' 
                ? 'bg-green-50 border-green-200 text-green-800' 
                : notification.type === 'error' 
                ? 'bg-red-50 border-red-200 text-red-800' 
                : 'bg-blue-50 border-blue-200 text-blue-800'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                {notification.type === 'success' && <CheckCircle className="w-5 h-5 text-green-600" />}
                {notification.type === 'error' && <AlertCircle className="w-5 h-5 text-red-600" />}
                {notification.type === 'info' && <AlertCircle className="w-5 h-5 text-blue-600" />}
              </div>
              <div className="flex-1">
                <AlertDescription className="text-sm font-medium">
                  {notification.message}
                </AlertDescription>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0 hover:bg-transparent"
                onClick={hideNotification}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </Alert>
        </motion.div>
      )}

      {/* Split layout */}
      <div className="flex min-h-screen">
        {/* Left: Visual Panel (hidden on mobile) */}
        <div className="hidden lg:flex lg:w-[45%] relative bg-gradient-to-br from-primary via-forest-mid to-jungle items-center justify-center p-12">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=1200&q=80')] bg-cover bg-center opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-forest-mid/80 to-jungle/70" />
          
          <div className="relative z-10 text-primary-foreground max-w-md">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <span className="inline-flex items-center gap-2 font-mono text-[0.65rem] tracking-[0.2em] uppercase text-primary-foreground/60 mb-6">
                <span className="w-8 h-px bg-primary-foreground/30" />
                Madagascar Travel Agency
                <span className="w-8 h-px bg-primary-foreground/30" />
              </span>
              <h1 className="font-serif text-[clamp(2.5rem,5vw,4rem)] italic leading-[1.1] mb-6">
                Votre prochaine<br />
                <span className="text-gold">aventure</span><br />
                commence ici
              </h1>
              <p className="text-primary-foreground/70 leading-relaxed text-sm mb-10">
                Rejoignez notre communauté de voyageurs passionnés et découvrez Madagascar comme jamais auparavant.
              </p>

              <div className="space-y-5">
                {benefits.map((b, i) => (
                  <motion.div
                    key={b.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.15 }}
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary-foreground/10 flex items-center justify-center shrink-0 group-hover:bg-primary-foreground/20 transition-colors">
                      <b.icon className="w-5 h-5 text-gold" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="font-medium text-sm text-primary-foreground mb-0.5">{b.title}</h3>
                      <p className="text-primary-foreground/50 text-xs leading-relaxed">{b.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Social proof */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-12 flex items-center gap-3"
              >
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-gold/80 to-accent border-2 border-primary flex items-center justify-center">
                      <User className="w-3 h-3 text-primary-foreground" />
                    </div>
                  ))}
                </div>
                <p className="text-primary-foreground/50 text-xs">
                  <span className="text-primary-foreground font-medium">+2 500</span> voyageurs nous font confiance
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Right: Auth Form */}
        <div className="flex-1 flex items-center justify-center p-6 md:p-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[440px]"
          >
            {/* Logo */}
            <div className="mb-10 flex flex-col items-center">
              <a href="/" className="flex items-center gap-3">
                <img 
                  src="/src/assets/Madagasacar_Travel_Agency2.png" 
                  alt="Madagascar Travel Agency" 
                  className="h-48 w-auto object-contain"
                />
              </a>
              <h2 className="font-serif text-[clamp(1.6rem,3vw,2.2rem)] text-primary italic mt-4 mb-1 text-center">
                {t.auth_welcome}
              </h2>
              <p className="text-muted-foreground text-sm text-center">
                {t.auth_subtitle}
              </p>
            </div>

            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8 bg-secondary/60 rounded-xl p-1 h-12">
                <TabsTrigger value="login" className="flex items-center gap-2 rounded-lg data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-sm font-medium text-sm h-10">
                  <LogIn className="w-4 h-4" />
                  {t.login}
                </TabsTrigger>
                <TabsTrigger value="register" className="flex items-center gap-2 rounded-lg data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-sm font-medium text-sm h-10">
                  <UserPlus className="w-4 h-4" />
                  {t.register}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="login">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Form {...loginForm}>
                    <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-5">

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-12 flex items-center gap-3"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-gold/80 to-accent border-2 border-primary flex items-center justify-center">
                    <User className="w-3 h-3 text-primary-foreground" />
                  </div>
                ))}
              </div>
              <p className="text-primary-foreground/50 text-xs">
                <span className="text-primary-foreground font-medium">+2 500</span> voyageurs nous font confiance
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Right: Auth Form */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[440px]"
        >
          {/* Logo */}
          <div className="mb-10 flex flex-col items-center">
            <a href="/" className="flex items-center gap-3">
              <img 
                src="/src/assets/Madagasacar_Travel_Agency2.png" 
                alt="Madagascar Travel Agency" 
                className="h-48 w-auto object-contain"
              />
            </a>
            <h2 className="font-serif text-[clamp(1.6rem,3vw,2.2rem)] text-primary italic mt-4 mb-1 text-center">
              {t.auth_welcome}
            </h2>
            <p className="text-muted-foreground text-sm text-center">
              {t.auth_subtitle}
            </p>
          </div>

          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8 bg-secondary/60 rounded-xl p-1 h-12">
              <TabsTrigger value="login" className="flex items-center gap-2 rounded-lg data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-sm font-medium text-sm h-10">
                <LogIn className="w-4 h-4" />
                {t.login}
              </TabsTrigger>
              <TabsTrigger value="register" className="flex items-center gap-2 rounded-lg data-[state=active]:bg-card data-[state=active]:text-primary data-[state=active]:shadow-sm font-medium text-sm h-10">
                <UserPlus className="w-4 h-4" />
                {t.register}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="login">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Form {...loginForm}>
                  <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-5">
                    <FormField control={loginForm.control} name="email" render={({ field }) => (
                      <InputField icon={Mail} label={t.email || 'Email'} placeholder={t.email_placeholder} {...field} />
                    )} />

                    <FormField control={loginForm.control} name="password" render={({ field }) => (
                      <InputField icon={Lock} label={t.password || 'Mot de passe'} placeholder={t.password_placeholder} showToggle isVisible={showPassword} onToggle={() => setShowPassword(!showPassword)} {...field} />
                    )} />
                    <div className="flex items-center justify-end">
                      <a href="#" className="text-xs text-accent hover:text-accent/80 transition-colors font-medium">
                        {t.forgot_password}
                      </a>
                    </div>

                    <Button 
                      type="submit" 
                      className="magnetic-btn w-full h-12 rounded-xl bg-primary text-primary-foreground hover:bg-forest-mid font-medium text-sm" 
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                          Connexion...
                        </div>
                      ) : (
                        <span className="flex items-center gap-2">{t.sign_in} <ArrowRight className="w-4 h-4" /></span>
                      )}
                    </Button>

                    {/* Divider */}
                    <div className="flex items-center gap-4 my-2">
                      <div className="flex-1 h-px bg-border" />
                      <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">ou</span>
                      <div className="flex-1 h-px bg-border" />
                    </div>

                    {/* Social login (demo) */}
                    <div className="grid grid-cols-2 gap-3">
                      <Button type="button" variant="outline" className="h-11 rounded-xl border-border hover:bg-secondary text-sm">
                        <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                        Google
                      </Button>
                      <Button type="button" variant="outline" className="h-11 rounded-xl border-border hover:bg-secondary text-sm">
                        <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                        Facebook
                      </Button>
                    </div>
                  </form>
                </Form>
              </motion.div>
            </TabsContent>

            <TabsContent value="register">
              <Form {...registerForm}>
                <form onSubmit={registerForm.handleSubmit(handleRegister)} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <FormField control={registerForm.control} name="firstName" render={({ field }) => (
                      <InputField icon={User} label={t.first_name} placeholder={t.first_name_placeholder} {...field} />
                    )} />
                    <FormField control={registerForm.control} name="lastName" render={({ field }) => (
                      <InputField icon={User} label={t.last_name} placeholder={t.last_name_placeholder} {...field} />
                    )} />
                  </div>
                  <FormField control={registerForm.control} name="email" render={({ field }) => (
                    <InputField icon={Mail} label={t.email} type="email" placeholder={t.email_placeholder} {...field} />
                  )} />
                  <FormField control={registerForm.control} name="password" render={({ field }) => (
                    <InputField icon={Lock} label={t.password || 'Mot de passe'} placeholder={t.password_placeholder} showToggle isVisible={showPassword} onToggle={() => setShowPassword(!showPassword)} {...field} />
                  )} />
                  <FormField control={registerForm.control} name="confirmPassword" render={({ field }) => (
                    <InputField icon={Lock} label="Confirmer" placeholder={t.confirm_password_placeholder} showToggle isVisible={showConfirmPassword} onToggle={() => setShowConfirmPassword(!showConfirmPassword)} {...field} />
                  )} />
                  <FormField control={registerForm.control} name="phone" render={({ field }) => (
                    <PhoneInput
                      value={field.value || ''}
                      onChange={field.onChange}
                      label={t.phone || 'Téléphone'}
                      placeholder={t.phone_placeholder || 'Numéro de téléphone'}
                    />
                  )} />

                  {/* Password strength indicator */}
                  <div className="space-y-1.5">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4].map(i => (
                        <div key={i} className={`flex-1 h-1 rounded-full ${
                          i <= (registerForm.watch('password')?.length >= 12 ? 4 : registerForm.watch('password')?.length >= 8 ? 3 : registerForm.watch('password')?.length >= 6 ? 2 : 0)
                            ? i <= 2 ? 'bg-accent' : 'bg-jungle'
                            : 'bg-border'
                        }`} />
                      ))}
                    </div>
                    <p className="text-[10px] text-muted-foreground">Min. 6 caractères</p>
                  </div>

                  <p className="text-[10px] text-muted-foreground leading-relaxed">
                    En vous inscrivant, vous acceptez nos{' '}
                    <a href="#" className="text-accent hover:underline">conditions d'utilisation</a>{' '}
                    et notre{' '}
                    <a href="#" className="text-accent hover:underline">politique de confidentialité</a>
                  </p>

                  <Button 
                    type="submit" 
                    className="magnetic-btn w-full h-12 rounded-xl bg-primary text-primary-foreground hover:bg-forest-mid font-medium text-sm" 
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                        Inscription...
                      </div>
                    ) : (
                      <span className="flex items-center gap-2">{t.sign_up} <ArrowRight className="w-4 h-4" /></span>
                    )}
                  </Button>
                </form>
              </Form>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  </section>
);

export default AuthSection;
