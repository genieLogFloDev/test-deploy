# Madagascar Travel Agency - Intégration Frontend/Backend

## 🚀 Vue d'ensemble

Ce guide explique comment connecter votre frontend React avec votre backend Node.js/MySQL pour créer une application complète.

## 📁 Structure du projet

```
madagascar-dreams-agency/
├── src/                          # Frontend React
│   ├── components/              # Composants React
│   ├── config/                  # Configuration API
│   ├── hooks/                   # Hooks React personnalisés
│   ├── pages/                   # Pages React
│   ├── services/                # Services API
│   └── lib/                     # Utilitaires (i18n, etc.)
├── server/                      # Backend Node.js
│   ├── database_enhanced.sql   # Schéma MySQL
│   ├── server.js               # Serveur Express
│   ├── package.json            # Dépendances backend
│   └── .env                    # Variables d'environnement
└── README_INTEGRATION.md       # Ce guide
```

## 🔧 Étapes d'intégration

### 1. Démarrer le backend

```bash
# Installer les dépendances
cd server
npm install

# Configurer la base de données (voir server/setup.md)
# Importer database_enhanced.sql dans MySQL

# Démarrer le serveur
npm run dev
```

Le serveur sera accessible sur `http://localhost:3001`

### 2. Configurer le frontend

Le frontend est déjà configuré pour communiquer avec le backend via:

- **`src/config/api.js`**: Configuration centralisée de l'API
- **`src/services/api.js`**: Service API complet
- **`src/hooks/useApi.js`**: Hooks React pour l'API

### 3. Tester l'intégration

#### Test d'authentification
```javascript
// Dans votre composant React
import { useAuth } from '@/hooks/useApi';

function LoginComponent() {
  const { login, loading, error } = useAuth();
  
  const handleLogin = async (credentials) => {
    try {
      const result = await login(credentials);
      console.log('Connecté:', result);
    } catch (err) {
      console.error('Erreur:', err);
    }
  };
  
  return (
    // Votre formulaire de connexion
  );
}
```

#### Test de chargement des circuits
```javascript
import { useCircuits } from '@/hooks/useApi';

function CircuitsList() {
  const { circuits, loading, error, fetchCircuits } = useCircuits();
  
  useEffect(() => {
    fetchCircuits();
  }, [fetchCircuits]);
  
  if (loading) return <div>Chargement...</div>;
  if (error) return <div>Erreur: {error}</div>;
  
  return (
    <div>
      {circuits.map(circuit => (
        <div key={circuit.id}>
          <h3>{circuit.name}</h3>
          <p>{circuit.price}€</p>
        </div>
      ))}
    </div>
  );
}
```

## 🌐 Endpoints disponibles

### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion

### Circuits
- `GET /api/circuits` - Lister tous les circuits
- `GET /api/circuits/:id` - Obtenir un circuit
- `POST /api/circuits` - Créer (admin)
- `PUT /api/circuits/:id` - Modifier (admin)
- `DELETE /api/circuits/:id` - Supprimer (admin)

### Réservations
- `GET /api/bookings` - Lister (authentifié)
- `POST /api/bookings` - Créer (authentifié)
- `PUT /api/bookings/:id/status` - Mettre à jour statut (admin)

### Contact
- `POST /api/contact` - Envoyer message
- `GET /api/contact` - Lister messages (admin)

## 🔄 Flux de données

### 1. Authentification
```
Frontend → POST /api/auth/login → Backend → MySQL → Token JWT → Frontend
```

### 2. Chargement des circuits
```
Frontend → GET /api/circuits → Backend → MySQL → Données circuits → Frontend
```

### 3. Création de réservation
```
Frontend → POST /api/bookings (avec token) → Backend → MySQL → Confirmation → Frontend
```

## 🛠️ Composants intégrés

### AuthSection.tsx
- **Formulaire** : Inscription/Connexion
- **API** : `useAuth` hook
- **Validation** : React Hook Form + Zod
- **PhoneInput** : Choix pays intégré

### BookingForm.tsx
- **Formulaire** : Réservation complète
- **API** : `useBookings` hook
- **Participants** : Gestion multi-participants
- **Calcul** : Prix automatique

### ContactForm.tsx
- **Formulaire** : Contact simple
- **API** : `useContact` hook
- **Validation** : Formulaire complet

### CircuitsList.tsx
- **Affichage** : Liste des circuits
- **API** : `useCircuits` hook
- **Filtres** : Recherche, catégorie, prix
- **Pagination** : Gestion de la pagination

### Dashboard.tsx
- **Tableau de bord** : Vue d'ensemble
- **API** : Multiples hooks
- **Stats** : Réservations, revenus, messages
- **Admin** : Gestion complète

## 🎯 Cas d'utilisation

### Client
1. **Inscription** → Création compte MySQL
2. **Connexion** → Token JWT
3. **Parcours circuits** → Liste depuis MySQL
4. **Réservation** → Création dans MySQL
5. **Profile** → Gestion des réservations

### Administrateur
1. **Connexion admin** → Accès complet
2. **Dashboard** → Vue d'ensemble
3. **Gestion circuits** → CRUD complet
4. **Gestion réservations** → Validation
5. **Support client** → Messages contact

## 🔒 Sécurité

### JWT Authentication
- **Token** : Stocké dans localStorage
- **Expiration** : 7 jours
- **Refresh** : Automatic si expiré

### Rôles
- **Client** : Accès limité à ses données
- **Admin** : Accès complet à tout

### Validation
- **Frontend** : React Hook Form + Zod
- **Backend** : Validation serveur
- **SQL** : Prepared statements

## 📱 Fonctionnalités mobiles

### Responsive Design
- **Mobile-first** : Adapté tous écrans
- **Touch-friendly** : Boutons et formulaires
- **Performance** : Optimisé mobile

### PhoneInput
- **International** : 40+ pays
- **Drapeaux** : Interface visuelle
- **Format** : Adapté par pays

## 🚀 Déploiement

### Développement
```bash
# Terminal 1: Backend
cd server && npm run dev

# Terminal 2: Frontend  
npm run dev
```

### Production
```bash
# Backend
cd server && npm start

# Frontend (build)
npm run build
```

### Variables d'environnement
```env
# Frontend (.env.local)
VITE_API_URL=http://localhost:3001/api

# Backend (.env)
NODE_ENV=production
DB_HOST=votre_host_mysql
JWT_SECRET=votre_cle_secrete
```

## 🧪 Tests

### Tests API
```bash
# Test inscription
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","first_name":"Test","last_name":"User"}'

# Test connexion
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Tests Frontend
```javascript
// Dans les outils de développement du navigateur
import apiService from '@/services/api';

// Test API
apiService.getCircuits().then(console.log);
```

## 🔍 Dépannage

### Erreurs communes

#### "Network Error"
- Vérifiez que le backend est démarré
- Vérifiez l'URL dans `src/config/api.js`
- Vérifiez les CORS dans le backend

#### "Authentication required"
- Vérifiez le token JWT
- Déconnectez/reconnectez
- Vérifiez localStorage

#### "Database connection failed"
- Vérifiez MySQL est démarré
- Vérifiez les identifiants `.env`
- Vérifiez la base de données existe

### Logs
- **Backend** : Console du serveur
- **Frontend** : Outils de développement navigateur
- **MySQL** : Logs MySQL

## 📈 Monitoring

### Métriques à surveiller
- **Performance** : Temps de réponse API
- **Erreurs** : Taux d'erreur 4xx/5xx
- **Utilisation** : Nombre de requêtes
- **Base de données** : Performance des requêtes

### Outils recommandés
- **Frontend** : React DevTools, Chrome DevTools
- **Backend** : Winston (logs), Morgan (HTTP logs)
- **Database** : MySQL slow query log

## 🔄 Mises à jour

### Backend
1. Mettre à jour `server/package.json`
2. Redémarrer le serveur
3. Tester les endpoints

### Frontend
1. Mettre à jour les composants
2. Tester les hooks
3. Vérifier l'intégration

### Base de données
1. Mettre à jour `database_enhanced.sql`
2. Appliquer les migrations
3. Tester les requêtes

## 🎉 Prochaines étapes

1. **Tests automatisés** : Jest + React Testing Library
2. **CI/CD** : GitHub Actions
3. **Monitoring** : Dashboard monitoring
4. **Analytics** : Google Analytics
5. **SEO** : Optimisation moteur de recherche

---

## 📞 Support

Pour toute question sur l'intégration:
- Documentation backend : `server/setup.md`
- Code source : GitHub repository
- Issues : Créer une issue sur GitHub
