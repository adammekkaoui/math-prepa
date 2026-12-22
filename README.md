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

## Mettre à jour un site déjà en ligne

1. Décompresse le zip reçu.
2. Sur la page du dépôt : « Add file » puis « Upload files ».
3. Glisse **tous** les fichiers du dossier (les anciens sont remplacés, les nouveaux ajoutés), puis « Commit changes ».
4. Attends une ou deux minutes et recharge le site (Ctrl+Maj+R, ou Cmd+Maj+R sur Mac, pour éviter l'ancienne version en cache).

**Rien à supprimer à la main** : les anciens fichiers `ds*.js`, `colles*.js`, `oraux.js` et `annales.js` contenaient les corrigés en clair. Ils sont remplacés ici par des fichiers vides du même nom, qui écrasent les anciens. La progression des visiteurs est conservée.

GitHub accepte 100 fichiers par envoi dans le navigateur. L'archive `maths-prepa-github-envois.zip` range le site en dossiers `envoi-1`, `envoi-2`, etc. de moins de 100 fichiers : ouvre chaque dossier, glisse tout son contenu dans « Add file > Upload files » à la racine du dépôt, puis « Commit changes ». Avec GitHub Desktop ou `git`, le dossier complet part en une fois.

Astuce : si le dépôt s'appelle exactement `TON-PSEUDO.github.io`, le site est servi directement à `https://TON-PSEUDO.github.io/`.

Le fichier `.nojekyll` est caché sur macOS et Linux : vérifie qu'il est bien envoyé (en ligne de commande, `git add .` le prend). Sans lui le site marche quand même ; il évite seulement un traitement inutile par GitHub.

## Référencement Google (à faire une fois)

Le dossier contient de quoi apparaître dans Google : une page texte par chapitre dans `cours/` (par exemple `cours/series-entieres.html`), des titres et descriptions travaillés, une image de partage `og.png`, `sitemap.xml` et `robots.txt`.

1. Une fois le site en ligne, ouvre `sitemap.xml` et `robots.txt` sur GitHub (icône crayon) et remplace `https://TON-PSEUDO.github.io/maths-prepa/` par la vraie adresse du site, puis « Commit changes ». (Ou donne l'adresse à Claude : il la met partout, y compris dans les balises « canonical » et l'image de partage.)
2. Va sur [Google Search Console](https://search.google.com/search-console), ajoute la propriété « Préfixe de l'URL » avec l'adresse du site, valide avec la méthode « Balise HTML » (colle la balise dans `index.html`, juste après `<head>`), puis dans « Sitemaps » envoie `sitemap.xml`.
3. Google met en général quelques jours à quelques semaines pour indexer les pages. Partager le lien (Instagram, Discord de prépa…) accélère les choses.

## La monnaie : les intégrales (22 décembre 2026)

- **1 ∫ = l'unité du site.** Résoudre une intégrale rapporte de 2 à 40 ∫ ; à partir du palier 2 on paie une mise pour voir l'énoncé. Page `index.html#banque` : solde, barème, tarifs, intégrale du jour, relevé de compte.
- **Une intégrale ouvre chaque rubrique** (DS, colles, oraux, annales, sujets officiels, fiches, olympiades, quant, Riemann) et rapporte 3 ∫.
- **245 PDF en LaTeX**, au style copie double et signés Adam Mekkaoui, remplacent les textes affichés. Un sujet de DS, d'annales, d'oral ou de concours coûte 1 ∫, corrigé compris ; les colles, olympiades, quant et Riemann se débloquent PDF par PDF, de 1 à 5 ∫. Un lot « toute la rubrique » coûte 40 % de moins.
- **Les PDF s'ouvrent dans le navigateur**, dans un nouvel onglet. Sur les téléphones qui ne savent pas afficher un PDF, un lecteur intégré prend le relais (pdf.js, chargé depuis cdnjs).
- **Code cadeau** : une case de la banque crédite des ∫, une fois par code et par navigateur. Le code source ne contient que des empreintes, pas les codes en clair.
- **Carte de fidélité** : 5 ∫ offertes toutes les 10 intégrales encaissées.
- Tous les montants sont en haut de `monnaie.js`. Le solde vit dans le navigateur du visiteur. Le site n'a pas de serveur : quelqu'un qui connaît l'adresse exacte d'un PDF peut l'ouvrir sans payer.

## Nouveautés du 22 décembre 2026

- **Nouvelle interface « copie double »** sur tout le site : feuille à carreaux Seyès, titres à l'encre bleue, théorèmes encadrés et corrections au stylo rouge.
- **Animations** : le titre s'écrit au crayon, les cadres se tracent, la page se tourne quand on change de rubrique, un exercice fait est coché en rouge. Le bouton « Aa » permet de les couper, et elles s'arrêtent d'elles-mêmes si l'appareil demande moins de mouvement.
- Le contenu, la progression des visiteurs et les adresses des pages ne changent pas.

## Nouveautés du 19 décembre 2026

- **Sujets officiels et corrigés** (`index.html#sujets`, rubrique Concours) : 18 vrais sujets en PDF (Mines-Ponts PSI 2020, 2022, 2025 ; Centrale-Supélec PSI 2018, 2019, 2022, 2023 ; X-ENS PSI 2014 et 2017 à 2025 ; X-ENS PC 2022 et 2024), 14 corrigés commentés et 6 rapports de jury officiels, avec filtres par concours et filière et suivi « fait ».
- **Fiches résumé de cours** (`#fiches`, rubrique Réviser) : 17 fiches sur tout le programme de 2e année, en un recueil de 105 pages ou chapitre par chapitre. Elles se débloquent en résolvant une intégrale (réponse exacte ou décimale ; une mauvaise réponse affiche « T'es laaarge »).
- **Le chiffrement RSA** (`#rsa`, rubrique Comprendre) : l'idée, les outils d'arithmétique, l'algorithme, la preuve, deux exemples à la main, un laboratoire (génération de clés, Euclide étendu, exponentiation rapide, chiffrement et déchiffrement de mots), un défi « casse le message », la sécurité, le code Python et 5 exercices corrigés.
- Nouveaux fichiers : `annales-psi.js`, `rsa.js`, dossiers `pdf/annales-psi/` et `pdf/fiches/`.

## Nouveautés du 10 décembre 2026

- **Cartes à partager** : boutons « Partager sur Instagram » (intégrale résolue, défi du jour, profil, duel, badges, progression, flamme) qui fabriquent une image au format post ou story, avec le lien du site.
- **Duel d'intégrales** (`integrales.html#duel`) : on résout une intégrale tirée au sort, on envoie le lien ou le code, l'ami doit battre le temps. Marche sans serveur.
- **Saison mensuelle et classement par prépa** : visibles avec tous les joueurs sur la version en ligne de Claude ; ici, seuls tes propres points s'affichent (pas de base de données sur GitHub).
- **Flamme** : série de jours actifs sur l'accueil, avec rappel quotidien (fichier agenda `.ics` ou notification du navigateur).
- **Mode révision avant DS** (`#avant-ds`) et **correcteur de copie par IA** (`#correcteur`) : la correction par IA a besoin d'un serveur et ne marche que sur la version Claude ; ici, la page propose une auto-correction guidée.
- **Mode néon, sons et nouveaux secrets** dans le défi des intégrales (boutons ✦ et ♪ en haut, ou dans le profil sur téléphone).

## Contenu du dossier

| Fichier | Rôle |
|---|---|
| `index.html` | Site principal : cours, DS, colles, oraux, formulaire, réviser, comprendre, problème de la semaine, concours, progression, contact |
| `olympiades.html`, `quant.html`, `riemann.html` | Rubriques Olympiades, Entretiens quant, Hypothèse de Riemann |
| `integrales.html` | Défi des intégrales (260 intégrales et 30 exclusives) |
| `chapitres*.js`, `cours-mp.js`, `exos-plus.js` | Chapitres de cours et exercices supplémentaires |
| `catalogue.js` | Titres et nombre de pages des PDF |
| `monnaie.js`, `banque.js`, `banque-int.js` | La monnaie : règles, page Banque, intégrales |
| `formulaire.js`, `flash.js`, `methodes.js`, `contrex.js`, `histoire.js`, `ecoles.js`, `semaine.js` | Formulaire, flashcards, méthodes, contre-exemples, histoire, écoles, problème de la semaine |
| `plus.js` | Code des rubriques Réviser, Comprendre, Semaine, Concours et Badges |
| `boost.js` | Flamme, plan avant DS, correcteur, cartes à partager |
| `annales-psi.js`, `rsa.js` | Sujets officiels et fiches résumé, rubrique RSA |
| `pdf/` | DS, colles, oraux, annales, olympiades, quant et Riemann en PDF (énoncés et corrigés), formulaire, sujets officiels, corrigés, rapports de jury (`pdf/annales-psi/`), fiches résumé (`pdf/fiches/`) |
| `cours/` | Une page texte par chapitre, pour Google |
| `sitemap.xml`, `robots.txt`, `og.png` | Référencement et image de partage |
| `favicon.svg`, `404.html`, `.nojekyll` | Icône, page d'erreur, réglage GitHub Pages |

## Modifier le site

Le JavaScript de ce dossier est volontairement brouillé (illisible à l'œil) pour décourager la copie : les modifications se font dans les sources (dossier `site-maths`), puis on refabrique ce dossier. Ce brouillage est un frein, pas une protection : tout ce qu'un site affiche peut être récupéré par un visiteur motivé. Pour que le dossier complet ne soit pas téléchargeable d'un clic, le dépôt peut être privé (GitHub Pages sur dépôt privé demande un compte GitHub Pro).

Dans les sources, le contenu est dans les fichiers `.js` (un objet JavaScript par chapitre, DS, colle…). Les formules s'écrivent en LaTeX entre `\(` et `\)` ; à l'intérieur, écrire `\lt` et `\gt` au lieu de `<` et `>`.

Outils pour les visiteurs : la recherche (touche `/` ou Ctrl+K) fouille aussi le texte des cours, exercices, colles et DS ; le bouton « Imprimer ou PDF » d'un chapitre ou d'un DS donne une version papier propre ; la page Progression permet de sauvegarder sa progression dans un code ou un fichier et de la restaurer sur un autre appareil.

Pour voir le site sur ton ordinateur avant de publier, ouvre un terminal dans ce dossier et lance `python3 -m http.server`, puis va sur `http://localhost:8000`.

Le problème de la semaine contient 40 problèmes, à partir du 30 novembre 2026 : penser à en ajouter dans `semaine.js` avant fin août 2027.

## Différences avec la version claude.ai

La version hébergée sur claude.ai a une messagerie publique et des classements partagés entre joueurs, qui reposent sur une base de données. Sur GitHub Pages il n'y en a pas, donc :

- la page Contact propose d'écrire par mail ou sur Instagram (le formulaire prépare le mail) ;
- le problème de la semaine et le défi des intégrales affichent ton propre score, enregistré dans le navigateur, à la place du classement entre joueurs.

## Contact

- Mail : adamelmekkaoui01@gmail.com
- Instagram : [@adam_o_ne](https://www.instagram.com/adam_o_ne/)
