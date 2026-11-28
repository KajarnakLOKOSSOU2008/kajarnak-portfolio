# KAJARNAK — Portfolio v3 « Digital. Sans limites. »

Portfolio de **Lokossou Dossou Kajarnak** — AI Builder · Machine Learning · Full-Stack, depuis Cotonou, Bénin.
En ligne : https://kajarnaklokossou2008.github.io/kajarnak-portfolio/

## Fichiers
- `index.html` — tout le contenu : textes, projets, palmarès, contact
- `styles.css` — design system (couleurs et polices en tête, variables `:root`)
- `script.js` — interactions : curseur, canvas, animations, horloge Cotonou
- `favicon.svg` — icône
- `images/`, `Kajarnak_Resume.pdf` — assets réels (photo, captures, CV)

## Personnaliser (5 min)
1. **Textes / projets / palmarès** → sections commentées dans `index.html`
2. **Couleurs** → variables `--acid`, `--ink`, `--flame` en tête de `styles.css`
3. **Horloge** → timezone `Africa/Porto_Novo` dans `script.js`
4. **Stats** → attributs `data-count` dans `index.html`

## Déploiement
- **GitHub Pages** : automatique — chaque push sur `main` déclenche `.github/workflows/deploy.yml`
- **Vercel** : vercel.com/new → importer ce repo → Deploy (zéro config, framework « Other »)

Stack : HTML/CSS/JS vanilla · fonts Google (Syne, Space Grotesk, JetBrains Mono) · zéro dépendance.
