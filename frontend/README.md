# BS Boutique CI - Site E-commerce

Un site e-commerce moderne inspiré de BSBoutiqueCI, construit avec Next.js, React et Tailwind CSS.

## 🚀 Fonctionnalités

### Pages principales (Site client)
- **Page d'accueil** : Hero banner, collections, produits vedettes, FAQ
- **Catalogue** : Grille de produits avec filtres et tri
- **Page produit** : Galerie d'images, détails, ajout au panier
- **Panier** : Gestion des articles, calcul des totaux
- **Contact** : Formulaire de contact et informations
- **Promotions** : Produits en promotion
- **Compte** : Connexion et création de compte

### Système d'administration
- **Tableau de bord** : Statistiques, aperçu des ventes, commandes récentes
- **Gestion des produits** : Ajout, modification, suppression, gestion du stock
- **Gestion des commandes** : Suivi, mise à jour des statuts, gestion des clients
- **Gestion des livraisons** : Suivi des expéditions, contact transporteurs
- **Gestion des clients** : Base de données clients, historique des achats
- **Statistiques** : Rapports de vente, analyses, graphiques
- **Paramètres** : Configuration du site, moyens de paiement

### Fonctionnalités techniques
- ✅ Design responsive (mobile, tablette, desktop)
- ✅ Gestion d'état globale avec Context API
- ✅ Panier persistant (localStorage)
- ✅ Filtres et tri des produits
- ✅ Galerie d'images interactive
- ✅ Formulaires validés
- ✅ Navigation fluide
- ✅ Charte graphique cohérente
- ✅ Interface d'administration complète
- ✅ Gestion des commandes et livraisons
- ✅ Système de notifications
- ✅ Tableaux de bord interactifs

## 🛠️ Technologies utilisées

- **Frontend** : Next.js 14, React 18, TypeScript
- **Styling** : Tailwind CSS
- **Icônes** : Lucide React
- **État global** : React Context API
- **Images** : Unsplash (pour les exemples)

## 📁 Structure du projet

```
src/
├── app/                    # Pages Next.js (App Router)
│   ├── catalogue/         # Page catalogue avec filtres
│   ├── produit/[id]/      # Page produit détaillée
│   ├── panier/           # Page panier
│   ├── contact/          # Page contact
│   ├── promotions/       # Page promotions
│   ├── compte/           # Page compte utilisateur
│   ├── globals.css       # Styles globaux
│   ├── layout.tsx        # Layout principal
│   └── page.tsx          # Page d'accueil
├── components/           # Composants réutilisables
│   ├── catalogue/        # Composants spécifiques au catalogue
│   ├── home/            # Composants de la page d'accueil
│   ├── layout/          # Navbar, Footer
│   └── ui/              # Composants UI génériques
├── contexts/            # Contextes React
│   └── CartContext.tsx  # Gestion du panier
└── data/               # Données simulées
    └── products.ts     # Produits de démonstration
```

## 🎨 Charte graphique

Inspirée de BSBoutiqueCI :
- **Couleurs principales** : Noir (#000000) et Blanc (#FFFFFF)
- **Couleurs d'accent** : Rose, bleu, vert pastels
- **Typographie** : Montserrat (titres), Poppins (texte)
- **Style** : Moderne, épuré, élégant
- **Boutons** : Noir avec texte blanc, coins arrondis

## 🚀 Installation et démarrage

1. **Cloner le projet**
```bash
git clone <url-du-repo>
cd site_e-commerce
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Démarrer le serveur de développement**
```bash
npm run dev
```

4. **Ouvrir dans le navigateur**
```
http://localhost:3000
```

## 📱 Pages disponibles

### Site client
- `/` - Page d'accueil
- `/catalogue` - Catalogue des produits
- `/catalogue?category=robes` - Filtrage par catégorie
- `/catalogue?search=robe` - Recherche de produits
- `/produit/[id]` - Page produit détaillée
- `/panier` - Panier d'achat
- `/contact` - Page contact
- `/promotions` - Produits en promotion
- `/compte` - Connexion/Création de compte

### Administration
- `/admin/login` - Connexion administrateur
- `/admin` - Tableau de bord (protégé)
- `/admin/produits` - Gestion des produits (protégé)
- `/admin/produits/ajouter` - Ajouter un produit (protégé)
- `/admin/produits/modifier/[id]` - Modifier un produit (protégé)
- `/admin/commandes` - Gestion des commandes (protégé)
- `/admin/livraisons` - Gestion des livraisons (protégé)
- `/admin/clients` - Gestion des clients (protégé)
- `/admin/statistiques` - Rapports et analyses (protégé)
- `/admin/parametres` - Configuration du site (protégé)

## 🛒 Fonctionnalités du panier

- Ajout/suppression de produits
- Modification des quantités
- Calcul automatique des totaux
- Livraison gratuite à partir de 25 000 CFA
- Persistance des données (localStorage)
- Gestion des tailles

## 🔍 Filtres et tri

**Filtres disponibles :**
- Disponibilité (En stock, En rupture, Tous)
- Fourchette de prix (0 - 50 000 CFA)
- Tailles (XS, S, M, L, XL)

**Options de tri :**
- Meilleures ventes
- Prix croissant/décroissant
- Ordre alphabétique
- Meilleur score

## 💳 Moyens de paiement

- Wave
- Orange Money
- MTN MoMo
- Carte bancaire
- Paiement à la livraison (Abidjan)

## 📞 Support

- **Email** : contact@bsboutiqueci.com
- **Téléphone** : +225 27 22 49 96 96
- **Adresse** : Abidjan, Côte d'Ivoire

## 🔐 Authentification

### Utilisateurs clients
- Connexion/Création de compte sur `/compte`
- Gestion des sessions avec localStorage
- Protection des routes utilisateur

### Administrateurs
- **Page de connexion** : `/admin/login`
- **Identifiants de démonstration** : 
  - Nom d'utilisateur : `admin`
  - Mot de passe : `admin123`
- **Protection complète** : Toutes les routes `/admin/*` sont protégées
- **Système de déconnexion** : Bouton déconnexion dans l'interface admin
- **Redirection automatique** : Vers `/admin/login` si non authentifié

## 🎯 Fonctionnalités à venir

- [ ] Authentification complète avec rôles
- [ ] Historique des commandes pour les clients
- [ ] Système de favoris
- [ ] Notifications push
- [ ] Mode sombre
- [ ] Internationalisation
- [ ] PWA (Progressive Web App)
- [ ] API REST complète
- [ ] Base de données réelle (PostgreSQL/MongoDB)
- [ ] Système de paiement intégré
- [ ] Gestion des retours et remboursements
- [ ] Système de commentaires et avis
- [ ] Gestion des promotions avancées
- [ ] Export de rapports (PDF, Excel)
- [ ] Intégration avec les réseaux sociaux

## 📄 Licence

Ce projet est créé à des fins éducatives et de démonstration.

---

**BS Boutique CI** - Votre boutique de mode en ligne en Côte d'Ivoire 🇨🇮 