# Portfolio — Ahamed Seidou

Portfolio personnel de développeur web full-stack, conçu et codé en **React** avec des animations **Motion** et un défilement fluide **Lenis**.

## Stack

- [React 19](https://react.dev) + [Vite](https://vite.dev)
- [Motion](https://motion.dev) : apparitions au défilement, titre animé lettre par lettre, parallaxe, barre de progression, navigation qui se masque au défilement
- [Lenis](https://lenis.darkroom.engineering) : défilement fluide
- CSS natif (variables, grid, flexbox), sans framework

Les animations respectent le réglage système « réduire les animations » (`prefers-reduced-motion`).

## Lancer le projet en local

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:5173

## Modifier le contenu

Tout le texte (profil, compétences, projets, parcours, contact) se trouve dans **`src/data.js`**.
Les couleurs et polices sont définies en haut de **`src/styles.css`** (variables `--bg`, `--accent`, etc.).

## Déployer sur Vercel

1. Pousser ce dossier sur un dépôt GitHub.
2. Sur [vercel.com](https://vercel.com) : **Add New → Project**, importer le dépôt.
3. Vercel détecte Vite automatiquement (build : `npm run build`, dossier : `dist`). Cliquer sur **Deploy**.

Chaque `git push` redéploie ensuite le site automatiquement.
