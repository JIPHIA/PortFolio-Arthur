# Portfolio — Arthur Grulet

Portfolio professionnel statique pour présenter le parcours BTS SIO SISR (alternance EFS), les compétences et les activités mises en avant dans le cadre de la formation.

## Description

Site vitrine en une page : accueil, à propos (identité, contexte EFS, missions), compétences techniques et soft skills, projets / activités, expériences professionnelles, contact.

## Stack utilisée

- HTML5
- CSS3 (mise en page responsive, variables CSS, pas de préprocesseur)
- JavaScript **vanilla** (sans framework)
- Police **Poppins** via Google Fonts

Aucune dépendance npm, aucun backend, aucune base de données : déploiement possible sur n’importe quel hébergement de fichiers statiques.

## Lancer le projet en local

1. Cloner ou télécharger le dossier `portfolio-arthur`.
2. Ouvrir le fichier `index.html` dans un navigateur (double-clic ou glisser-déposer dans Chrome, Firefox, Edge, etc.).

Pour éviter certains blocages liés aux chemins relatifs, vous pouvez aussi servir le dossier avec un serveur HTTP minimal si besoin ; pour un site 100 % statique, l’ouverture directe de `index.html` suffit en général.

## Déploiement sur GitHub Pages

1. Créer un dépôt GitHub (par exemple `portfolio-arthur`).
2. Y pousser le contenu du dossier `portfolio-arthur` (à la racine du dépôt ou dans un sous-dossier selon votre choix).
3. Sur GitHub : **Settings** → **Pages**.
4. Sous **Build and deployment**, choisir la branche (souvent `main`) et le dossier racine `/` (ou `/docs` si vous placez les fichiers dans `docs/`).
5. Enregistrer. L’URL du site sera du type `https://<votre-compte>.github.io/<nom-du-depot>/`.

Après le premier déploiement, attendre une à quelques minutes pour la mise en ligne.

## Structure du projet

```
portfolio-arthur/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   └── img/
└── README.md
```

Vous pouvez ajouter une photo ou des visuels dans `assets/img/` et les référencer depuis `index.html` si besoin.

## Licence

Contenu personnel à usage de présentation (formation / entretiens).
