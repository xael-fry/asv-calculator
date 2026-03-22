# 📊 Calculateur de Rendement - Assurance Actions

Application web pour calculer le rendement d'une assurance basée sur des actions avec des observations trimestrielles.

## 🎯 Fonctionnalités

### Gestion Multi-Actions
- ✅ Ajouter/supprimer plusieurs actions
- ✅ Navigation par onglets
- ✅ Noms personnalisables

### Récupération des Prix
- ✅ **API Automatique** : Via Alpha Vantage (limité)
- ✅ **Import CSV** : Depuis Yahoo Finance ou Google Finance
- ✅ **Saisie Manuelle** : Contrôle total

### Calculs
- ✅ Rendement moyen par action
- ✅ Rendement global du portefeuille
- ✅ Gain/perte en euros
- ✅ Détails par observation trimestrielle

## 📁 Structure du Projet

```
projet/
├── index.html          # Page HTML principale
├── styles.css          # Feuille de styles CSS
├── app.js              # Logique JavaScript
└── README.md           # Documentation
```

## 🚀 Installation

### Option 1 : Utilisation Locale
1. Téléchargez les 3 fichiers (index.html, styles.css, app.js)
2. Placez-les dans le même dossier
3. Ouvrez `index.html` dans votre navigateur

### Option 2 : Serveur Web
```bash
# Avec Python
python -m http.server 8000

# Avec Node.js
npx http-server

# Puis ouvrez http://localhost:8000
```

## 📖 Guide d'Utilisation

### 1. Ajouter une Action
- Cliquez sur "+ Ajouter une action"
- Nommez votre action (ex: "Apple", "Microsoft")

### 2. Remplir les Prix

#### Méthode A : API Automatique
1. Entrez le symbole boursier (ex: AAPL, IBM)
2. Cliquez "🔄 Récupérer les prix"
3. Les prix sont automatiquement remplis

**Limitations :**
- Clé API démo limitée à certains symboles (IBM, etc.)
- 25 requêtes/jour max
- Pour usage production, obtenez votre clé sur [alphavantage.co](https://www.alphavantage.co)

#### Méthode B : Import CSV (Recommandé)
1. Allez sur [Yahoo Finance](https://finance.yahoo.com)
2. Recherchez votre action
3. Onglet "Historical Data"
4. Téléchargez le CSV
5. Cliquez "📁 Importer un CSV"

**Format CSV attendu :**
```csv
Date,Prix
2024-06-15,150.25
2024-09-15,155.80
2024-12-15,148.90
```

#### Méthode C : Saisie Manuelle
- Remplissez directement les champs de prix

### 3. Calculer
- Cliquez sur "Calculer tous les rendements"
- Consultez les résultats détaillés

## 🧮 Formules de Calcul

### Rendement par Observation
```
Rendement (%) = ((Prix Observé - Prix Initial) / Prix Initial) × 100
```

### Rendement Moyen d'une Action
```
Rendement Moyen = Somme des Rendements / Nombre d'Observations
```

### Rendement du Portefeuille
```
Rendement Portefeuille = Moyenne des Rendements Moyens de toutes les Actions
```

### Gain/Perte Total
```
Gain/Perte (€) = (Rendement Moyen / 100) × Prix Initial
```

## 🔧 Configuration API

### Obtenir une Clé API Alpha Vantage

1. Créez un compte sur [alphavantage.co](https://www.alphavantage.co/support/#api-key)
2. Obtenez votre clé API gratuite
3. Dans `app.js`, ligne 330, remplacez :
```javascript
const API_KEY = 'demo'; // Remplacez par votre clé
```

### Symboles Boursiers

**Actions US (USD - $) :**
- Apple: `AAPL`
- Microsoft: `MSFT`
- Google: `GOOGL`
- Amazon: `AMZN`
- Tesla: `TSLA`
- Meta: `META`
- NVIDIA: `NVDA`

**Actions françaises (EUR - €) - Ajouter .PA :**
- LVMH: `MC.PA`
- TotalEnergies: `TTE.PA`
- L'Oréal: `OR.PA`
- Hermès: `RMS.PA`
- Air Liquide: `AI.PA`
- Sanofi: `SAN.PA`
- BNP Paribas: `BNP.PA`

**Gestion Multi-Devises :**
- 🇺🇸 Marché US : Prix en USD ($)
- 🇫🇷 Marché Paris : Prix en EUR (€)
- Les calculs de rendement sont effectués dans la devise du marché
- Chaque action peut avoir son propre marché/devise

## 🎨 Personnalisation

### Modifier les Couleurs
Dans `styles.css`, section "Variables" :
```css
/* Couleur principale */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Couleur de succès */
.positive { color: #51cf66; }

/* Couleur d'erreur */
.negative { color: #ff6b6b; }
```

### Modifier le Nombre d'Observations par Défaut
Dans `app.js`, fonction `addAction()` :
```javascript
// Modifier cette ligne (actuellement 4 observations = 1 an)
for (let i = 0; i < 4; i++) {
    addObservationToAction(actionId);
}
```

## 📱 Responsive Design

L'application est entièrement responsive et fonctionne sur :
- 💻 Desktop
- 📱 Mobile
- 📲 Tablette

## 🐛 Dépannage

### Les prix ne se chargent pas
- Vérifiez le symbole boursier
- Utilisez l'import CSV comme alternative
- Vérifiez votre connexion internet

### CORS Error
- Normal pour l'API Yahoo Finance
- Utilisez Alpha Vantage ou l'import CSV

### Format CSV non reconnu
- Assurez-vous d'avoir les colonnes : Date,Prix
- Format de date : YYYY-MM-DD
- Séparateur : virgule (,)

## 🔒 Sécurité & Confidentialité

- ✅ Aucune donnée envoyée à un serveur
- ✅ Tout fonctionne localement dans le navigateur
- ✅ Vos données restent privées

## 📝 License

Ce projet est open source et libre d'utilisation.

## 👨‍💻 Contribution

Les contributions sont les bienvenues !

### Pour contribuer :
1. Forkez le projet
2. Créez une branche (`git checkout -b feature/amelioration`)
3. Committez vos changements (`git commit -m 'Ajout fonctionnalité'`)
4. Pushez (`git push origin feature/amelioration`)
5. Ouvrez une Pull Request

## 📧 Contact

Pour toute question ou suggestion, n'hésitez pas à ouvrir une issue.

## 🙏 Remerciements

- API Alpha Vantage pour les données boursières
- Yahoo Finance pour les données historiques
- Icônes emoji pour l'interface

---

**Version :** 1.0.0  
**Dernière mise à jour :** Mars 2026
