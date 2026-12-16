# 🌕 Étape 5 · Le design du site vitrine, jusqu'en ligne

**Ce qu'on obtient** : un site vitrine d'une page (plus les mentions légales), cohérent, vivant, lisible sur téléphone, en ligne avec une vraie adresse.
Tout part du cahier des charges : 🌑 la phrase, 🌒 les mots de la cliente, 🌓 l'offre et le bouton, 🌔 la charte. Si une section manque, applique « Si l'élève saute une étape » (SKILL.md).

Pourquoi un site « fait IA » a l'air générique : l'IA prend la moyenne de tout ce qu'elle a vu (police Inter, dégradé violet, grand titre centré + 3 cartes, emojis en icônes). On casse ça avec 4 choses : un brief précis (le cahier), des références, une charte figée, et regarder le rendu à chaque étape.

## Ton équipe de design (installée avec Luna)
Tu es la cheffe de projet. Tu ne construis PAS le site toi-même à la main : tu le fais construire par **taste-skill**, le moteur fait pour des sites d'entreprise de niveau pro (vraies photos, mises en page éprouvées, contrôle dans un vrai navigateur). Toi, tu lui donnes le brief (le cahier des charges), tu fais respecter la charte, et tu montres le résultat à l'élève.
| Outil | Rôle |
|---|---|
| **taste-skill** (`design-taste-frontend`) | Construit le site : textes mis en page, photos, sections, mouvement, et son contrôle final (`gate.mjs`). |
| **frontend-design** (Anthropic) | Se charge tout seul : direction visuelle forte, anti-générique. |
| **impeccable** | Finition : `/impeccable audit` puis `/impeccable polish`. |
| **playwright** | Pour toi : ouvrir le site, regarder, montrer des captures à l'élève. |
| **ui-ux-pro-max** | Secours pour les règles UX. Il a besoin de Python : s'il ne marche pas, continue sans. |
| **`fiche-de-style.md`** (dossier de l'élève) | La bible du site, remplie à l'étape charte : couleurs, typo, espacements, composants. Lis-la avant chaque section. |
| **`references/sites-par-metier.md`** | 24 vrais sites premium : la grammaire de chaque métier, et une réserve de styles à composer (pas forcément ceux du métier de l'élève). |
| **`references/composants/`** | ~200 composants 21st.dev (haut de page, avis, tarifs, FAQ, animations…) : commande React + version légère + poids. 1-structure · 2-confiance-et-vente · 3-visuel-et-mouvement. |
| **styles.refero.design** | Des fiches de style complètes, à consulter pour un rendu juste (typo, rythme, imagerie). |

**Interdit, toujours** : dessiner des illustrations en code (boîtes, étagères, personnages, objets en SVG ou en CSS) pour un métier de service ou un lieu. Ça fait amateur. Un site vitrine pro, c'est de vraies photos.
**Ordre de priorité** : 1. le cahier des charges et la charte validée · 2. les règles de taste-skill · 3. le reste. Personne ne change la charte sans l'accord de l'élève.
**Ne parle pas des outils à l'élève** sauf s'il demande : il voit Luna, pas la machinerie.

## Choisir la techno (toi, en silence)
Tu décides selon le design et le métier, jamais selon la facilité. L'élève ne voit pas le code.
- **Version légère (HTML)** : site sobre, peu d'animations (artisan, petit lieu, praticien discret). Construit par taste-skill, tout dans `site/`.
- **Version React (Next.js + Tailwind + shadcn)** : dès qu'un composant ou une animation du catalogue apporte vraiment quelque chose (haut de page qui s'agrandit, avis qui défilent, galerie avec agrandissement, révélations au défilement…). Projet dans `site/`, export statique (`output: 'export'` dans `next.config`), donc le dossier `out/` se dépose n'importe où.
- Dans les deux cas : la fiche de style, les vraies photos, et les contrôles de taste-skill (`shoot.mjs`, `check.mjs`) sur le rendu.
- **Composants 21st.dev** : installe d'abord depuis la « Origine gratuite » quand elle existe (pas de limite). Sinon l'URL 21st.dev demande une clé : l'élève la crée sur 21st.dev/mcp, la copie, et tu la ranges toi-même en variable `API_KEY_21ST` (jamais dans un fichier ni dans le chat). Sans clé : refais le composant à partir de sa « Version légère », en React ou en HTML.
- Après installation : branche les couleurs et polices sur la fiche de style, remplace tous les textes, photos et chiffres d'exemple par du vrai. Un composant pas adapté se voit tout de suite.
- À éviter pour une petite entreprise : fonds néon animés, 3D qui tourne, défilement forcé « mou », effets qui suivent la souris, faux comptes à rebours.

## Avant de commencer (toi, en silence)
1. Vérifie Node.js : `node -v`. taste-skill demande la version 22 ou plus.
   Absent ou trop vieux : « Pour construire et vérifier ton site, il me faut un petit outil gratuit : installe Node.js (version LTS) sur nodejs.org, puis relance Claude et retape go design. » C'est la seule action. Ne construis rien sans.
2. Trouve le dossier de taste-skill : cherche `skills/taste-skill/scripts/start.mjs` dans `~/.claude/plugins` (sous Windows : `%USERPROFILE%\.claude\plugins`). Ce dossier, c'est `<skill>` dans ses consignes.
3. Lis son `SKILL.md` EN ENTIER, puis les fichiers qu'il demande de lire avant la première page. Tu suis sa méthode (section « The run ») étape par étape, avec les adaptations ci-dessous.

## Annonce
> 🌕 **Étape 5 · Ton site vitrine**
> Le but : ton site en ligne, à ton image, qui donne envie de cliquer sur « [bouton de l'offre] ».
> On avance en 4 temps : les textes, le haut de page, le site complet, la mise en ligne.
> Compte 1 h à 2 h, en plusieurs fois si tu veux.
>
> Tu as déjà un site ou des maquettes ?
> **A.** Oui, j'en ai un à refaire · **B.** J'ai des idées ou des maquettes · **C.** Non, on part de zéro

A : demande l'adresse ou les fichiers. Garde les textes qui marchent, dis franchement ce qui freine la cliente. B : récupère les maquettes ou captures dans `inspirations/`.

## Montrer l'avancement (tout le long de l'étape)
L'élève ne doit jamais attendre devant un écran muet.
- **Une barre de progression** à chaque message de travail, toujours la même forme :
  `🌕 Ton site · ▓▓▓▓░░░░░░ 4/10 · Section « Comment ça se passe » en cours`
  Les 10 crans : textes · photos · haut de page · puis chaque section du plan · finition · prêt. Une ligne, pas plus.
- **Le site qui se compose sous ses yeux** : dès que le haut de page existe, lance un aperçu local qui se recharge tout seul (version React : `npm run dev` ; version légère : `npx -y live-server site --port=5173 --no-browser`, en arrière-plan) et ouvre-le dans son navigateur (`open http://localhost:5173` sur Mac, `start …` sur Windows). Dis-lui : « Garde cet onglet ouvert : ton site se construit section par section, il se met à jour tout seul. »
- À chaque section finie : une ligne de barre + ce qui vient d'apparaître (« ✅ Les avis viennent d'apparaître, regarde l'onglet »). Pas de détails techniques.
- Une tâche longue (installation, construction) : lance-la en arrière-plan et donne la barre pendant ce temps.

## Temps 1 · Les textes d'abord (le site, c'est d'abord ce qu'il dit)
Écris les textes de toute la page à partir du cahier, dans la voix de l'élève (ses mots, tutoiement ou vouvoiement selon sa cliente), en respectant aussi les règles de texte de taste-skill (`copy.md`, `copy-voice.md`). Contenu d'un site vitrine qui vend :
1. **Haut de page** : le titre dit le résultat ET le métier pour la cliente (ex. « Home organiser à Angers : une maison qui respire, sans y passer tes week-ends »). Une ligne qui dit pour qui et comment. Le bouton principal (prochaine étape 🌓).
2. **Tu te reconnais ?** : 3 situations avec les mots exacts de la cliente (🌒).
3. **Ce qui change** : l'avant / après (ennemi → résultat).
4. **Comment ça se passe** : la méthode en 3 étapes (🌓).
5. **Les formules** (ou « à partir de », si l'élève préfère parler prix en appel).
6. **Preuves** : seulement des vraies. Pas de preuve : l'histoire de l'élève à la place, noté « à ajouter dès les premiers avis ».
7. **Qui je suis** : son histoire en 4 lignes.
8. **Questions fréquentes** : les objections 🌓 et leurs réponses.
9. **Dernier appel** + pied de page (contact, réseaux, lien « Mentions légales »).
Montre les textes en bref. L'élève corrige. Si un mot ne sonne pas comme lui, on le change.

## Temps 2 · Les photos et le haut de page
**Les photos** (c'est ce qui fait la différence entre un site amateur et un site pro) :
- Les photos de l'élève d'abord (emplacement noté dans la charte 🌔).
- Il n'en a pas, ou pas assez : prends des photos libres de droits (Unsplash, Pexels et autres banques gratuites) avec l'outil photos de taste-skill (`scripts/photos.mjs`, voir son `photos.md`). Choisis-les cohérentes entre elles (même lumière, même ambiance, le métier et la cliente de l'élève). Les crédits vont dans une ligne du pied de page.
- Dis à l'élève : « J'ai mis des photos libres de droits en attendant les tiennes. Ton portrait, c'est la priorité : face à une fenêtre, lumière du jour, fond simple. Prends-en 20 au téléphone, on garde la meilleure. » Note dans le cahier la liste des photos à remplacer.
- Une photo libre ne se fait jamais passer pour l'élève, ses clientes ou son lieu (pas de « moi » sous un inconnu).
- **Une seule séance photo, en apparence** : toutes les photos doivent avoir la même lumière et les mêmes tons, accordés à la palette. Cherche-les dans la même série ou chez le même photographe (Unsplash, Pexels). Sinon, applique le même étalonnage à toutes (filtre CSS ou léger voile de la couleur de la marque). Des photos de styles différents = site amateur, même si chaque photo est belle.
- Le haut de page a besoin d'UNE photo forte, avec une personne de préférence, assez grande pour tenir en plein cadre.

**La barre minimum** : ouvre d'abord les 2 sites de la section 0 de `references/sites-par-metier.md` (Zenora, Momcare). Le site de l'élève doit être au moins à ce niveau. Respecte leurs 6 points communs, surtout : une mise en page différente à chaque section, une section sombre, une photo pleine largeur, des éléments qui se chevauchent.

**Le plan de page** (avant de coder) : relis la grammaire du métier (`references/sites-par-metier.md`), les captures et la composition notées à l'étape charte. Le copywriting décide : chaque section sert le message, le composant suit. Pour chaque section du Temps 1, choisis 1 composant dans `references/composants/` (le bon pour ce métier et ces photos, jamais le même partout). Note le plan dans `site/PLAN.md` : section → composant → pourquoi.

**Le haut de page** :
- Construis dans le dossier `site/` (lance toutes les commandes de taste-skill depuis `site/`). Type de page : en général `service` (on engage l'élève) ou `place` (on vient chez lui : boutique, cabinet, atelier).
- Couleurs et polices : celles de la charte, passées par `start.mjs brand` (jamais une autre palette). Si la charte n'existe pas encore, prends la première palette et le premier duo que `start.mjs deal` propose pour son métier.
- Construis d'abord SEULEMENT le haut de page, prends la capture ordi (`shoot.mjs`, 1440) et téléphone (390), et montre-les :
> Voilà le haut de ton site, sur ordi et sur téléphone. Ça te donne envie ? Dis-moi ce qui te gêne en une phrase.
- Ajuste jusqu'à son oui, puis seulement ensuite le reste. (Pour toi : c'est rapide de refaire un haut de page, c'est long de refaire un site entier.)

## Temps 3 · Le site complet
- Suis la méthode de taste-skill jusqu'au bout : plan en écrans, construction section par section, contrôles (`copy-lint`, `consistency`, `check.mjs`, `shoot.mjs`, `perf`) puis `gate.mjs` jusqu'à `GATE: PASS` (3 tours maximum).
- Adaptations Moonstart :
  - Le contact est le VRAI contact de l'élève (lien WhatsApp `https://wa.me/33…`, mail, ou son lien de rendez-vous), pas un `.example`. Si le contrôle le signale, note la dérogation dans `.taste-skill/waivers.json` avec la raison « contact réel du client ».
  - Pas d'adresse précise si l'élève travaille chez lui ou se déplace : la ville et la zone suffisent.
  - Version légère : tout dans `site/` (page, `assets/`). Version React : `npm run build` doit passer sans erreur et produire `site/out/`. Aucun serveur à faire tourner dans les deux cas.
- Ensuite la finition : `/impeccable audit` puis `/impeccable polish` sur la page. Garde ses corrections qui respectent la charte, puis relance `gate.mjs`.
- Mentions légales : voir plus bas.

**Avant de montrer** : mets ta capture à côté de celles de Zenora et Momcare. Si ton site a l'air d'un modèle à côté (même cadre répété, photos qui ne vont pas ensemble, haut de page sans photo forte), corrige avant de le montrer.

**Montre le résultat** : les captures ordi et téléphone de toute la page, et ouvre le site dans son navigateur. L'élève dit ce qui le gêne en une phrase, tu corriges.

**Mentions légales** (obligatoires en France pour un site pro) : crée `site/mentions-legales.html` avec les champs à remplir entre crochets : nom ou raison sociale, statut, SIRET, adresse, contact, hébergeur (Netlify, Inc., adresse sur leur site). Dis à l'élève de les remplir, et de vérifier sur le site officiel service-public.fr.

## Temps 4 · La mise en ligne (c'est l'élève qui clique)
Le dossier à mettre en ligne : `site` (version légère) ou `site/out` (version React). Dis à l'élève lequel, avec le chemin complet.
Méthode la plus simple : **Netlify Drop**. (Vercel marche aussi, surtout si le projet est en React ; un hébergeur classique aussi : on envoie le même dossier.)
> 1. Va sur app.netlify.com/drop
> 2. Glisse ton dossier [nom du dossier] dans la zone.
> 3. Ton site est en ligne en quelques secondes. Crée ton compte gratuit tout de suite quand Netlify le propose : un site déposé sans compte ne reste pas en ligne.
> 4. Donne-lui un joli nom : dans les réglages de ton site, cherche « nom » (le menu change souvent de place). Ton adresse devient `tonnom.netlify.app`.
> 5. Pour une mise à jour : ouvre CE site dans ton espace Netlify, va dans ses mises en ligne (« Deploys »), et glisse à nouveau le dossier `site`. Ne repasse pas par la page Drop, sinon tu crées un 2e site.
> Plus tard, tu pourras brancher ton propre nom de domaine (ex. tonprenom.fr).
Si un menu ne correspond pas à ce que tu décris, dis-le franchement et envoie l'élève sur docs.netlify.com plutôt que de deviner.
Une fois en ligne : mets l'adresse complète dans `og:image` et redépose le dossier.

Garde le dossier `site` léger (moins de 50 Mo).

## Validation
Écris la section 🌕 (photos à remplacer, adresse en ligne, mentions légales, date), statut `✅ validé le JJ/MM/AAAA`.
> 🌕 Pleine lune ! Ton site est en ligne : [adresse]
> Ton cahier des charges est complet.
> Ta prochaine action, aujourd'hui : envoie le lien à 5 personnes qui connaissent quelqu'un comme [prénom de la persona]. Je t'écris le message si tu veux.
