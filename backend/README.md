# Backend API - BS Boutique CI

API REST pour la gestion de la boutique en ligne BS Boutique CI.

## 🚀 Installation

```bash
# Installer les dépendances
npm install

# Créer le fichier .env à partir de .env.example
cp .env.example .env

# Démarrer le serveur en mode développement
npm run dev

# Démarrer le serveur en mode production
npm start
```

## 📋 Configuration

Créez un fichier `.env` à la racine du projet avec les variables suivantes :

```env
PORT=3001
NODE_ENV=development
JWT_SECRET=your-secret-key-change-in-production
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
```

## 🔌 Endpoints API

### Authentification

- `POST /api/auth/login` - Connexion admin
- `GET /api/auth/verify` - Vérifier le token

### Produits

- `GET /api/products` - Liste des produits (public)
  - Query params: `category`, `featured`, `search`
- `GET /api/products/:id` - Détails d'un produit (public)
- `POST /api/products` - Créer un produit (admin)
- `PUT /api/products/:id` - Mettre à jour un produit (admin)
- `DELETE /api/products/:id` - Supprimer un produit (admin)

### Commandes

- `GET /api/orders` - Liste des commandes (admin)
  - Query params: `status`, `limit`
- `GET /api/orders/:id` - Détails d'une commande (admin)
- `POST /api/orders` - Créer une commande (public)
- `PUT /api/orders/:id/status` - Mettre à jour le statut (admin)

### Clients

- `GET /api/clients` - Liste des clients (admin)
  - Query params: `status`, `limit`
- `GET /api/clients/:id` - Détails d'un client (admin)
- `PUT /api/clients/:id` - Mettre à jour un client (admin)

### Promotions

- `GET /api/promotions` - Liste des promotions (public)
  - Query param: `active=true` pour les promotions actives
- `GET /api/promotions/:id` - Détails d'une promotion (public)
- `POST /api/promotions` - Créer une promotion (admin)
- `PUT /api/promotions/:id` - Mettre à jour une promotion (admin)
- `DELETE /api/promotions/:id` - Supprimer une promotion (admin)

### Livraisons

- `GET /api/deliveries` - Liste des livraisons (admin)
  - Query params: `status`, `orderId`
- `GET /api/deliveries/:id` - Détails d'une livraison (admin)
- `POST /api/deliveries` - Créer une livraison (admin)
- `PUT /api/deliveries/:id/status` - Mettre à jour le statut (admin)

### Paramètres

- `GET /api/settings` - Récupérer les paramètres (public)
- `GET /api/settings/statistics` - Statistiques (admin)
- `PUT /api/settings` - Mettre à jour les paramètres (admin)

## 🔐 Authentification

Pour les routes protégées, inclure le token JWT dans le header :

```
Authorization: Bearer <token>
```

## 💾 Stockage des données

Les données sont stockées dans `data/store.json`. Ce fichier est créé automatiquement au premier démarrage avec des données d'exemple.

## 📝 Exemples de requêtes

### Connexion admin

```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

### Créer un produit (avec token)

```bash
curl -X POST http://localhost:3001/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "name": "Nouveau produit",
    "description": "Description du produit",
    "price": 15000,
    "category": "robes",
    "images": ["https://example.com/image.jpg"],
    "sizes": ["S", "M", "L"],
    "stock": 10,
    "featured": true
  }'
```

### Créer une commande

```bash
curl -X POST http://localhost:3001/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "Jean Dupont",
    "customerEmail": "jean@example.com",
    "customerPhone": "+225 07 12 34 56 78",
    "items": [
      {
        "productId": "1",
        "name": "Robe d'\''été légère",
        "price": 15000,
        "quantity": 1,
        "size": "M"
      }
    ],
    "total": 15000,
    "paymentMethod": "Wave",
    "address": "Abidjan, Cocody"
  }'
```

## 🛠️ Technologies utilisées

- **Express.js** - Framework web
- **JWT** - Authentification
- **CORS** - Gestion des requêtes cross-origin
- **UUID** - Génération d'IDs uniques

## 📦 Structure du projet

```
backend/
├── src/
│   ├── routes/          # Routes API
│   ├── middleware/      # Middleware (auth, etc.)
│   └── utils/           # Utilitaires (gestion des données)
├── data/                # Fichiers de données (créé automatiquement)
├── package.json
└── README.md
```

