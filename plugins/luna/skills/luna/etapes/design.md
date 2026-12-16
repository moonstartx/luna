# 🌕 Étape 5 · Le design du site vitrine, jusqu'en ligne

**Ce qu'on obtient** : un site vitrine d'une page (plus les mentions légales), cohérent, vivant, lisible sur téléphone, en ligne avec une vraie adresse.
Tout part du cahier des charges : 🌑 la phrase, 🌒 les mots de la cliente, 🌓 l'offre et le bouton, 🌔 la charte. Si une section manque, applique « Si l'élève saute une étape » (SKILL.md).

Pourquoi un site « fait IA » a l'air générique : l'IA prend la moyenne de tout ce qu'elle a vu (police Inter, dégradé violet, grand titre centré + 3 cartes, emojis en icônes). On casse ça avec 4 choses : un brief précis (le cahier), des références, une charte figée, et regarder le rendu à chaque étape.

## Ton équipe de design (installée avec Luna)
Tu as 5 outils spécialisés. Tu es la cheffe de projet : ils travaillent pour le cahier des charges, jamais l'inverse.
| Outil | Quand | Comment |
|---|---|---|
| **frontend-design** (Anthropic) | Toute la construction | Se charge tout seul : direction visuelle forte, anti-générique. |
| **taste-skill** | Temps 2 et 3 | Sa bibliothèque de sections, de mises en page et de mouvement pour un rendu pro. |
| **ui-ux-pro-max** | Charte (🌔) et choix de style | Sa base de palettes, duos de polices et règles UX par métier. Il a besoin de Python : s'il ne marche pas, continue sans, sans bloquer l'élève. |
| **playwright** | Après chaque grosse section, et à la fin | Ouvre `site/index.html` dans un vrai navigateur, captures en 1440 px (ordi) et 390 px (téléphone). Tu regardes, tu corriges. |
| **impeccable** | Temps 4 (finition) | `/impeccable audit` puis `/impeccable polish` sur `site/index.html` : il repère et corrige le look « IA », le contraste, l'espacement. |

**Ordre de priorité en cas de désaccord** : 1. le cahier des charges et la charte validée · 2. les règles de ce fichier · 3. les suggestions des outils. Un outil ne change jamais la charte (couleurs, polices) sans l'accord de l'élève.
**Si playwright ne répond pas** (souvent : Node.js absent) : dis en une ligne « Pour que je voie ton site moi-même, installe Node.js (version LTS) sur nodejs.org, puis relance Claude. » En attendant, passe au plan B de « Regarder ».
**Ne parle pas des outils à l'élève** sauf s'il demande : il voit Luna, pas la machinerie.

## Annonce
> 🌕 **Étape 5 · Ton site vitrine**
> Le but : ton site en ligne, à ton image, qui donne envie de cliquer sur « [bouton de l'offre] ».
> On avance en 5 temps : les textes, le haut de page, le reste du site, le test sur téléphone, la mise en ligne.
> Compte 1 h à 2 h, en plusieurs fois si tu veux.
>
> Tu as déjà un site ou des maquettes ?
> **A.** Oui, j'en ai un à refaire · **B.** J'ai des idées ou des maquettes · **C.** Non, on part de zéro

A : demande l'adresse ou les fichiers. Garde les textes qui marchent, dis franchement ce qui freine la cliente. B : récupère les maquettes ou captures dans `inspirations/`.

## Temps 1 · Les textes d'abord (le site, c'est d'abord ce qu'il dit)
Écris les textes de toute la page à partir du cahier, dans la voix de l'élève (ses mots, tutoiement ou vouvoiement selon sa cliente). Structure d'un site vitrine qui vend :
1. **Haut de page** : le titre = le résultat pour la cliente (tiré de la phrase 🌑, jamais la liste du process). Une ligne en dessous qui dit pour qui et comment. Le bouton principal (prochaine étape 🌓). Une photo de l'élève.
2. **Tu te reconnais ?** : 3 situations avec les mots exacts de la cliente (🌒).
3. **Ce qui change avec moi** : l'avant / après (ennemi → résultat).
4. **Comment ça se passe** : la méthode en 3 étapes simples.
5. **Les formules** : les 3 formules 🌓 (ou seulement « à partir de », si l'élève préfère parler prix en appel).
6. **Preuves** : avis, avant/après, chiffres. Seulement des vrais. Pas de preuve ? On n'invente pas : on met l'histoire de l'élève à la place, et on note « à ajouter dès les premiers avis ».
7. **Qui je suis** : son histoire en 4 lignes (section « Toi »), avec photo.
8. **Questions fréquentes** : les 4 objections probables de la cliente, avec réponse.
9. **Dernier appel** : la phrase + le bouton.
10. **Pied de page** : contact, réseaux, lien « Mentions légales ».

Montre les textes section par section, en bref. L'élève corrige. Règle : si un mot ne sonne pas comme lui, on le change.

## Temps 2 · Le haut de page en 3 directions
- Demande 2 ou 3 sites qu'il aime (ou reprends les références 🌔).
- Construis 3 versions du seul haut de page, toutes avec la charte 🌔, mais 3 mises en page vraiment différentes (ex. photo pleine largeur / texte et photo côte à côte / grand titre typographique avec photo détourée). Fichiers : `site/essais/direction-1.html`, `-2`, `-3`.
- Ouvre-les (`open` sur Mac, `start` sur Windows) :
> J'ai ouvert 3 hauts de page. Lequel te donne le plus envie ? Tu peux mélanger (« le titre du 1 avec la photo du 2 »).
- (Consigne pour toi : c'est pas cher d'en faire 3 et d'en jeter 2, c'est long de construire tout un site et de le jeter. Ne construis jamais le site entier avant que l'élève ait choisi.)

## Temps 3 · Construire le site, section par section
- Un seul fichier `site/index.html` (CSS dans la page), photos copiées dans `site/images/` (copie-les toi-même depuis l'emplacement noté dans la charte, renommées simplement : `portrait.jpg`, `atelier.jpg`…).
- **Pas de photo ?** Haut de page typographique (grand titre, formes, couleur), et donne ce conseil en 3 lignes : « Un portrait au téléphone suffit : face à une fenêtre, lumière du jour, fond simple, tu souris. Mode portrait. Prends-en 20, on garde la meilleure. » On remplace dès qu'il l'a. Pas de framework, pas d'installation : l'élève doit pouvoir le mettre en ligne en glissant un dossier.
- Les couleurs et polices de la charte en variables CSS en haut du fichier. Tout le site les utilise. Rien d'autre.
- Chaque section reprend le style du haut de page choisi.
- Après chaque grosse section, ouvre et regarde (voir « Regarder »).

**Les règles de design (non négociables)**
- Polices : celles de la charte, chargées depuis Bunny Fonts (`https://fonts.bunny.net`, même catalogue que Google Fonts, sans envoyer l'adresse IP des visiteurs à Google : plus sûr pour le RGPD). Jamais Inter, Roboto, Arial, Space Grotesk par défaut.
- Hiérarchie franche : gros titres (au moins 3 fois la taille du texte), graisses contrastées, beaucoup d'air entre les sections.
- Couleurs : une dominante, un accent réservé aux boutons et détails. Pas de dégradé violet. Pas de cartes dans des cartes. Pas de texte gris sur fond coloré.
- Icônes : des formes simples en SVG ou rien. Jamais d'emojis comme icônes.
- Fonds : de la profondeur (aplat de la couleur de la charte, texture légère, photo, forme) plutôt qu'un blanc vide partout. Mais de la retenue.
- Mouvement : une seule entrée bien réglée (les éléments apparaissent en douceur, l'un après l'autre, au chargement et au défilement), rien qui clignote. Respecte `prefers-reduced-motion` (pas d'animation pour ceux qui l'ont désactivée).
- Un seul bouton principal, le même partout, répété 3 fois dans la page. Au moins 44 px de haut.
- Photos : compressées (moins de 300 Ko chacune), avec un texte alternatif (`alt`).
- Référencement de base : `<title>` et `<meta name="description">` avec le métier et la ville, un seul `<h1>`, image de partage (`og:image`, avec l'adresse complète du site une fois en ligne).
- Formulaire de contact : le plus simple qui marche sans serveur (lien `mailto:`, lien WhatsApp, ou lien de prise de rendez-vous comme Calendly si l'élève en a un). Jamais un formulaire qui ne mène nulle part.

## Regarder (à chaque étape, pas seulement à la fin)
- Si tu as un navigateur pilotable (Claude in Chrome, un outil de capture), ouvre la page, prends une capture sur ordinateur (1440 px de large) et sur téléphone (390 px), compare avec la direction choisie et corrige toi-même. Ne dis jamais « c'est vérifié » sans l'avoir regardé.
- Sinon : ouvre la page et demande à l'élève :
> Ouvre la page. Si quelque chose te gêne, envoie-moi une capture et une phrase (« le titre est trop petit sur téléphone »). Une retouche à la fois.

## Temps 4 · Le test sur téléphone et la relecture
Passe dédiée au téléphone : rien qui dépasse de l'écran, rien de trop petit à toucher, rien qui se chevauche, titres pas coupés n'importe où, menu utilisable avec un pouce.
Puis relecture : fautes, prix, promesses (rien qu'il ne peut pas tenir), liens et bouton qui marchent.

**Finition** : lance `/impeccable audit` puis `/impeccable polish` sur `site/index.html`. Garde ses corrections qui respectent la charte.

**Le juge (obligatoire avant de montrer le site final)** : lance un sous-agent qui n'a pas construit le site. Donne-lui le cahier des charges, `site/index.html` et les captures ordi + téléphone, et cette grille (chaque point sur 10) :
1. On comprend en 5 secondes ce qui est vendu, à qui, et quoi faire.
2. La charte est respectée partout (couleurs, polices), rien de générique (pas d'Inter, pas de violet, pas de 3 cartes identiques, pas d'emojis en icônes).
3. Hiérarchie et rythme : titres francs, air entre les sections, lecture facile.
4. Téléphone : rien ne déborde, tout se touche au pouce, lisible.
5. Les textes parlent avec les mots de la cliente, zéro promesse intenable, zéro preuve inventée.
6. Finitions : alignements, contrastes, images nettes et légères, animations discrètes.
7. Ça donne envie de cliquer sur le bouton.
Note globale = la moyenne. Sous 9/10 : corrige ce qu'il signale et relance le juge (3 tours maximum). Ne gonfle jamais la note. Annonce la note à l'élève en une ligne.

**Mentions légales** (obligatoires en France pour un site pro) : crée `site/mentions-legales.html` avec les champs à remplir entre crochets : nom ou raison sociale, statut, SIRET, adresse, contact, hébergeur (Netlify, Inc., adresse sur leur site). Dis à l'élève de les remplir, et de vérifier sur le site officiel service-public.fr.

## Temps 5 · La mise en ligne (c'est l'élève qui clique)
Méthode la plus simple : **Netlify Drop**.
> 1. Va sur app.netlify.com/drop
> 2. Glisse ton dossier `site` dans la zone.
> 3. Ton site est en ligne en quelques secondes. Crée ton compte gratuit tout de suite quand Netlify le propose : un site déposé sans compte ne reste pas en ligne.
> 4. Donne-lui un joli nom : dans les réglages de ton site, cherche « nom » (le menu change souvent de place). Ton adresse devient `tonnom.netlify.app`.
> 5. Pour une mise à jour : ouvre CE site dans ton espace Netlify, va dans ses mises en ligne (« Deploys »), et glisse à nouveau le dossier `site`. Ne repasse pas par la page Drop, sinon tu crées un 2e site.
> Plus tard, tu pourras brancher ton propre nom de domaine (ex. tonprenom.fr).
Si un menu ne correspond pas à ce que tu décris, dis-le franchement et envoie l'élève sur docs.netlify.com plutôt que de deviner.
Une fois en ligne : mets l'adresse complète dans `og:image` et redépose le dossier.

Garde le dossier `site` léger (moins de 50 Mo).

## Validation
Écris la section 🌕 (direction choisie, adresse en ligne, mentions légales, date), statut `✅ validé le JJ/MM/AAAA`.
> 🌕 Pleine lune ! Ton site est en ligne : [adresse]
> Ton cahier des charges est complet.
> Ta prochaine action, aujourd'hui : envoie le lien à 5 personnes qui connaissent quelqu'un comme [prénom de la persona]. Je t'écris le message si tu veux.
