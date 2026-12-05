# Maths Prépa

Site de mathématiques pour les classes préparatoires (MPSI, PCSI, MP, PSI, PC) : cours rédigés, exercices corrigés, DS, colles, oraux, formulaire, révisions, olympiades, entretiens quant, hypothèse de Riemann et défi des intégrales.

Le site est entièrement statique (HTML, CSS et JavaScript, sans serveur ni base de données). La progression de chaque visiteur est enregistrée dans son navigateur.

## Publier sur GitHub Pages

1. Crée un dépôt sur GitHub (par exemple `maths-prepa`), public.
2. Envoie **le contenu de ce dossier** à la racine du dépôt : sur la page du dépôt, « Add file » puis « Upload files », glisse tous les fichiers (y compris `.nojekyll`), puis « Commit changes ».
   En ligne de commande :
   ```
   git init
   git add .
   git commit -m "Maths Prépa"
   git branch -M main
   git remote add origin https://github.com/TON-PSEUDO/maths-prepa.git
   git push -u origin main
   ```
3. Dans le dépôt : **Settings → Pages**, « Source : Deploy from a branch », branche `main`, dossier `/ (root)`, puis « Save ».
4. Après une ou deux minutes, le site est en ligne à l'adresse `https://TON-PSEUDO.github.io/maths-prepa/`.

Astuce : si le dépôt s'appelle exactement `TON-PSEUDO.github.io`, le site est servi directement à `https://TON-PSEUDO.github.io/`.

Le fichier `.nojekyll` est caché sur macOS et Linux : vérifie qu'il est bien envoyé (en ligne de commande, `git add .` le prend). Sans lui le site marche quand même ; il évite seulement un traitement inutile par GitHub.

## Contenu du dossier

| Fichier | Rôle |
|---|---|
| `index.html` | Site principal : cours, DS, colles, oraux, formulaire, réviser, comprendre, problème de la semaine, concours, progression, contact |
| `olympiades.html`, `quant.html`, `riemann.html` | Rubriques Olympiades, Entretiens quant, Hypothèse de Riemann |
| `integrales.html` | Défi des intégrales |
| `chapitres*.js`, `cours-mp.js` | Chapitres de cours |
| `ds.js`, `ds-1a.js` | DS corrigés |
| `colles*.js`, `oraux.js` | Exercices de colle et d'oral |
| `formulaire.js`, `flash.js`, `methodes.js`, `contrex.js`, `histoire.js`, `annales.js`, `ecoles.js`, `semaine.js` | Formulaire, flashcards, méthodes, contre-exemples, histoire, annales, écoles, problème de la semaine |
| `plus.js` | Code des rubriques Réviser, Comprendre, Semaine, Concours et Badges |
| `favicon.svg`, `404.html`, `.nojekyll` | Icône, page d'erreur, réglage GitHub Pages |

## Modifier le site

Le contenu est dans les fichiers `.js` (un objet JavaScript par chapitre, DS, colle…). Les formules s'écrivent en LaTeX entre `\(` et `\)` ; à l'intérieur, écrire `\lt` et `\gt` au lieu de `<` et `>`.

Pour voir le site sur ton ordinateur avant de publier, ouvre un terminal dans ce dossier et lance `python3 -m http.server`, puis va sur `http://localhost:8000`.

Le problème de la semaine contient 40 problèmes, à partir du 30 novembre 2026 : penser à en ajouter dans `semaine.js` avant fin août 2027.

## Différences avec la version claude.ai

La version hébergée sur claude.ai a une messagerie publique et des classements partagés entre joueurs, qui reposent sur une base de données. Sur GitHub Pages il n'y en a pas, donc :

- la page Contact propose d'écrire par mail ou sur Instagram (le formulaire prépare le mail) ;
- le problème de la semaine et le défi des intégrales affichent ton propre score, enregistré dans le navigateur, à la place du classement entre joueurs.

## Contact

- Mail : adamelmekkaoui01@gmail.com
- Instagram : [@adam_o_ne](https://www.instagram.com/adam_o_ne/)
