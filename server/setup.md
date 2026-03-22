# Madagascar Travel Agency - Server Setup

## Installation et Démarrage

### 1. Installation des dépendances
```bash
cd server
npm install
```

### 2. Configuration de la base de données MySQL

#### Option A: XAMPP (Recommandé pour Windows)
1. Installez XAMPP depuis https://www.apachefriends.org/
2. Démarrez Apache et MySQL depuis le panneau de contrôle XAMPP
3. Allez sur http://localhost/phpmyadmin
4. Créez une nouvelle base de données nommée `project_madagascar_travel_agency`
5. Importez le fichier database_enhanced.sql

#### Option B: MySQL natif
```bash
# Connectez-vous à MySQL
mysql -u root -p

# Créez la base de données
CREATE DATABASE project_madagascar_travel_agency;

# Importez le schéma
mysql -u root -p project_madagascar_travel_agency < database_enhanced.sql
```

### 3. Configuration des variables d'environnement

Modifiez le fichier `.env` selon votre configuration MySQL:

```env
# Server Configuration
PORT=3001
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=votre_mot_de_passe_mysql
DB_NAME=project_madagascar_travel_agency

# JWT Configuration
JWT_SECRET=votre_cle_secrete_jwt_tres_longue_et_securisee
JWT_EXPIRES_IN=7d

# Upload Configuration
UPLOAD_PATH=uploads
MAX_FILE_SIZE=5242880
```

### 4. Création du dossier uploads
```bash
mkdir uploads
```

### 5. Démarrage du serveur

#### Mode développement
```bash
npm run dev
```

#### Mode production
```bash
npm start
```

Le serveur sera accessible sur http://localhost:3001

## Test des endpoints

### Authentification
```bash
# Inscription
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "first_name": "Test",
    "last_name": "User",
    "phone": "+261 34 123 4567"
  }'

# Connexion
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Circuits
```bash
# Lister tous les circuits
curl http://localhost:3001/api/circuits

# Obtenir un circuit spécifique
curl http://localhost:3001/api/circuits/1
```

### Réservations
```bash
# Créer une réservation (nécessite un token JWT)
curl -X POST http://localhost:3001/api/bookings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer VOTRE_TOKEN_JWT" \
  -d '{
    "circuit_id": "1",
    "start_date": "2024-06-15",
    "num_participants": 2,
    "notes": "Voyage en couple",
    "participants": [
      {
        "full_name": "Test User",
        "email": "test@example.com",
        "phone": "+261 34 123 4567"
      },
      {
        "full_name": "Jane Doe",
        "email": "jane@example.com",
        "phone": "+33 6 12 34 56 78"
      }
    ]
  }'
```

## Structure de l'API

### Endpoints disponibles

#### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion

#### Circuits
- `GET /api/circuits` - Lister tous les circuits
- `GET /api/circuits/:id` - Obtenir un circuit
- `POST /api/circuits` - Créer un circuit (admin)
- `PUT /api/circuits/:id` - Modifier un circuit (admin)
- `DELETE /api/circuits/:id` - Supprimer un circuit (admin)

#### Réservations
- `GET /api/bookings` - Lister les réservations (authentifié)
- `POST /api/bookings` - Créer une réservation (authentifié)
- `PUT /api/bookings/:id/status` - Mettre à jour le statut (admin)

#### Contact
- `POST /api/contact` - Envoyer un message de contact

## Sécurité

### JWT Authentication
- Les tokens JWT sont requis pour les endpoints protégés
- Les tokens expirent après 7 jours
- Les rôles: `admin` et `client`

### Rôles et Permissions
- **Admin**: Accès complet à tous les endpoints
- **Client**: Accès limité à ses propres réservations

### Rate Limiting
- Limité à 100 requêtes par 15 minutes par IP

## Dépannage

### Erreurs communes

#### "Database connection failed"
- Vérifiez que MySQL est en cours d'exécution
- Vérifiez les identifiants dans le fichier `.env`
- Assurez-vous que la base de données existe

#### "Access token required"
- Connectez-vous d'abord pour obtenir un token JWT
- Incluez le token dans l'en-tête Authorization: `Bearer TOKEN`

#### "Admin access required"
- Assurez-vous que l'utilisateur a le rôle `admin`
- Vérifiez le rôle dans la base de données

### Logs
Les erreurs sont affichées dans la console du serveur. Pour plus de détails, vérifiez les logs MySQL.

## Déploiement

### Production
1. Configurez `NODE_ENV=production` dans le fichier `.env`
2. Utilisez un gestionnaire de processus comme PM2
3. Configurez un reverse proxy (nginx/Apache)
4. Utilisez HTTPS en production

### Variables d'environnement de production
```env
NODE_ENV=production
DB_HOST=votre_host_mysql_production
DB_PASSWORD=votre_mot_de_passe_production
JWT_SECRET=votre_cle_secrete_production_tres_longue
```
