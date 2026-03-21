import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, Trash2, CheckCircle, MapPin, Clock, Users, Star,
  ChevronRight, ChevronLeft, CreditCard, Shield, Calendar
} from 'lucide-react';
import PhoneInput from '@/components/PhoneInput';

interface Participant { name: string; email: string; phone: string; }

const circuits = [
  { id: '1', name: 'Andasibe Discovery', price: 250, duration: '3 jours', max: 12, location: 'Andasibe-Mantadia', rating: 4.8, image: 'https://images.unsplash.com/photo-1504203700686-f21e703e5f1c?w=400&q=80', highlights: ['Parc National', 'Lémuriens', 'Forêt tropicale'] },
  { id: '2', name: 'Allée des Baobabs', price: 400, duration: '5 jours', max: 8, location: 'Morondava', rating: 4.9, image: 'https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=400&q=80', highlights: ['Baobabs millénaires', 'Tsingy', 'Coucher de soleil'] },
  { id: '3', name: 'Paradis Nosy Be', price: 750, duration: '7 jours', max: 6, location: 'Nosy Be', rating: 5.0, image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=400&q=80', highlights: ['Plages paradisiaques', 'Snorkeling', 'Île parfumée'] },
  { id: '4', name: 'Tsingy de Bemaraha', price: 550, duration: '4 jours', max: 10, location: 'Bemaraha', rating: 4.7, image: 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=400&q=80', highlights: ['Formations calcaires', 'Ponts suspendus', 'Faune endémique'] },
];

const steps = ['Choisir un circuit', 'Date & voyageurs', 'Participants', 'Confirmation'];

export default function BookCircuit() {
  const [step, setStep] = useState(0);
  const [selectedCircuit, setSelectedCircuit] = useState('');
  const [startDate, setStartDate] = useState('');
  const [numParticipants, setNumParticipants] = useState(1);
  const [participants, setParticipants] = useState<Participant[]>([{ name: '', email: '', phone: '' }]);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const circuit = circuits.find(c => c.id === selectedCircuit);
  const totalPrice = circuit ? circuit.price * numParticipants : 0;

  const handleParticipantChange = (index: number, field: string, value: string) => {
    const updated = [...participants];
    updated[index] = { ...updated[index], [field]: value };
    setParticipants(updated);
  };

  const syncParticipants = (count: number) => {
    setNumParticipants(count);
    const current = [...participants];
    if (count > current.length) {
      for (let i = current.length; i < count; i++) current.push({ name: '', email: '', phone: '' });
    } else {
      current.length = count;
    }
    setParticipants(current);
  };

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setSuccess(true);
    setLoading(false);
  };

  const canNext = () => {
    if (step === 0) return !!selectedCircuit;
    if (step === 1) return !!startDate && numParticipants >= 1;
    if (step === 2) return participants.every(p => p.name && p.email);
    return true;
  };

  if (success) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
        <Card className="bg-card border-border">
          <CardContent className="p-12 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
              className="w-20 h-20 rounded-full bg-jungle/10 flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle className="w-10 h-10 text-jungle" />
            </motion.div>
            <h3 className="text-primary font-serif text-2xl font-bold italic mb-2">Réservation confirmée !</h3>
            <p className="text-muted-foreground mb-2">Votre demande pour <strong>{circuit?.name}</strong> a été enregistrée.</p>
            <p className="text-sm text-muted-foreground mb-8">Vous recevrez un email de confirmation sous 24h. (Mode démo)</p>
            <div className="bg-secondary/50 rounded-xl p-4 max-w-sm mx-auto mb-6">
              <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2">Résumé</p>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Circuit</span><span className="font-medium">{circuit?.name}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Date</span><span className="font-medium">{startDate}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Voyageurs</span><span className="font-medium">{numParticipants}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Total</span><span className="font-serif font-bold text-primary">{totalPrice}€</span></div>
              </div>
            </div>
            <Button onClick={() => { setSuccess(false); setStep(0); setSelectedCircuit(''); }} className="magnetic-btn bg-primary hover:bg-forest-mid text-primary-foreground">
              Nouvelle réservation
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress Steps */}
      <div className="flex items-center gap-2">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <div className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
              i === step ? 'bg-primary text-primary-foreground' 
              : i < step ? 'bg-jungle/10 text-jungle' 
              : 'bg-secondary text-muted-foreground'
            }`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                i < step ? 'bg-jungle text-primary-foreground' : i === step ? 'bg-primary-foreground/20' : 'bg-muted'
              }`}>
                {i < step ? '✓' : i + 1}
              </span>
              <span className="hidden sm:inline">{s}</span>
            </div>
            {i < steps.length - 1 && <div className={`flex-1 h-px ${i < step ? 'bg-jungle' : 'bg-border'}`} />}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}
        >
          {/* Step 0: Select Circuit */}
          {step === 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {circuits.map((c) => (
                <Card
                  key={c.id}
                  className={`cursor-pointer transition-all duration-300 overflow-hidden group ${
                    selectedCircuit === c.id
                      ? 'ring-2 ring-primary shadow-lg'
                      : 'border-border hover:shadow-md hover:-translate-y-0.5'
                  }`}
                  onClick={() => setSelectedCircuit(c.id)}
                >
                  <div className="relative h-36 overflow-hidden">
                    <img src={c.image} alt={c.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                    {selectedCircuit === c.id && (
                      <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-primary flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-primary-foreground" />
                      </div>
                    )}
                    <div className="absolute bottom-3 left-3 right-3">
                      <h3 className="text-primary-foreground font-serif text-lg font-bold italic">{c.name}</h3>
                      <p className="text-primary-foreground/70 text-xs flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {c.location}
                      </p>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1 text-xs text-muted-foreground"><Clock className="w-3 h-3" /> {c.duration}</span>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground"><Users className="w-3 h-3" /> Max {c.max}</span>
                      </div>
                      <div className="flex items-center gap-1 text-accent">
                        <Star className="w-3 h-3 fill-current" /> <span className="text-xs font-medium">{c.rating}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {c.highlights.map(h => (
                        <Badge key={h} variant="outline" className="text-[10px] border-border text-muted-foreground">{h}</Badge>
                      ))}
                    </div>
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">À partir de</p>
                        <p className="font-serif text-2xl font-bold text-primary">{c.price}€ <span className="text-xs font-sans text-muted-foreground font-normal">/pers.</span></p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Step 1: Date & Participants */}
          {step === 1 && circuit && (
            <Card className="bg-card border-border">
              <CardContent className="p-6 space-y-6">
                <div className="flex items-center gap-4 p-4 bg-secondary/30 rounded-xl">
                  <img src={circuit.image} alt={circuit.name} className="w-16 h-16 rounded-xl object-cover" />
                  <div>
                    <h3 className="font-serif text-lg font-bold text-primary italic">{circuit.name}</h3>
                    <p className="text-xs text-muted-foreground">{circuit.location} · {circuit.duration}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <Label className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-2 block">
                      <Calendar className="w-3 h-3 inline mr-1" /> Date de départ
                    </Label>
                    <Input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="bg-background border-border h-12 rounded-xl" />
                  </div>
                  <div>
                    <Label className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-2 block">
                      <Users className="w-3 h-3 inline mr-1" /> Nombre de voyageurs
                    </Label>
                    <div className="flex items-center gap-3">
                      <Button type="button" variant="outline" size="sm" className="h-12 w-12 rounded-xl" onClick={() => numParticipants > 1 && syncParticipants(numParticipants - 1)}>−</Button>
                      <span className="text-2xl font-serif font-bold text-primary w-12 text-center">{numParticipants}</span>
                      <Button type="button" variant="outline" size="sm" className="h-12 w-12 rounded-xl" onClick={() => numParticipants < circuit.max && syncParticipants(numParticipants + 1)}>+</Button>
                      <span className="text-xs text-muted-foreground">Max {circuit.max}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <Label className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-2 block">Notes ou demandes spéciales</Label>
                  <Textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Régime alimentaire, mobilité réduite, anniversaire..." rows={3} className="bg-background border-border rounded-xl" />
                </div>

                <div className="bg-primary/5 border border-primary/10 rounded-xl p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-muted-foreground">{circuit.name} × {numParticipants} pers.</span>
                    <span className="text-sm text-foreground">{totalPrice}€</span>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-muted-foreground">Assurance incluse</span>
                    <span className="text-sm text-jungle">Gratuit</span>
                  </div>
                  <hr className="border-border my-3" />
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Total</span>
                    <span className="font-serif text-3xl font-bold text-primary">{totalPrice}€</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Participants */}
          {step === 2 && (
            <Card className="bg-card border-border">
              <CardContent className="p-6 space-y-4">
                <p className="text-sm text-muted-foreground">Renseignez les informations de chaque voyageur</p>
                {participants.map((p, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="bg-secondary/30 border border-border rounded-xl p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-forest-mid flex items-center justify-center">
                          <span className="text-primary-foreground text-xs font-bold">{i + 1}</span>
                        </div>
                        <span className="text-sm font-medium text-foreground">Voyageur {i + 1}</span>
                        {i === 0 && <Badge variant="outline" className="text-[10px] border-primary/20 text-primary">Principal</Badge>}
                      </div>
                      {participants.length > 1 && (
                        <Button type="button" variant="ghost" size="sm" onClick={() => { setParticipants(participants.filter((_, j) => j !== i)); setNumParticipants(numParticipants - 1); }} className="text-destructive hover:bg-destructive/10 h-8">
                          <Trash2 size={14} />
                        </Button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div>
                        <Label className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Nom complet</Label>
                        <Input value={p.name} onChange={e => handleParticipantChange(i, 'name', e.target.value)} placeholder="Jean Dupont" className="bg-background border-border h-10 rounded-lg mt-1" />
                      </div>
                      <div>
                        <Label className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Email</Label>
                        <Input type="email" value={p.email} onChange={e => handleParticipantChange(i, 'email', e.target.value)} placeholder="jean@mail.com" className="bg-background border-border h-10 rounded-lg mt-1" />
                      </div>
                      <div>
                        <Label className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Téléphone</Label>
                        <PhoneInput
                          value={p.phone}
                          onChange={(value) => handleParticipantChange(i, 'phone', value)}
                          placeholder="+261 34 00 000 00"
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Step 3: Confirmation */}
          {step === 3 && circuit && (
            <Card className="bg-card border-border">
              <CardContent className="p-6 space-y-5">
                <div className="flex gap-4 items-center p-4 bg-secondary/30 rounded-xl">
                  <img src={circuit.image} alt={circuit.name} className="w-20 h-20 rounded-xl object-cover" />
                  <div>
                    <h3 className="font-serif text-xl font-bold text-primary italic">{circuit.name}</h3>
                    <p className="text-sm text-muted-foreground">{circuit.location} · {circuit.duration}</p>
                    <p className="text-sm text-foreground mt-1">Départ le <strong>{new Date(startDate).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</strong></p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Voyageurs ({numParticipants})</p>
                  {participants.map((p, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-[10px] font-bold text-primary">{i + 1}</span>
                      </div>
                      <span className="text-foreground">{p.name}</span>
                      <span className="text-muted-foreground">· {p.email}</span>
                    </div>
                  ))}
                </div>

                {notes && (
                  <div className="bg-accent/5 rounded-xl p-3 border border-accent/10">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1">Notes</p>
                    <p className="text-sm italic text-foreground">"{notes}"</p>
                  </div>
                )}

                <div className="bg-primary/5 border border-primary/10 rounded-xl p-5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-muted-foreground">{circuit.name} × {numParticipants}</span>
                    <span>{totalPrice}€</span>
                  </div>
                  <hr className="border-border my-3" />
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-lg">Total à payer</span>
                    <span className="font-serif text-3xl font-bold text-primary">{totalPrice}€</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <Shield className="w-4 h-4 text-jungle" />
                  <span>Paiement sécurisé · Annulation gratuite 48h avant le départ</span>
                </div>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <div className="flex justify-between gap-4">
        {step > 0 ? (
          <Button variant="outline" onClick={() => setStep(step - 1)} className="border-border">
            <ChevronLeft className="w-4 h-4 mr-1" /> Retour
          </Button>
        ) : <div />}
        
        {step < steps.length - 1 ? (
          <Button onClick={() => setStep(step + 1)} disabled={!canNext()} className="magnetic-btn bg-primary text-primary-foreground hover:bg-forest-mid">
            Continuer <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        ) : (
          <Button onClick={handleSubmit} disabled={loading} className="magnetic-btn bg-primary text-primary-foreground hover:bg-forest-mid min-w-[200px]">
            {loading ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                Traitement...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <CreditCard className="w-4 h-4" /> Confirmer la réservation
              </span>
            )}
          </Button>
        )}
      </div>

      <p className="text-center text-muted-foreground text-[10px] font-mono uppercase tracking-wider">Mode démo — Les données ne sont pas sauvegardées</p>
    </div>
  );
}
