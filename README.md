# FloraDesk 🌱

**Gestion de pépinière & météo agricole**

FloraDesk est une application web front-end qui facilite la gestion quotidienne d'une pépinière. Elle remplace le suivi papier de l'inventaire par une interface dynamique permettant de gérer les plantes, de surveiller les stocks et de consulter les conditions météorologiques locales pour adapter leur entretien.

Projet individuel réalisé dans le cadre de la formation en développement web full-stack à **YouCode – UM6P, Youssoufia**.

## Fonctionnalités

- **Tableau de bord :** nombre de références, quantité totale en stock et valeur financière de l'inventaire en DH, calculés dynamiquement.
- **Gestion des plantes (CRUD) :** ajout, consultation, modification et suppression avec confirmation.
- **Stock critique :** alerte visuelle lorsque la quantité est inférieure ou égale à 5, avec indication de rupture à 0.
- **Recherche, filtrage et tri :** recherche par nom commun ou scientifique, filtre par catégorie, tri par nom, prix ou quantité.
- **Pagination dynamique :** 12 références par page, sans rechargement, compatible avec la recherche et les filtres.
- **Validation des formulaires :** contrôle en temps réel et à la soumission, expressions régulières, messages d'erreur sous les champs et image facultative avec placeholder.
- **Météo agricole :** consultation de la température, du vent, des précipitations et de l'humidité par ville, avec un conseil d'entretien adapté.
- **Gestion des états :** indicateurs de chargement, messages d'erreur et état vide lorsqu'aucune plante ne correspond à la recherche.
- **Persistance locale :** sauvegarde de l'inventaire dans `localStorage` après chaque modification.
- **Interface responsive :** mise en page conçue pour mobile, tablette et ordinateur, avec des attributs d'accessibilité.

## Technologies utilisées

| Technologie | Utilisation |
| --- | --- |
| HTML5 | Structure sémantique de l'interface |
| CSS3 & Tailwind CSS | Mise en page et responsive design |
| JavaScript Vanilla (ES6+) | Logique métier, DOM et événements |
| JSON & LocalStorage | Données initiales et persistance locale |
| Fetch API, async/await | Chargement des données et requêtes HTTP |
| Open-Meteo | Géocodage et données météorologiques |
| SweetAlert2 | Boîtes de dialogue et confirmations |
| Font Awesome | Icônes de l'interface |
| Git & GitHub | Gestion des versions |

## Installation et lancement

### Prérequis

- Un navigateur moderne (Chrome, Firefox, Brave ou Edge).
- Un serveur HTTP local, par exemple Live Server dans Visual Studio Code.
- Une connexion Internet pour les ressources CDN et les données météo.

### Étapes

1. Cloner le dépôt :

   ```bash
   git clone https://github.com/ahmed8elhaj/FloraDesk.git
   cd FloraDesk
   ```

2. Ouvrir le dossier dans Visual Studio Code :

   ```bash
   code .
   ```

3. Ouvrir `index.html` avec l'extension **Live Server** (clic droit → Open with Live Server).

   Il est également possible de lancer un serveur local avec Python, si installé :

   ```bash
   python -m http.server 8000
   ```

   Puis accéder à `http://localhost:8000`.

Aucune installation de dépendances npm ni clé API n'est nécessaire. Un serveur local est recommandé pour le chargement du JSON et des modules ES6 ; ne pas ouvrir directement le fichier avec `file://`.

## Structure du projet

```text
FloraDesk/
├── assets/
│   └── images/
├── css/
│   └── style.css
├── data/
│   └── plants.json
├── js/
│   ├── main.js               # Initialisation et événements
│   ├── ui.js                 # Création et mise à jour du DOM
│   ├── plants.js             # Opérations CRUD
│   ├── plants-api.js         # Chargement du JSON initial
│   ├── storage.js            # Gestion du localStorage
│   ├── validation.js         # Validation des formulaires
│   ├── filters.js            # Recherche, filtre et tri
│   ├── pagination.js         # Calcul des pages
│   ├── dashboard.js          # KPIs et conseils agricoles
│   ├── weather-api.js        # Requêtes météo et géocodage
│   └── weather-condition.js  # Correspondances et seuils météo
├── index.html
├── .gitignore
└── README.md
```

## Fonctionnement technique

Le projet utilise une architecture modulaire afin de séparer la logique métier, la persistance, les appels API et l'affichage.

- Au premier lancement, les plantes sont chargées depuis `data/plants.json` avec `fetch()` et enregistrées dans `localStorage`. Les lancements suivants utilisent l'inventaire sauvegardé.
- Après une opération CRUD, les données sont sauvegardées et le DOM ainsi que les KPIs sont actualisés sans rechargement.
- Les résultats passent successivement par la recherche, le filtrage, le tri, puis la pagination. Les KPIs restent calculés sur l'ensemble de l'inventaire.
- Les cartes et boutons sont créés dynamiquement avec `createElement()` et `append()`. La délégation d'événements permet de gérer les boutons dynamiques.
- Les méthodes `map()`, `filter()`, `find()`, `some()`, `reduce()`, `sort()` et `slice()` facilitent la manipulation des tableaux.
- Le widget météo transforme le nom de la ville en coordonnées géographiques, puis récupère les conditions actuelles. Les erreurs de requête sont traitées avec `try/catch`.

## Captures d'écran

<!-- Ajouter les captures réelles du projet dans docs/screenshots/ puis décommenter les lignes suivantes. -->

<!-- ![Tableau de bord FloraDesk](docs/screenshots/dashboard.png) -->
<!-- ![Inventaire des plantes](docs/screenshots/inventory.png) -->
<!-- ![Formulaire de gestion](docs/screenshots/form.png) -->
<!-- ![Version mobile](docs/screenshots/mobile.png) -->

## Scénarios de test

| Scénario | Résultat attendu |
| --- | --- |
| Ajouter Menthe Verte à 15 DH, quantité 8 | Mise à jour de l'inventaire et des KPIs |
| Modifier la quantité à 4 puis à 0 | Indication de stock critique puis rupture |
| Annuler puis confirmer une suppression | Conservation puis suppression de la référence |
| Saisir un nom vide, un prix négatif ou une quantité invalide | Message d'erreur et soumission bloquée |
| Rechercher `xyz123` | Affichage de l'état vide |
| Combiner catégorie, tri et pagination | Résultats cohérents sans rechargement |
| Changer de ville puis simuler une erreur réseau | Chargement, données météo ou message d'erreur |
| Actualiser la page | Conservation des modifications locales |
| Tester à 375, 768 et 1440 px et naviguer avec Tab | Interface adaptée et contrôles accessibles |

## API utilisée

- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) : recherche des coordonnées d'une ville.
- [Open-Meteo Weather Forecast API](https://open-meteo.com/en/docs) : récupération des conditions météorologiques actuelles.

## Limites et perspectives

FloraDesk fonctionne sans back-end ni base de données distante. Les données sont propres au navigateur et à l'origine du site ; elles ne sont pas automatiquement synchronisées entre plusieurs appareils. La météo dépend de la disponibilité du service externe.

Des évolutions possibles sont la sauvegarde de la dernière ville sélectionnée, l'export CSV et le suivi des arrosages.

## Auteur

**Ahmed Ait El Haj** — Étudiant en développement web full-stack à YouCode – UM6P.

- [GitHub](https://github.com/ahmed8elhaj)
- [LinkedIn](https://www.linkedin.com/in/ahmed-ait-el-haj/)
