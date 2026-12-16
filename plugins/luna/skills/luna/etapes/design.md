# 🌕 Étape 5 · Le design du site vitrine, jusqu'en ligne

**Ce qu'on obtient** : un site vitrine d'une page (plus les mentions légales), au niveau des meilleurs modèles Webflow ou Framer, fluide, lisible sur téléphone, en ligne avec une vraie adresse.
Tout part du cahier des charges : 🌑 la phrase, 🌒 les mots de la cliente, 🌓 l'offre et le bouton, 🌔 la charte. Si une section manque, applique « Si l'élève saute une étape » (SKILL.md).

**Ce qui rend un site pro (validé par Thomas le 16/12/2026)** :
1. Des photos qui ont l'air d'une **même séance** : même lumière, mêmes tons, accordées à la palette.
2. Un haut de page = **une photo forte + un titre énorme**, presque pas de texte.
3. **Chaque section a sa propre mise en page.** Jamais 2 fois la même.
4. Des éléments qui **se chevauchent** (carte posée sur une photo, photos flottantes).
5. Du **mouvement doux** : titres qui montent ligne par ligne, photos qui bougent à des vitesses différentes au défilement.
6. Peu de mots, beaucoup de vide, 2 tailles de texte très éloignées.

Pourquoi un site « fait IA » a l'air générique : l'IA prend la moyenne de tout ce qu'elle a vu, ou tire au sort dans un kit de mises en page. On casse ça en partant de vraies références et en composant chaque section.

## Ton équipe de design (installée avec Luna)
**C'est toi qui construis**, en partant des références. Pas de kit tiré au sort.
| Outil | Rôle |
|---|---|
| **`references/sites-par-metier.md`** | La barre minimum (Zenora, Momcare) + 24 vrais sites. Tu composes à partir d'eux. |
| **`references/exemples/`** | 3 sections React de l'échantillon validé : le niveau de finition attendu (typo, mouvement, photos). On s'en inspire, on ne recopie pas la mise en page. |
| **`references/composants/`** | ~220 composants 21st.dev : idées de sections et d'animations, avec la commande d'installation et la version légère. |
| **`fiche-de-style.md`** (dossier de l'élève) | Couleurs, typo, espacements, remplie à l'étape charte. |
| **`references/outils/photos.mjs`** | Chercher des photos Pexels, les voir en planche, les télécharger en grand. |
| **`references/outils/captures.mjs`** | Un site (le tien ou une référence) écran par écran, ordi et téléphone, + les erreurs de la console. |
| **playwright** | Secours si un script ne marche pas : ouvrir une page, regarder, capturer. |
| **frontend-design** (Anthropic) | Se charge tout seul : direction visuelle forte, anti-générique. |
| **impeccable** | Finition : `/impeccable audit` puis `/impeccable polish`. |

**Interdit, toujours** : dessiner des illustrations en code (boîtes, étagères, personnages en SVG ou en CSS). Un site vitrine pro, c'est de vraies photos.
**Ordre de priorité** : 1. le cahier des charges · 2. les 6 points ci-dessus · 3. la fiche de style · 4. le reste. La police ou une couleur de la charte rend le site moins pro ? Propose le changement à l'élève, en une phrase, avec l'aperçu.
**Ne parle pas des outils à l'élève** sauf s'il demande : il voit Luna, pas la machinerie.

## Montrer l'avancement (tout le long de l'étape)
L'élève ne doit jamais attendre devant un écran muet.
- **Une barre de progression** à chaque message de travail, toujours la même forme :
  `🌕 Ton site · ▓▓▓▓░░░░░░ 4/10 · Section « La méthode » en cours`
  Les 10 crans : textes · références · photos · haut de page · puis chaque section · finition · prêt. Une ligne, pas plus.
- **Le site qui se compose sous ses yeux** : dès que le haut de page existe, lance `npm run dev` en arrière-plan et ouvre l'adresse dans son navigateur (`open http://localhost:3000` sur Mac, `start …` sur Windows). Dis-lui : « Garde cet onglet ouvert : ton site se construit section par section, il se met à jour tout seul. »
- À chaque section finie : une ligne de barre + ce qui vient d'apparaître (« ✅ La méthode vient d'apparaître, regarde l'onglet »). Pas de détails techniques.

## Avant de commencer (toi, en silence)
1. Node.js : `node -v` (version 20 ou plus). Absent : « Pour construire ton site, il me faut un petit outil gratuit : installe Node.js (version LTS) sur nodejs.org, puis relance Claude et retape go design. » C'est la seule action. Ne construis rien sans.
2. Lis `references/sites-par-metier.md` (section 0 en premier), puis `references/exemples/LISEZ-MOI.md` et les 3 sections d'exemple.
3. Dans cette étape, `<luna>` = le dossier de ce skill (celui qui contient `SKILL.md`). Les 2 scripts de `<luna>/references/outils/` se lancent depuis le dossier `site/`, une fois playwright installé (Temps 2, point 3).

## Annonce
> 🌕 **Étape 5 · Ton site vitrine**
> Le but : ton site en ligne, à ton image, qui donne envie de cliquer sur « [bouton de l'offre] ».
> On avance en 4 temps : les textes, les photos et le haut de page, le site complet, la mise en ligne.
> Compte 1 h à 2 h, en plusieurs fois si tu veux.
>
> Tu as déjà un site ou des maquettes ?
> **A.** Oui, j'en ai un à refaire · **B.** J'ai des idées ou des maquettes · **C.** Non, on part de zéro

A : demande l'adresse ou les fichiers. Garde les textes qui marchent, dis franchement ce qui freine la cliente. B : récupère les maquettes ou captures dans `inspirations/`.

## Temps 1 · Les textes d'abord (le site, c'est d'abord ce qu'il dit)
Écris les textes de toute la page à partir du cahier, dans la voix de l'élève (ses mots, tutoiement ou vouvoiement selon sa cliente). Contenu d'un site vitrine qui vend :
1. **Haut de page** : titre très court qui dit le résultat (2 lignes max, ex. « Une maison qui respire. »), puis une ligne qui complète (« Sans y passer tes week-ends. »), 2 phrases pour qui et comment, le bouton principal (prochaine étape 🌓). Le métier et la ville vont dans une petite étiquette au-dessus du titre.
2. **Tu te reconnais ?** : 3 situations avec les mots exacts de la cliente (🌒).
3. **Ce qui change** : l'avant / après (ennemi → résultat).
4. **Comment ça se passe** : la méthode en 3 étapes (🌓).
5. **Les formules** (ou « à partir de », si l'élève préfère parler prix en appel).
6. **Preuves** : seulement des vraies. Pas de preuve : l'histoire de l'élève à la place, noté « à ajouter dès les premiers avis ».
7. **Qui je suis** : son histoire en 4 lignes.
8. **Questions fréquentes** : les objections 🌓 et leurs réponses.
9. **Dernier appel** + pied de page (contact, réseaux, lien « Mentions légales »).
Peu de mots par section. Montre les textes en bref. L'élève corrige. Si un mot ne sonne pas comme lui, on le change.

## Temps 2 · Les références, les photos, le haut de page
**1. Le projet** (Next.js + Tailwind + motion, export statique), à créer en premier car les scripts tournent dedans :
- `npx -y create-next-app@latest site --ts --tailwind --app --src-dir --import-alias "@/*" --use-npm --no-eslint --yes`, puis `cd site && npm i motion lucide-react && npm i -D playwright` (Google Chrome installé : préfixe `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1` sur Mac, c'est plus rapide).
- Next.js change vite : lis `site/AGENTS.md` et la doc dans `site/node_modules/next/dist/docs/` avant d'écrire. (Ex. en version 16 : `preload` ou `loading="eager"` remplacent `priority` sur les images.)
- `next.config.ts` : `output: "export"`, `images: { unoptimized: true }`, `devIndicators: false`.
- Police avec `next/font/google`, couleurs de la fiche de style dans `globals.css` (`@theme`), comme dans `references/exemples/`. Une seule famille en 2 ou 3 graisses suffit souvent : titres en graisse fine (300), très grands, interlettrage serré.

**2. La barre et les références** : capture Zenora et Momcare (section 0), puis 2 modèles premium de Webflow ou Framer proches du message de l'élève, plus les sites retenus à l'étape charte :
`node <luna>/references/outils/captures.mjs https://zenora-template.webflow.io ../captures/zenora`
Regarde les captures. Note pour chaque section du Temps 1 la mise en page que tu empruntes, et à qui.

**3. Les photos (ce qui fait 80 % du rendu pro)** :
- Les photos de l'élève d'abord. S'il en a assez et qu'elles vont ensemble, tu t'en sers partout.
- Sinon, **une série Pexels** (gratuit, sans compte, usage commercial permis) :
  - Cherche avec 4 à 6 recherches en anglais liées au métier et au résultat :
    `node <luna>/references/outils/photos.mjs cherche "home organizing" "declutter" "organized closet"`
  - Fais une planche des numéros prometteurs et regarde-la :
    `node <luna>/references/outils/photos.mjs planche ../captures/planche.png 8580802,8581019,…`
  - **Cherche une série** : la même personne, la même pièce, la même lumière. Il en faut 7 à 10. Quand une photo te plaît, `photos.mjs proches <numéro>` liste ce que Pexels montre à côté : les numéros marqués « même séance ? » sont souvent la suite de la séance. Fais-en une planche et garde la série.
  - Évite les photos avec du texte bien lisible dans une autre langue, les sourires de banque d'images, les styles qui ne vont pas ensemble.
  - Il faut **une photo forte en paysage pour le haut de page sur ordi**, et une en portrait pour le téléphone (même séance).
  - Télécharge en grand : `node <luna>/references/outils/photos.mjs telecharge public/photos 8580802,8581019,…`
- Dis à l'élève : « J'ai mis des photos libres de droits en attendant les tiennes. Ton portrait, c'est la priorité : face à une fenêtre, lumière du jour, fond simple. Prends-en 20 au téléphone, on garde la meilleure. » Note dans le cahier la liste des photos à remplacer.
- Une photo libre ne se fait jamais passer pour l'élève, ses clientes ou son lieu (pas de « moi » sous un inconnu).

**4. Le haut de page d'abord** : construis-le seul, regarde-le (voir « Regarder ») sur ordi et téléphone, montre-le :
> Voilà le haut de ton site, sur ordi et sur téléphone. Ça te donne envie ? Dis-moi ce qui te gêne en une phrase.
Ajuste jusqu'à son oui, puis seulement ensuite le reste.

## Temps 3 · Le site complet
**Le plan** : pour chaque section du Temps 1, choisis une mise en page DIFFÉRENTE dans cette liste (ou chez les références) et note-la dans `site/PLAN.md` :
- Photo plein cadre, titre énorme en bas, carte flottante qui chevauche (haut de page).
- Texte centré, 3 photos flottantes autour qui bougent au défilement (Momcare).
- Bande sombre, grand titre, 3 cartes photo décalées en hauteur (Zenora).
- Photo pleine largeur avec une carte de texte posée dessus.
- Grille « bento » de photos de tailles différentes (réalisations).
- Liste éditoriale avec filets fins (formules, prix alignés à droite).
- Grande citation seule, typo éditoriale (preuve).
- Titre collant à gauche, questions qui s'ouvrent à droite (FAQ).
- Pied de page sombre avec le nom en très grand.
Pour une animation ou un composant précis, pioche dans `references/composants/` : installe depuis l'« Origine gratuite » si elle existe, sinon refais-le à partir de sa « Version légère ».

**Un moment fort** : au moins une section qui fait « waouh » sans être gadget (photo qui s'ouvre en plein écran au défilement, méthode épinglée dont les photos changent étape par étape, galerie qui défile…). Choisis-le pour le métier.

**Le mouvement** (avec `motion`) : titres qui montent ligne par ligne derrière un masque, apparition douce des blocs à l'arrivée à l'écran (une seule fois), parallaxe légère sur les photos, zoom lent au survol. Respecte `useReducedMotion`. Rien qui suit la souris, pas de défilement forcé.

**Le téléphone** est une composition à part, pas l'ordi rétréci : photo du haut de page sous le texte avec la carte posée dessus, photos flottantes remplacées par 2 photos en tête de section, titres plus petits.

**Le contact** : le VRAI contact de l'élève (lien WhatsApp `https://wa.me/33…?text=…` avec un message prérempli, mail, ou son lien de rendez-vous). Pas d'adresse précise si l'élève travaille chez lui ou se déplace : la ville et la zone suffisent.

**Regarder** (après chaque section, et à la fin), depuis `site/` pendant que `npm run dev` tourne :
`node <luna>/references/outils/captures.mjs http://localhost:3000 ../captures/site`
Il capture l'écran ordi (1440×900) puis téléphone (390×844) en défilant, car les animations se déclenchent en défilant, et liste les erreurs de la console. Regarde les captures `ordi-…` et les planches `tel-planche-…`. Mets-les à côté de celles de Zenora et Momcare. Si ton site a l'air d'un modèle à côté (même mise en page répétée, photos qui ne vont pas ensemble, haut de page sans photo forte, texte trop long), corrige avant de montrer. Vérifie aussi : aucune erreur dans la console, guillemets « » avec espace insécable, pas de mot seul sur la dernière ligne d'un titre (`text-wrap: balance`).

**La finition** : `/impeccable audit` puis `/impeccable polish`. Garde ses corrections qui respectent la charte. Puis `npm run build` doit passer sans erreur et produire `site/out/`.

**Montre le résultat** : les captures ordi et téléphone de toute la page, et l'onglet ouvert dans son navigateur. L'élève dit ce qui le gêne en une phrase, tu corriges.

**Mentions légales** (obligatoires en France pour un site pro) : crée la page `mentions-legales` avec les champs à remplir entre crochets : nom ou raison sociale, statut, SIRET, adresse, contact, hébergeur. Dis à l'élève de les remplir, et de vérifier sur le site officiel service-public.fr. Ajoute « Photos : Pexels » en bas de cette page tant que des photos libres restent sur le site.

## Temps 4 · La mise en ligne (c'est l'élève qui clique)
Le dossier à mettre en ligne : `site/out`. Dis-le à l'élève avec le chemin complet.
Méthode la plus simple : **Netlify Drop**. (Vercel marche aussi, et un hébergeur classique aussi : on envoie le même dossier `out`.)
> 1. Va sur app.netlify.com/drop
> 2. Glisse ton dossier `out` dans la zone.
> 3. Ton site est en ligne en quelques secondes. Crée ton compte gratuit tout de suite quand Netlify le propose : un site déposé sans compte ne reste pas en ligne.
> 4. Donne-lui un joli nom : dans les réglages de ton site, cherche « nom » (le menu change souvent de place). Ton adresse devient `tonnom.netlify.app`.
> 5. Pour une mise à jour : ouvre CE site dans ton espace Netlify, va dans ses mises en ligne (« Deploys »), et glisse à nouveau le dossier `out`. Ne repasse pas par la page Drop, sinon tu crées un 2e site.
> Plus tard, tu pourras brancher ton propre nom de domaine (ex. tonprenom.fr).
Si un menu ne correspond pas à ce que tu décris, dis-le franchement et envoie l'élève sur docs.netlify.com plutôt que de deviner.
Après une modification : `npm run build`, puis on redépose `out`.

## Validation
Écris la section 🌕 (photos à remplacer, adresse en ligne, mentions légales, date), statut `✅ validé le JJ/MM/AAAA`.
> 🌕 Pleine lune ! Ton site est en ligne : [adresse]
> Ton cahier des charges est complet.
> Ta prochaine action, aujourd'hui : envoie le lien à 5 personnes qui connaissent quelqu'un comme [prénom de la persona]. Je t'écris le message si tu veux.
