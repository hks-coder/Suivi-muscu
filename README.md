# 💪 Suivi Muscu

Application React de **suivi quotidien du déficit calorique et de l'entraînement**.  
Interface entièrement en français. Données stockées localement dans votre navigateur (localStorage).

---

## ✨ Fonctionnalités

### 📋 Saisie du jour
- **Poids** du jour en kg
- **Repas** (Matin, Déjeuner, Dîner, Collations) en texte libre
- **Estimation automatique** des calories et protéines à partir des mots-clés des repas *(indicatif)*
- **Calories et protéines totales** modifiables manuellement
- **Déficit estimé calculé automatiquement** : `Déficit = TDEE − Calories consommées`
  - Affiché en vert si positif (déficit réel), en rouge si négatif (surplus)
- **Sport du jour** (texte libre)
- **Exercices détaillés** :
  - Nom de l'exercice (ex : Pec Fly, Lat Pull, Arm Curl…)
  - Détails des séries (ex : `52 kg x 10, puis 59 kg x 10 / 10`)
  - Groupe musculaire (liste déroulante)
  - Feedback (ex : `✅ Bonne progression` / `⚠️ Ajuster la charge`)
- **Commentaire global** du jour

### 📅 Historique
- Tableau récapitulatif de toutes les journées enregistrées
- Modifier ou supprimer une journée existante

### 📈 Graphiques hebdomadaires (7 derniers jours)
- Courbe d'évolution du **poids**
- Barres de **calories journalières**
- Courbe du **déficit estimé**
- Courbe des **protéines**
- **Résumé de la semaine** : moyenne des calories, protéines, poids et variation de poids

### ⚙️ Paramètres
- **TDEE ajustable** (Dépense Énergétique Totale Journalière), 2 500 kcal par défaut
- Mise à jour immédiate du déficit du jour en cours

---

## 🚀 Installation et lancement

### Prérequis
- [Node.js](https://nodejs.org/) ≥ 18
- npm ≥ 8

### Installation

```bash
git clone https://github.com/hks-coder/Suivi-muscu.git
cd Suivi-muscu
npm install
```

### Lancement en développement

```bash
npm run dev
```

Ouvrez ensuite [http://localhost:5173](http://localhost:5173) dans votre navigateur.

### Build de production

```bash
npm run build
npm run preview
```

---

## 🛠️ Stack technique

| Outil | Rôle |
|---|---|
| [React 19](https://react.dev/) | UI |
| [Vite](https://vitejs.dev/) | Bundler / Dev server |
| [Recharts](https://recharts.org/) | Graphiques |
| localStorage | Persistance des données (sans backend) |

---

## ⚠️ Limites de l'estimation nutritionnelle

L'application propose une estimation **heuristique locale** des calories et protéines à partir du texte des repas. Cette estimation est **indicative et approximative**.

**Fonctionnement :**  
Le texte des repas est analysé pour détecter des mots-clés d'aliments courants (avoine, riz, poulet, œufs, lentilles, banane, skyr, whey, etc.) ainsi que des quantités numériques précédant ces mots.

**Limitations :**
- Les **portions sont supposées standard** si elles ne sont pas précisées dans le texte
- Les **plats composés** (plats cuisinés, sauces, assaisonnements) ne sont pas reconnus avec précision
- Les **marques commerciales** de produits ne sont pas reconnues
- L'estimation ne remplace pas une application de nutrition dédiée (MyFitnessPal, Cronometer…)
- Chaque aliment n'est compté **qu'une seule fois** par repas

**Recommandation :** utilisez l'estimation comme point de départ, puis **corrigez manuellement** les valeurs de calories et protéines totales si besoin.

---

## 📦 Structure du projet

```
src/
├── components/
│   ├── FormulaireJour.jsx   # Formulaire de saisie quotidienne
│   ├── Historique.jsx       # Tableau de l'historique
│   ├── Graphiques.jsx       # Graphiques hebdomadaires (Recharts)
│   └── Parametres.jsx       # Paramètres (TDEE)
├── utils/
│   ├── storage.js           # Lecture/écriture localStorage
│   └── nutrition.js         # Heuristique d'estimation calorique
├── App.jsx                  # Composant racine + navigation
├── index.css                # Styles globaux (thème sombre)
└── main.jsx                 # Point d'entrée React
```

---

## 📄 Licence

Usage personnel. Aucune donnée n'est envoyée vers un serveur externe — tout reste dans votre navigateur.
