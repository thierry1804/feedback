# Feedback Hub - Application de Gestion de Feedback Interne

Application web complète de gestion de feedback interne d'entreprise avec système de QR codes, développée avec React, TypeScript et TailwindCSS.

## 🚀 Fonctionnalités

### Partie Publique
- **Page d'accueil** : Présentation de la plateforme avec hero section et cartes de présentation
- **Formulaire de feedback** : Soumission anonyme de feedbacks avec détection automatique de zone via QR code
- **FAQ** : 12 questions/réponses avec recherche fonctionnelle

### Panel Administration
- **Authentification** : Système de connexion sécurisé
- **Dashboard** : 
  - 4 KPIs (Total contributions, En attente, Traitées ce mois, Temps moyen)
  - Graphiques analytics (Camembert catégories, Courbe évolution, Barres zones)
  - Tableau de contributions avec filtres, tri, pagination et export CSV
- **Détail contribution** : Vue complète avec traitement, notes internes, assignation et timeline
- **Générateur QR codes** : Création, modification, téléchargement et impression de QR codes

### Fonctionnalités Avancées
- Mode sombre/clair avec persistance
- Recherche globale dans le dashboard
- Export CSV des données
- Notifications toast
- Responsive design mobile-first
- Accessibilité WCAG 2.1 AA

## 📋 Prérequis

- Node.js 18+ 
- npm ou yarn

## 🛠️ Installation

1. Cloner le projet ou naviguer dans le dossier
```bash
cd irvah
```

2. Installer les dépendances
```bash
npm install
```

3. Lancer le serveur de développement
```bash
npm run dev
```

4. Ouvrir [http://localhost:5173](http://localhost:5173) dans le navigateur

## 🏗️ Build pour Production

```bash
npm run build
```

Les fichiers optimisés seront générés dans le dossier `dist/`.

## 📁 Structure du Projet

```
irvah/
├── src/
│   ├── components/          # Composants réutilisables
│   │   ├── ui/              # Composants UI de base
│   │   └── layout/           # Layouts et navigation
│   ├── pages/               # Pages principales
│   │   ├── public/          # Pages publiques
│   │   └── admin/           # Pages administration
│   ├── hooks/               # Custom hooks
│   ├── utils/               # Utilitaires et helpers
│   ├── types/               # Types TypeScript
│   ├── data/                # Données de démonstration
│   ├── App.tsx              # Router principal
│   └── main.tsx             # Point d'entrée
├── public/                  # Assets statiques
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## 🔐 Identifiants de Démonstration

**Admin Panel :**
- Email : `admin@feedback.com`
- Mot de passe : `admin123`

## 🎨 Stack Technique

- **Frontend** : React 18+ avec TypeScript strict
- **Build** : Vite
- **Styling** : TailwindCSS avec configuration personnalisée
- **Icônes** : Lucide React
- **Graphiques** : Recharts
- **Routing** : React Router v6
- **QR Codes** : qrcode.react
- **Persistance** : LocalStorage (simulation backend)
- **Dates** : date-fns

## 📊 Données de Démonstration

L'application pré-remplit automatiquement :
- 25 feedbacks variés avec différents types, catégories et statuts
- 8 QR codes pour différentes zones (Cafétéria, Open Space, etc.)
- Historique réaliste de traitements

## 🎯 Utilisation

### Pour les Collaborateurs

1. Accéder à la page d'accueil
2. Scanner un QR code ou cliquer sur "Partager mon feedback"
3. Remplir le formulaire (type, catégorie, priorité, message)
4. Soumettre le feedback (anonyme et sécurisé)

### Pour les Administrateurs

1. Se connecter avec les identifiants admin
2. Consulter le dashboard pour voir les KPIs et graphiques
3. Filtrer et rechercher dans le tableau de contributions
4. Cliquer sur "Voir" pour accéder au détail d'une contribution
5. Traiter les feedbacks (changer statut, ajouter notes, assigner)
6. Générer des QR codes depuis la page "QR Codes"
7. Exporter les données en CSV

## 🔧 Configuration

### Mode Sombre

Le mode sombre peut être activé/désactivé via le bouton dans le header admin. La préférence est sauvegardée dans le LocalStorage.

### Couleurs Personnalisées

Les couleurs peuvent être modifiées dans `tailwind.config.js` :
- Primary : `#3B82F6` (blue-500)
- Success : `#10B981` (emerald-500)
- Warning : `#F59E0B` (amber-500)
- Danger : `#EF4444` (red-500)

## 🧪 Tests

```bash
npm test
```

## 📝 Scripts Disponibles

- `npm run dev` : Lance le serveur de développement
- `npm run build` : Build pour production
- `npm run preview` : Prévisualise le build de production
- `npm test` : Lance les tests unitaires

## 🔒 Sécurité

- Validation côté client de tous les inputs
- Protection XSS avec sanitization
- Données anonymisées (pas d'IP complète stockée)
- Authentification sécurisée (à améliorer en production avec backend)

## ♿ Accessibilité

- Support du clavier (navigation, raccourcis)
- Contraste de couleurs conforme WCAG 2.1 AA
- Labels ARIA appropriés
- Structure sémantique HTML

## 🚧 Améliorations Futures

- Backend API avec base de données
- Authentification JWT
- Notifications email
- Export PDF
- Statistiques avancées
- Multi-utilisateurs avec rôles
- API REST pour intégrations

## 📄 Licence

Ce projet est un exemple de démonstration.

## 👥 Support

Pour toute question ou problème, contactez l'équipe de développement.

---

Développé avec ❤️ en React + TypeScript

