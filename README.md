# FoodDash — Plateforme de Livraison de Repas

Une plateforme complète de commande et livraison de repas construite avec **Laravel 13** (API) et **React 18** (frontend), déployée sur **XAMPP** avec **MySQL**.

---

## Stack Technique

| Couche | Technologie |
|---|---|
| Backend API | Laravel 13 + Sanctum |
| Frontend | React 18 + Vite 8 |
| Base de données | MySQL (via XAMPP) |
| Style | Tailwind CSS v4 |
| Routing | React Router DOM v6 |
| HTTP Client | Axios |

---

## Fonctionnalités

### Pour les Clients
- Parcourir les restaurants avec filtres par catégorie et tri
- Voir le menu détaillé de chaque restaurant
- Ajouter des plats au panier (gestion multi-quantité)
- Passer une commande avec adresse de livraison
- Suivre la commande en temps réel avec barre de progression (polling 10s)
- Code promo (`TUNISIA10` pour 10% de réduction)

### Pour les Gérants de Restaurant
- Dashboard dédié avec liste des commandes en temps réel (polling 15s)
- Accepter et faire progresser les commandes dans le pipeline de statut
- Gérer le menu : ajouter, modifier et supprimer des plats

### Pour les Livreurs
- Dashboard avec livraisons disponibles (statut `prete`)
- Accepter une course et la marquer comme livrée
- Statistiques de gains et note moyenne

---

## Installation

### Prérequis
- XAMPP (Apache + MySQL)
- PHP 8.2+
- Composer
- Node.js 18+

### 1. Cloner / Placer dans XAMPP

```bash
# Placez le projet dans C:\xampp\htdocs\myproject
```

### 2. Installer les dépendances PHP

```bash
composer install
```

### 3. Configurer l'environnement

```bash
cp .env.example .env
php artisan key:generate
```

Modifiez `.env` pour votre MySQL :
```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=food_delivery
DB_USERNAME=root
DB_PASSWORD=
```

### 4. Créer la base de données

Créez la base `food_delivery` dans phpMyAdmin ou MySQL, puis :

```bash
php artisan migrate:fresh --seed
```

### 5. Installer les dépendances Node et builder

```bash
npm install --legacy-peer-deps
npm run build
```

### 6. Lancer le serveur

Démarrez Apache via XAMPP, puis accédez à :
`http://localhost/myproject/public`

---

## Comptes de Démonstration

| Email | Mot de passe | Rôle |
|---|---|---|
| `client@fooddash.tn` | `password123` | Client |
| `resto@fooddash.tn` | `password123` | Gérant Restaurant |
| `livreur@fooddash.tn` | `password123` | Livreur |

---

## Architecture API

### Endpoints Publics
| Méthode | URL | Description |
|---|---|---|
| `GET` | `/api/restaurants` | Liste tous les restaurants ouverts |
| `GET` | `/api/restaurants/{id}` | Détails d'un restaurant avec menu |
| `GET` | `/api/restaurants/{id}/menus` | Menu d'un restaurant |

### Endpoints Authentifiés (Sanctum Bearer Token)
| Méthode | URL | Rôle | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | — | Inscription |
| `POST` | `/api/auth/login` | — | Connexion |
| `POST` | `/api/auth/logout` | Tous | Déconnexion |
| `GET` | `/api/auth/me` | Tous | Profil utilisateur |
| `POST` | `/api/commandes` | client | Passer une commande |
| `GET` | `/api/commandes/{id}` | Tous | Voir une commande |
| `PUT` | `/api/commandes/{id}/statut` | restaurant, livreur | Avancer le statut |
| `GET` | `/api/mes-commandes` | restaurant | Commandes du restaurant |
| `GET` | `/api/commandes-disponibles` | livreur | Livraisons disponibles |
| `POST` | `/api/menus` | restaurant | Créer un plat |
| `PUT` | `/api/menus/{id}` | restaurant | Modifier un plat |
| `DELETE` | `/api/menus/{id}` | restaurant | Supprimer un plat |
| `POST` | `/api/restaurants` | restaurant | Créer profil restaurant |

### Pipeline de Statut des Commandes

```
en_attente → acceptee → en_preparation → prete → en_livraison → livree
   ↑ Restaurant                                      ↑ Livreur
```

---

## Structure du Projet

```
myproject/
├── app/
│   ├── Http/
│   │   ├── Controllers/Api/     # AuthController, RestaurantController, MenuController, CommandeController
│   │   └── Middleware/          # CheckRole.php (role:client,restaurant,livreur)
│   └── Models/                  # User, Restaurant, Menu, Commande, CommandeItem
├── database/
│   ├── migrations/              # 5 tables + role migration
│   └── seeders/                 # 3 users + 4 restaurants + 21 menus
├── resources/js/
│   ├── api/axios.js             # Axios configuré avec intercepteur Bearer token
│   ├── context/AppContext.jsx   # Gestion auth + panier global
│   ├── pages/                   # Home, Restaurants, Restaurant, Panier, Suivi, Auth, Dashboards
│   └── components/              # Navbar, Footer
└── routes/api.php               # Toutes les routes API
```
