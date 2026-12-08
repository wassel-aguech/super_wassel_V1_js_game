# Super Wassel

Portail de 51 jeux HTML5 gratuits, en 2D et 3D, jouables directement dans le navigateur.

## Le site

- `index.html` : accueil, catalogue, catégories, recherche, filtres, favoris et jeux récents.
- `games-data.js` : source de vérité du catalogue.
- `covers/` : 51 covers au format 640 x 400.
- Les pages HTML à la racine et dans `super_wassel_V1_js_game/` : les 51 jeux.
- `super_wassel_V1_js_game/` : jeu Super Wassel.

## Nouveautés

- `lumen-link.html` : puzzle 2D, relie les paires de lumens sur douze niveaux.
- `nano-defense-2050.html` : tower defense 2D, douze vagues et trois types de tourelles.
- `neon-ascent-3d.html` : platformer 3D, grimpe la tour néon et collecte les noyaux.
- `cyber-hoops-3d.html` : basket 3D arcade, marque un maximum de paniers en 60 secondes.

## Lancer en local

Ouvrir `index.html` dans un navigateur, ou servir le dossier avec un serveur statique :

```bash
npx serve .
```

Le site ne nécessite ni build ni dépendance.

## Déploiement

Le site est statique et servi à la racine du domaine. `index.html` est la page d'accueil, `home.html` redirige vers celle-ci pour les anciens liens. Le domaine personnalisé est défini dans `CNAME` (`superwassel.live`).
