# Super Wassel

Portail de 42 jeux HTML5 gratuits, en 2D et 3D, jouables directement dans le navigateur.

## Le site

- `home.html` : accueil, catalogue, catégories, recherche, filtres, favoris et jeux récents.
- `games-data.js` : source de vérité du catalogue.
- `covers/` : 42 covers au format 800 x 500.
- Les pages HTML à la racine et dans `super_wassel_V1_js_game/` : les 42 jeux.
- `super_wassel_V1_js_game/` : jeu Super Wassel.

## Lancer en local

Ouvrir `home.html` dans un navigateur, ou servir le dossier avec un serveur statique :

```bash
npx serve .
```

Le site ne nécessite ni build ni dépendance.

## Déploiement

Le site est statique. `index.html` redirige vers `home.html`, ce qui permet de servir le dossier tel quel sur GitHub Pages ou tout autre hébergement statique. Le domaine personnalisé est défini dans `CNAME`.
