# Composants · Structure de page

Source : 21st.dev, relevé du 16/12/2026. Chaque composant : version React (installée telle quelle) ou version légère en HTML simple.

Mode d'emploi pour Luna :
- Deux voies par composant : **Installer** (Next.js + React + Tailwind + shadcn, composant 21st.dev tel quel) ou **Version légère** (recette HTML/CSS/JS vanilla à recoder soi-même).
- Toutes les commandes d'installation 21st.dev exigent une clé : la mettre en variable d'environnement `API_KEY_21ST` et ajouter `?api_key=$API_KEY_21ST` à la fin de l'URL. Compte gratuit = nombre d'installations limité par jour. Ne jamais écrire la clé en clair.
- « Origine gratuite » = bibliothèque d'origine installable sans limite (à préférer quand elle existe).
- « À adapter » : toujours brancher couleurs (variables CSS `--primary`, `--background`, `--foreground`…) et polices sur la fiche de style du client. Remplacer toutes les images et textes de démo.
- Poids : léger = HTML/CSS, zéro ou une petite dépendance · moyen = motion / framer-motion · lourd = gsap, three, WebGL, vidéo, canvas.
- Tous les composants ci-dessous ont été vérifiés (page 21st.dev en ligne le 16/12/2026).

## Hero / haut de page (15)

- **Centered Hero with Image Fan** (felipemenezes098) · https://21st.dev/@felipemenezes098/components/hero-10
  - Rendu : titre serif centré avec mot surligné, 2 boutons, preuve sociale, puis 3 photos en éventail qui se chevauchent.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/felipemenezes098/hero-10"` · Dépendances : motion, react-wrap-balancer · À adapter : police serif du titre, couleur du surlignage, 3 photos du client.
  - Version légère : 3 `<img>` en `position:absolute` avec `rotate(-8deg / 0 / 8deg)` et `transform-origin: bottom center`, entrée en fondu décalé (`animation-delay`), `text-wrap: balance` sur le titre.
  - Poids : moyen
  - Idéal pour : coach, bien-être, photographe, créateur qui a 3 belles photos.

- **Split Hero With Image Cards** (felipemenezes098) · https://21st.dev/@felipemenezes098/components/hero-08
  - Rendu : titre serif + avatars de clients à gauche, deux cartes photo à droite avec texte posé dessus et bouton.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/felipemenezes098/hero-08"` · Dépendances : motion, react-wrap-balancer · À adapter : textes des cartes = 2 offres ou 2 services phares.
  - Version légère : `display:grid; grid-template-columns:1fr 1fr`, cartes en `position:relative` avec dégradé `linear-gradient(to top, #000a, transparent)` sous le texte, pile d'avatars avec `margin-left:-12px`.
  - Poids : moyen
  - Idéal pour : consultant, coach avec 2 offres, salon (soin visage / corps).

- **Editorial Collage Hero** (felipemenezes098) · https://21st.dev/@felipemenezes098/components/hero-04
  - Rendu : deux colonnes, titre serif et boutons à gauche, collage de deux photos superposées sur un fond lavé à droite.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/felipemenezes098/hero-04"` · Dépendances : motion, react-wrap-balancer · À adapter : couleur du lavis de fond = couleur douce de la marque.
  - Version légère : grille 2 colonnes, 2 images en `position:absolute` décalées (une `top:0;right:0`, l'autre `bottom:0;left:10%`) avec ombre, fond `radial-gradient` pâle.
  - Poids : moyen
  - Idéal pour : artisan d'art, décoratrice, fleuriste, boutique créatrice.

- **Editorial Hero** (felipemenezes098) · https://21st.dev/@felipemenezes098/components/hero-05
  - Rendu : accroche à gauche, gros titre aligné à droite, puis une image pleine largeur en dessous.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/felipemenezes098/hero-05"` · Dépendances : motion, react-wrap-balancer · À adapter : ratio de l'image (16/7 sur ordi, 4/5 sur mobile).
  - Version légère : grille `1fr 2fr` pour le texte, puis `<img>` avec `aspect-ratio` + `object-fit:cover`, fondu à l'entrée via IntersectionObserver.
  - Poids : léger
  - Idéal pour : architecte, photographe, restaurant, look magazine.

- **Responsive Hero Banner** (Saifullah Channa) · https://21st.dev/@sensewood8/components/responsive-hero-banner
  - Rendu : photo plein écran, barre de menu en verre dépoli, badge animé, titre serif, 2 boutons, logos partenaires.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/sensewood8/responsive-hero-banner"` · Dépendances : aucune · À adapter : photo de fond, voile sombre selon contraste, logos = labels / certifications.
  - Version légère : `min-height:100svh` + `background:url() center/cover`, voile `::before` noir 40 %, nav en `backdrop-filter: blur(12px)`, entrée `@keyframes` fade + translateY.
  - Poids : léger
  - Idéal pour : gîte, restaurant, artisan du bâtiment, paysagiste, tout métier avec une photo forte.

- **Minimal Centered Hero** (ln-dev7) · https://21st.dev/@ln-dev7/components/hero-24
  - Rendu : sur-titre, très gros titre serré, sous-titre, bouton pilule. Zéro décor.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ln-dev7/hero-24"` · Dépendances : lucide-react · À adapter : la police du titre fait tout, choisir une police à caractère.
  - Version légère : section centrée, titre `font-size: clamp(2.5rem, 7vw, 6rem); letter-spacing:-0.03em; text-wrap:balance`, bouton `border-radius:999px`.
  - Poids : léger
  - Idéal pour : consultant, avocat, coach haut de gamme, typographique pur.

- **Hero with group of images, text and two buttons** (Tommy Jepsen) · https://21st.dev/@tommyjepsen/components/hero-with-group-of-images-text-and-two-buttons
  - Rendu : texte + 2 boutons à gauche, mosaïque de 4 photos à droite.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/tommyjepsen/hero-with-group-of-images-text-and-two-buttons"` · Dépendances : lucide-react · À adapter : 4 photos de réalisations.
  - Version légère : `grid-template-columns:1fr 1fr` puis grille 2×2 d'images `aspect-ratio:1; object-fit:cover; border-radius`.
  - Poids : léger
  - Idéal pour : artisan (avant/après, chantiers), traiteur, boutique.

- **Scroll media expansion hero** (arunachalam) · https://21st.dev/@arunachalam/components/scroll-expansion-hero
  - Rendu : une petite vidéo ou image au centre qui grandit jusqu'au plein écran pendant le scroll, le titre s'écarte.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/arunachalam/scroll-expansion-hero"` · Dépendances : next, framer-motion · À adapter : média (vidéo courte muette), titre en deux mots qui s'écartent.
  - Version légère : section haute (`200vh`) avec enfant `position:sticky; top:0`, `animation-timeline: view()` qui passe `clip-path: inset(30% 25% round 24px)` à `inset(0)` ; repli JS : progression du scroll → variable CSS.
  - Poids : moyen
  - Idéal pour : gîte, salle de sport, studio de yoga, lieu à faire visiter.

- **Video Scroll Hero** (isaiahbjork) · https://21st.dev/@isaiahbjork/components/video-scroll-hero
  - Rendu : la vidéo démarre à 25 % de sa taille, fixée au centre, et s'agrandit jusqu'au plein écran en scrollant.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/isaiahbjork/video-scroll-hero"` · Dépendances : framer-motion · À adapter : vidéo compressée (mp4 + poster), titre au-dessus.
  - Version légère : `<video autoplay muted loop playsinline>` dans un conteneur sticky, `scale` piloté par `animation-timeline: scroll()` de 0.25 à 1.
  - Poids : lourd (vidéo)
  - Idéal pour : artisan filmé à l'atelier, chef, salle de sport, événementiel.

- **Scroll-Triggered Video Hero** (daiwiikharihar) · https://21st.dev/@daiwiikharihar/components/scroll-triggered-video-hero
  - Rendu : plusieurs vidéos « chapitres » qui se relaient en fondu selon le scroll, avec texte et barre de progression synchronisés.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/daiwiikharihar/scroll-triggered-video-hero"` · Dépendances : lucide-react, framer-motion · À adapter : 3 vidéos max, un texte court par chapitre.
  - Version légère : vidéos empilées en `position:absolute` dans un bloc sticky, IntersectionObserver sur 3 marqueurs invisibles qui change la classe `.active` (`opacity` en transition).
  - Poids : lourd (vidéo)
  - Idéal pour : raconter un savoir-faire en 3 étapes (boulanger, ébéniste, brasseur).

- **Zoom Parallax** (shaban) · https://21st.dev/@shaban/components/zoom-parallax
  - Rendu : un groupe de photos qui zooment à des vitesses différentes au scroll, effet de profondeur ciné.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/shaban/zoom-parallax"` · Dépendances : framer-motion · À adapter : 5 à 7 photos d'ambiance.
  - Version légère : conteneur sticky `300vh`, chaque image avec `animation-timeline: scroll()` et un `scale` de fin différent (4, 5, 6, 8, 9).
  - Poids : moyen
  - Idéal pour : photographe, wedding planner, gîte, créatif.

- **Spotlight Reveal Hero** (systra-tools) · https://21st.dev/@systra-tools/components/spotlight-reveal-hero
  - Rendu : une image cachée se révèle dans un rond de lumière qui suit la souris (et bouge seul), titre qui arrive mot par mot.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/systra-tools/spotlight-reveal-hero"` · Dépendances : framer-motion · À adapter : 2 images (dessous sombre / dessus révélé). Origine : https://systra.tools (6 premières sections gratuites par catégorie).
  - Version légère : image du dessus avec `mask-image: radial-gradient(circle 180px at var(--x) var(--y), #000 60%, transparent)`, `pointermove` met à jour `--x/--y`.
  - Poids : moyen
  - Idéal pour : créatif, tatoueur, studio photo, effet « waouh » sobre.

- **Orbit Hero** (floo.design) · https://21st.dev/@floodesign/components/orbit-cards-hero
  - Rendu : titre serif éditorial, portrait au centre entouré d'un anneau 3D de cartes en verre et photos qui tourne lentement.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/floodesign/orbit-cards-hero"` · Dépendances : aucune · À adapter : portrait du fondateur, cartes = résultats clients. Origine : https://floo.design
  - Version légère : cartes placées en `transform: rotateY(n*36deg) translateZ(320px)` dans un parent `transform-style: preserve-3d` animé `rotateY(360deg)` en boucle lente.
  - Poids : moyen
  - Idéal pour : coach, consultant, thérapeute qui met sa personne au centre.

- **Casa Sol** (automateflows) · https://21st.dev/@automateflows/components/casa-sol
  - Rendu : villa au pied d'une montagne, le scroll fait passer de l'après-midi à la nuit, les lumières de la maison s'allument.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/automateflows/casa-sol"` · Dépendances : gsap · À adapter : photos jour/nuit du lieu réel.
  - Version légère : 2 photos superposées (jour / nuit) dans un bloc sticky, `opacity` de la nuit liée au scroll (`animation-timeline: view()`), dégradé de ciel en `background` animé.
  - Poids : lourd
  - Idéal pour : gîte, chambre d'hôtes, location saisonnière, immobilier.

- **Product Rail Gallery** (dhxwhy) · https://21st.dev/@dhxwhy/components/product-rail-gallery
  - Rendu : vêtements sur cintres accrochés à un portant, ils pivotent vers le visiteur au survol et glissent le long de la tringle.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/dhxwhy/product-rail-gallery"` · Dépendances : aucune · À adapter : photos détourées des produits (PNG fond transparent).
  - Version légère : rangée `overflow-x:auto; scroll-snap-type:x`, chaque article `transform-origin: top center` avec `rotateY(25deg)` qui revient à 0 au `:hover`.
  - Poids : moyen
  - Idéal pour : boutique de vêtements, friperie, créatrice textile.

## Navigation / menu (6)

- **Classic Header with Sheet Menu** (ln-dev7) · https://21st.dev/@ln-dev7/components/header-17
  - Rendu : en-tête avec liens centrés, lien discret + bouton pilule à droite ; sur mobile, menu qui glisse du côté.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ln-dev7/header-17"` · Dépendances : lucide-react · À adapter : bouton = « Réserver » ou « Appeler ».
  - Version légère : `<dialog>` pour le menu mobile (`showModal()`), `dialog[open]{translate:0}` depuis `translate:100%`, `::backdrop` flouté.
  - Poids : léger
  - Idéal pour : base par défaut de tout site vitrine.

- **Scroll Direction: Hide Header** (Motion) · https://21st.dev/@motiondotdev/components/motion-scroll-hide-header
  - Rendu : en-tête collant qui se cache en descendant et revient dès qu'on remonte.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/motiondotdev/motion-scroll-hide-header"` · Dépendances : motion · À adapter : hauteur et fond. Origine : https://motion.dev
  - Version légère : `position:sticky`, écouteur `scroll` passif qui compare `scrollY` à la valeur précédente et bascule `.hidden{transform:translateY(-100%)}`.
  - Poids : léger
  - Idéal pour : pages longues (restaurant avec carte, coach avec long tunnel).

- **Resizable Navbar** (Aceternity UI) · https://21st.dev/@manuarora700/components/resizable-navbar
  - Rendu : barre pleine largeur qui se rétracte en pilule flottante centrée quand on scrolle, menu mobile inclus.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/manuarora700/resizable-navbar"` · Dépendances : motion, @tabler/icons-react · À adapter : fond pilule (blanc translucide ou couleur marque). Origine gratuite : https://ui.aceternity.com/components/resizable-navbar
  - Version légère : `scrollY > 80` ajoute `.compact` qui passe `max-width:100%` à `max-width:720px`, `border-radius:999px`, `backdrop-filter:blur()`, le tout en `transition`.
  - Poids : moyen
  - Idéal pour : coach, studio, consultant, look moderne premium.

- **Tubelight Navbar** (ayushmxxn) · https://21st.dev/@ayushmxxn/components/tubelight-navbar
  - Rendu : pilule de liens avec un indicateur lumineux qui glisse sous l'onglet actif ; icônes sur mobile.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ayushmxxn/tubelight-navbar"` · Dépendances : lucide-react, framer-motion · À adapter : couleur de la lueur = couleur primaire.
  - Version légère : un `<span>` indicateur en `position:absolute` dont `left/width` suivent le lien actif (JS au clic ou IntersectionObserver des sections), lueur `box-shadow` + `filter:blur`.
  - Poids : moyen
  - Idéal pour : site une page (one-page) avec ancres, bien-être, studio.

- **Liquid Morph Floating Menu** (aayush-duhan) · https://21st.dev/@aayush-duhan/components/liquid-morph-floating-menu
  - Rendu : pilule flottante qui s'ouvre en grand menu sombre avec transition organique, lettres qui roulent au survol.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/aayush-duhan/liquid-morph-floating-menu"` · Dépendances : framer-motion · À adapter : couleurs du panneau ouvert.
  - Version légère : bouton fixe en bas ou en haut, le panneau anime `clip-path: circle(0 at …)` vers `circle(150% at …)` ; lettres dupliquées en `translateY(-100%)` au `:hover`.
  - Poids : moyen
  - Idéal pour : menu mobile de créatif, agence, photographe.

- **Sterling Gate: Kinetic Navigation** (hardikkashiyani) · https://21st.dev/@hardikkashiyani123456788/components/sterling-gate-kinetic-navigation
  - Rendu : menu plein écran qui se dévoile en rideau, gros liens typographiques animés.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/hardikkashiyani123456788/sterling-gate-kinetic-navigation"` · Dépendances : gsap · À adapter : police d'affichage, 4 à 5 liens max.
  - Version légère : `<dialog>` plein écran, entrée `clip-path: inset(0 0 100% 0)` vers `inset(0)`, liens en `translateY(110%)` révélés en cascade (`transition-delay: calc(var(--i)*60ms)`).
  - Poids : lourd
  - Idéal pour : marque haut de gamme, bijoutier, architecte, hôtel.

## Bandeau d'annonce (3)

- **Sticky Banner** (Aceternity UI) · https://21st.dev/@manuarora700/components/sticky-banner
  - Rendu : bandeau collé en haut de page avec un message et une croix, qui disparaît en douceur.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/manuarora700/sticky-banner"` · Dépendances : motion · À adapter : fond = couleur primaire, texte court + lien. Origine gratuite : https://ui.aceternity.com/components/sticky-banner
  - Version légère : `<div>` `position:sticky; top:0`, bouton fermer qui ajoute `.closed{grid-template-rows:0fr}` ; mémoriser la fermeture en `localStorage`.
  - Poids : léger
  - Idéal pour : « Ouvert ce dimanche », « Places dispo en janvier ».

- **Promo Banner** (shadcndesign) · https://21st.dev/@shadcndesign/components/banner-1
  - Rendu : bandeau d'annonce en haut de page avec lien d'appel à l'action et croix de fermeture.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/shadcndesign/banner-1"` · Dépendances : next, lucide-react · À adapter : texte de l'offre. Origine : https://www.shadcndesign.com
  - Version légère : flex centré, `<a>` souligné + `<button aria-label="Fermer">`, fermeture via `hidden` + `localStorage`.
  - Poids : léger
  - Idéal pour : boutique (soldes, livraison offerte), atelier (stage à venir).

- **Notice Bar (marquee)** (adit-firdaus) · https://21st.dev/@adit-firdaus/components/notice-bar/marquee
  - Rendu : bandeau pleine largeur, fermable, dont le texte défile en continu s'il est long.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/adit-firdaus/notice-bar"` · Dépendances : react-icons · À adapter : messages séparés par un symbole de la marque.
  - Version légère : texte dupliqué deux fois dans une piste `display:flex; width:max-content; animation: defile 30s linear infinite` (`translateX(-50%)`), pause au `:hover`, arrêt si `prefers-reduced-motion`.
  - Poids : léger
  - Idéal pour : boutique, épicerie, restaurant (« Livraison offerte · Click & collect · Nouvelle carte »).

## Appel à l'action / CTA (8)

- **Cta 4** (shadcnblocks) · https://21st.dev/@shadcnblockscom/components/cta-4
  - Rendu : bloc avec titre, texte et bouton à gauche, liste de bénéfices cochés à droite.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/shadcnblockscom/cta-4"` · Dépendances : lucide-react · À adapter : 4 bénéfices concrets. Origine gratuite : https://www.shadcnblocks.com (bloc « cta4 »).
  - Version légère : carte `display:grid; grid-template-columns:1fr 1fr`, `<ul>` avec coche en `::before` (SVG en `mask`).
  - Poids : léger
  - Idéal pour : consultant, coach, prestataire de services.

- **Call to Action** (felipemenezes098) · https://21st.dev/@felipemenezes098/components/cta-01
  - Rendu : section centrée, titre équilibré, description, un bouton.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/felipemenezes098/cta-01"` · Dépendances : react-wrap-balancer · À adapter : fond légèrement teinté.
  - Version légère : `text-align:center; text-wrap:balance; max-width:60ch; margin-inline:auto`.
  - Poids : léger
  - Idéal pour : fin de page sobre, tous métiers.

- **Ticker Ring CTA** (ham7a311) · https://21st.dev/@ham7a311/components/ticker-ring-cta
  - Rendu : bannière de fin de page dont les infos pratiques (dates, places restantes, lieu) défilent tout autour du cadre, ralentissent au survol du bouton.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ham7a311/ticker-ring-cta"` · Dépendances : aucune · À adapter : infos réelles (prochaine session, ville).
  - Version légère : texte sur un `<textPath>` SVG qui suit un `<rect rx>` du cadre, `startOffset` animé en CSS ; `:hover` allonge la durée.
  - Poids : léger
  - Idéal pour : atelier, stage, retraite bien-être, événement.

- **CTA Section With Floating Gallery** (ScrollX UI) · https://21st.dev/@scrollxui/components/cta-section-with-floating-gallery
  - Rendu : titre + bouton à côté d'une galerie de 2 colonnes décalées dont les photos apparaissent au scroll.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/scrollxui/cta-section-with-floating-gallery"` · Dépendances : motion, lucide-react · À adapter : 4 à 6 photos de réalisations. Origine : https://www.scrollxui.dev
  - Version légère : 2 colonnes d'images, la seconde avec `margin-top:4rem`, IntersectionObserver qui ajoute `.in` (fondu + translateY) avec délai par image.
  - Poids : moyen
  - Idéal pour : artisan, décoratrice, traiteur, fleuriste.

- **Worth Keeping CTA** (ziegfiroyt) · https://21st.dev/@ziegfiroyt/components/cta69
  - Rendu : CTA plein cadre, énorme texte monochrome qui défile en fond derrière un titre, un badge et un bouton cachet.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ziegfiroyt/cta69"` · Dépendances : next · À adapter : mot géant = nom de la marque ou ville.
  - Version légère : marquee en fond (`position:absolute; font-size:20vw; opacity:.06`) animé en `translateX`, contenu centré par-dessus en `z-index`.
  - Poids : léger
  - Idéal pour : marque à forte identité, boutique, studio créatif.

- **Lets Work Section** (jatin-yadav05) · https://21st.dev/@jatin-yadav05/components/lets-work-section
  - Rendu : grand « Travaillons ensemble » minimal avec effet au survol et micro-interactions.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/jatin-yadav05/lets-work-section"` · Dépendances : lucide-react · À adapter : traduire, lien vers prise de rendez-vous.
  - Version légère : grand lien typographique, flèche qui pivote de -45° à 0 au `:hover`, soulignement `background-size: 0 2px` vers `100% 2px`.
  - Poids : léger
  - Idéal pour : freelance, consultant, graphiste, photographe.

- **Gradient CTA Banner** (ShadcnSpace) · https://21st.dev/@shadcnspace/components/cta-01
  - Rendu : bannière pleine largeur sur dégradé doux, titre, texte, bouton animé.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/shadcnspace/cta-01"` · Dépendances : motion, lucide-react · À adapter : dégradé tiré de la palette. Origine : https://shadcnspace.com
  - Version légère : `background: linear-gradient(135deg, var(--c1), var(--c2))`, `border-radius:24px`, bouton avec léger `scale` au survol.
  - Poids : léger
  - Idéal pour : bien-être, coach, cabinet.

- **Call To Action (avec formulaire e-mail)** (Tailark / meschacirung) · https://21st.dev/@meschacirung/components/call-to-action/call-to-action-with-mail-form
  - Rendu : titre, texte, champ e-mail + bouton sur une ligne.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/meschacirung/call-to-action"` · Dépendances : next · À adapter : brancher le formulaire (Brevo, GoHighLevel…). Origine gratuite : https://tailark.com
  - Version légère : `<form>` avec `<input type="email" required>` et bouton dans un conteneur arrondi, validation native.
  - Poids : léger
  - Idéal pour : coach (lead magnet), boutique (newsletter), consultant.

## Pied de page (8)

- **Footer with Big Wordmark** (vilqor) · https://21st.dev/@vilqor/components/wordmark-footer
  - Rendu : description, ligne de statut, colonnes de liens repliables sur mobile, nom de marque énorme qui se fond dans le fond.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/vilqor/wordmark-footer"` · Dépendances : clsx, lucide-react, tailwind-merge · À adapter : statut = « Ouvert aujourd'hui 9h-19h ».
  - Version légère : colonnes en `<details>` sur mobile ; nom en `font-size:22vw` avec `background-clip:text` et dégradé vers transparent.
  - Poids : léger
  - Idéal pour : tous métiers, signature de marque forte.

- **Large Name Footer** (arihantcodes) · https://21st.dev/@arihantcodes_1f7b8c4d/components/large-name-footer
  - Rendu : pied de page classique avec grand logo / nom en bas.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/arihantcodes_1f7b8c4d/large-name-footer"` · Dépendances : aucune · À adapter : nom, liens légaux.
  - Version légère : grille de liens puis `<p class="brand">` en `clamp(4rem,15vw,12rem)`, `line-height:.8`, coupé par `overflow:hidden`.
  - Poids : léger
  - Idéal pour : coach, consultant, créatif.

- **Hills Landscape Footer with Call to Action** (kedhareswer) · https://21st.dev/@kedhareswer/components/meadow-rise-footer
  - Rendu : titre serif italique au-dessus de six collines peintes qui montent avec le scroll, la dernière colline porte les liens et la newsletter.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/kedhareswer/meadow-rise-footer"` · Dépendances : aucune · À adapter : couleurs des collines = palette.
  - Version légère : 6 SVG `<path>` empilés, chacun avec `animation-timeline: view()` et un `translateY` différent (parallaxe).
  - Poids : moyen
  - Idéal pour : paysagiste, gîte, ferme, naturopathe, bien-être nature.

- **Newsletter Signup Footer** (olewandowski1) · https://21st.dev/@olewandowski1/components/footer-3
  - Rendu : inscription newsletter + colonnes de liens + barre d'icônes sociales.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/olewandowski1/footer-3"` · Dépendances : sonner, lucide-react · À adapter : brancher l'e-mail, réseaux réels.
  - Version légère : `<form>` e-mail, grille `repeat(auto-fit,minmax(140px,1fr))`, icônes SVG en ligne.
  - Poids : léger
  - Idéal pour : boutique, coach avec newsletter.

- **Footer with Navigation Grid** (shadcnui-blocks) · https://21st.dev/@shadcnui-blocks/components/footer-01
  - Rendu : grille de liens sur plusieurs colonnes, trait, logo et copyright.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/shadcnui-blocks/footer-01"` · Dépendances : next · À adapter : colonnes = Services / Infos / Contact. Origine gratuite : https://www.shadcnui-blocks.com
  - Version légère : `<footer>` en grille, `<hr>`, ligne flex `justify-content:space-between`.
  - Poids : léger
  - Idéal pour : artisan, cabinet, tout site sobre.

- **Footer 4 : signature** (HexUI) · https://21st.dev/@hexui-sh/components/hexui-footer-4
  - Rendu : pied de page simple de portfolio avec une signature manuscrite.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/hexui-sh/hexui-footer-4"` · Dépendances : motion, opentype.js, @icons-pack/react-simple-icons · À adapter : vraie signature scannée en SVG. Origine gratuite : https://hexui.sh
  - Version légère : signature SVG tracée avec `stroke-dasharray` / `stroke-dashoffset` animé quand elle entre à l'écran.
  - Poids : moyen
  - Idéal pour : coach, thérapeute, artiste, fondateur qui signe.

- **Motion Footer** (jahed) · https://21st.dev/@jahed/components/motion-footer
  - Rendu : effet rideau, le pied de page est révélé sous la page qui remonte, bouton magnétique.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/jahed/motion-footer"` · Dépendances : gsap · À adapter : couleur du fond révélé.
  - Version légère : `footer{position:sticky; bottom:0; z-index:-1}` et `main` avec fond opaque + `margin-bottom` = hauteur du footer ; bouton magnétique : `pointermove` → `translate` limité.
  - Poids : moyen
  - Idéal pour : marque premium, studio, agence.

- **Rounded Top Footer** (mohammadshehadeh) · https://21st.dev/@mohammadshehadeh/components/footer-02
  - Rendu : pied de page aux coins supérieurs arrondis, bloc marque + colonnes, légère lueur en haut.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/mohammadshehadeh/footer-02"` · Dépendances : lucide-react · À adapter : teinte de la lueur.
  - Version légère : `border-radius: 32px 32px 0 0`, `background: radial-gradient(ellipse at top, var(--accent)/15%, transparent 60%)`.
  - Poids : léger
  - Idéal pour : bien-être, coach, boutique douce.

## Boutons (6)

- **Arrow Fill Button** (hyperiux) · https://21st.dev/@hyperiux/components/arrow-fill-button
  - Rendu : bouton pilule bordé, un rond de couleur grossit au survol jusqu'à le remplir, le texte change de couleur et une flèche entre.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/hyperiux/arrow-fill-button"` · Dépendances : lucide-react · À adapter : couleur de remplissage = primaire.
  - Version légère : `::before` rond `scale(0)` vers `scale(1)` en `transition`, flèche en `translateX(-8px); opacity:0` vers 0/1.
  - Poids : léger
  - Idéal pour : bouton principal de tout site vitrine.

- **Shiny Button** (hyperiux) · https://21st.dev/@hyperiux/components/shiny-button
  - Rendu : bordure en dégradé conique qui tourne, motif de points et reflet intérieur qui s'intensifie au survol. Pur CSS.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/hyperiux/shiny-button"` · Dépendances : aucune · À adapter : teintes du dégradé.
  - Version légère : `@property --angle` + `background: conic-gradient(from var(--angle), …)` en `border-box`, `animation` sur `--angle`.
  - Poids : léger
  - Idéal pour : CTA unique d'une page premium, coach, créatif.

- **Glossy Slider Call Button** (aloksivastava1025) · https://21st.dev/@aloksivastava1025/components/cue-glossy-slider-call-button
  - Rendu : pilule sombre dont le curseur coloré s'étire au survol, la flèche devient un téléphone.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/aloksivastava1025/cue-glossy-slider-call-button"` · Dépendances : aucune · À adapter : couleur du curseur, `href="tel:"`.
  - Version légère : `<a href="tel:…">`, pastille interne qui passe `width:44px` à `100%` au `:hover`, deux icônes superposées en fondu croisé.
  - Poids : léger
  - Idéal pour : artisan, dépanneur, plombier, restaurant (bouton « Appeler »).

- **Texture Button** (Cult UI) · https://21st.dev/@cult-ui/components/texture-button
  - Rendu : bouton en relief doux, légèrement néomorphique, effet matière.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/cult-ui/texture-button"` · Dépendances : @radix-ui/react-slot, class-variance-authority · À adapter : variantes de couleur. Origine gratuite : https://www.cult-ui.com/docs/components/texture-button
  - Version légère : doubles ombres `box-shadow: inset 0 1px 0 #fff6, 0 1px 2px #0003` + dégradé vertical léger, `:active` inverse les ombres.
  - Poids : léger
  - Idéal pour : boutique, artisan d'art, ambiance tactile.

- **Minimal Button** (radiumcoders) · https://21st.dev/@radiumcoders/components/minimal-button
  - Rendu : bouton sobre avec fines hachures diagonales et ombre douce, clair et sombre.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/radiumcoders/minimal-button"` · Dépendances : radix-ui, class-variance-authority · À adapter : couleur des hachures.
  - Version légère : `background-image: repeating-linear-gradient(45deg, #0000000a 0 1px, transparent 1px 6px)` + `box-shadow` léger.
  - Poids : léger
  - Idéal pour : bouton secondaire, consultant, cabinet.

- **Hero Button** (luv-jeri) · https://21st.dev/@luv-jeri_c92deb60/components/hero-button
  - Rendu : 12 variantes de boutons tactiles (encre, papier, touches, tickets) autour d'un même bouton natif.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/luv-jeri_c92deb60/hero-button"` · Dépendances : clsx, motion, tailwind-merge, @radix-ui/react-slot, class-variance-authority · À adapter : choisir UNE variante cohérente avec la marque.
  - Version légère : reprendre la variante choisie en CSS (ex. ticket : `mask` radial sur les bords ; papier : ombre portée + `rotate(-1deg)` au survol).
  - Poids : moyen
  - Idéal pour : créatif, papeterie, café, boutique à personnalité.

## Section « à propos » / fondateur (5)

- **Scattered About** (sajad) · https://21st.dev/@sajad/components/scattered-about
  - Rendu : texte au centre, six photos éparpillées autour qui dérivent chacune à sa vitesse au scroll ; sur mobile, bande de photos à faire glisser.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/sajad/scattered-about"` · Dépendances : clsx, motion, lucide-react, tailwind-merge · À adapter : 6 photos coulisses / équipe.
  - Version légère : photos en `position:absolute` sur 6 emplacements, chacune `animation-timeline: view()` avec un `translateY` différent ; mobile : `overflow-x:auto; scroll-snap-type:x mandatory`.
  - Poids : moyen
  - Idéal pour : artisan, restaurant, studio, raconter l'histoire du lieu.

- **About 3** (shadcnblocks) · https://21st.dev/@shadcnblockscom/components/about-3
  - Rendu : page « qui sommes-nous » avec images qui débordent, logos et chiffres clés.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/shadcnblockscom/about-3"` · Dépendances : aucune · À adapter : chiffres réels (années, clients, réalisations). Origine gratuite : https://www.shadcnblocks.com (bloc « about3 »).
  - Version légère : grille asymétrique `2fr 1fr`, rangée de chiffres en `display:grid; grid-template-columns:repeat(4,1fr)`.
  - Poids : léger
  - Idéal pour : PME locale, cabinet, artisan établi.

- **About (avec image)** (PrebuiltUI) · https://21st.dev/@prebuiltui/components/about/about-section-with-image
  - Rendu : section à propos classique, photo d'un côté, texte et points clés de l'autre.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/prebuiltui/about"` · Dépendances : aucune · À adapter : portrait du fondateur, 3 valeurs. Origine : https://prebuiltui.com
  - Version légère : `grid-template-columns:1fr 1fr; align-items:center`, image `aspect-ratio:4/5; object-fit:cover`.
  - Poids : léger
  - Idéal pour : coach, thérapeute, artisan solo (le fondateur = la marque).

- **Team Showcase** (makviesainte) · https://21st.dev/@makviesainte/components/team-showcase
  - Rendu : grille photo décalée en 3 colonnes + liste des noms ; photos en noir et blanc qui passent en couleur au survol de la photo ou du nom.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/makviesainte/team-showcase"` · Dépendances : react-icons · À adapter : vraies photos d'équipe.
  - Version légère : `img{filter:grayscale(1)}`, `:has()` pour lier nom et photo (`.team:has(li[data-id="2"]:hover) img[data-id="2"]{filter:none}`).
  - Poids : léger
  - Idéal pour : salon de coiffure, cabinet, agence, restaurant avec brigade.

- **About Bento** (UI Layouts) · https://21st.dev/@uilayout.contact/components/about-bento
  - Rendu : à propos en grille bento avec chiffres d'impact, croissance et appel à rejoindre la communauté.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/uilayout.contact/about-bento"` · Dépendances : aucune · À adapter : chiffres vrais uniquement. Origine gratuite : https://ui-layouts.com
  - Version légère : `grid-template-areas` avec 4 à 5 tuiles de tailles différentes, `border-radius:20px`.
  - Poids : léger
  - Idéal pour : coach avec communauté, consultant, association.

## Section services / fonctionnalités / bento (10)

- **Feature with image** (Tommy Jepsen) · https://21st.dev/@tommyjepsen/components/feature-with-image
  - Rendu : un service présenté avec une image et un texte côte à côte.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/tommyjepsen/feature-with-image"` · Dépendances : aucune · À adapter : alterner gauche / droite si plusieurs services.
  - Version légère : grille 2 colonnes, `:nth-child(even)` inverse l'ordre avec `order` ou `direction:rtl`.
  - Poids : léger
  - Idéal pour : artisan, consultant, présentation service par service.

- **Feature with advantages** (Tommy Jepsen) · https://21st.dev/@tommyjepsen/components/feature-with-advantages
  - Rendu : grille d'avantages avec coche, titre et phrase courte.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/tommyjepsen/feature-with-advantages"` · Dépendances : lucide-react · À adapter : 6 avantages formulés en résultat client.
  - Version légère : `grid-template-columns:repeat(auto-fit,minmax(240px,1fr))`, icône SVG + `<h3>` + `<p>`.
  - Poids : léger
  - Idéal pour : « Pourquoi nous choisir » de tout métier.

- **Feature Section with Bento Grid** (Tommy Jepsen) · https://21st.dev/@tommyjepsen/components/feature-section-with-bento-grid
  - Rendu : services en grille bento de tuiles de tailles variées.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/tommyjepsen/feature-section-with-bento-grid"` · Dépendances : lucide-react · À adapter : grosse tuile = service phare avec photo.
  - Version légère : `grid-template-columns:repeat(3,1fr)` et `grid-column: span 2` sur les tuiles phares.
  - Poids : léger
  - Idéal pour : salon, studio, agence, 4 à 5 services.

- **Sticky Services Stack** (abushaidislam7) · https://21st.dev/@abushaidislam7/components/sticky-services-stack
  - Rendu : services qui s'empilent en cartes au scroll, typographie révélée par masque, les cartes du dessous s'assombrissent.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/abushaidislam7/sticky-services-stack"` · Dépendances : framer-motion · À adapter : 3 à 5 services, une couleur par carte.
  - Version légère : chaque carte `position:sticky; top: calc(80px + var(--i)*16px)`, assombrissement via `animation-timeline: view()` sur `filter:brightness()`.
  - Poids : moyen
  - Idéal pour : agence, consultant, coach (offres), menuisier (types de chantiers).

- **Sticky scroll cards section** (minhxthanh) · https://21st.dev/@minhxthanh/components/sticky-scroll-cards-section
  - Rendu : cartes qui restent collées et se recouvrent au fil du scroll.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/minhxthanh/sticky-scroll-cards-section"` · Dépendances : aucune déclarée (Framer Motion indiqué dans la description) · À adapter : photo + titre + texte par carte.
  - Version légère : même technique `position:sticky` en cascade, `scale` léger des cartes passées via scroll-driven animation.
  - Poids : moyen
  - Idéal pour : prestations en étapes, menu de soins, formules.

- **Feature Section with hover effects** (Aceternity UI) · https://21st.dev/@manuarora700/components/feature-section-with-hover-effects
  - Rendu : grille de 8 services séparés par des lignes fines, au survol un fond dégradé monte et une barre colorée s'allonge.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/manuarora700/feature-section-with-hover-effects"` · Dépendances : @tabler/icons-react · À adapter : icônes métier. Origine gratuite : https://ui.aceternity.com/components/feature-sections
  - Version légère : grille 4 colonnes avec `border` internes, `::before` dégradé `opacity:0` vers 1 et barre `height:24px` vers `32px` au `:hover`.
  - Poids : léger
  - Idéal pour : artisan multi-services, cabinet, garage.

- **Tailwind Image Accordion** (UI Layouts) · https://21st.dev/@uilayout.contact/components/tailwind-image-accordion
  - Rendu : bandes d'images côte à côte, celle survolée s'élargit et affiche son titre.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/uilayout.contact/tailwind-image-accordion"` · Dépendances : next · À adapter : une image par service. Origine gratuite : https://ui-layouts.com
  - Version légère : `display:flex`, chaque panneau `flex:1` passe à `flex:4` au `:hover` / `:focus-within`, titre en fondu. Zéro JS.
  - Poids : léger
  - Idéal pour : coiffeur, esthéticienne, traiteur, photographe (types de prestations).

- **Tabbed Feature Categories** (olewandowski1) · https://21st.dev/@olewandowski1/components/features-4
  - Rendu : onglets qui changent une grille de 3 cartes service (icône, titre, texte).
  - Installer : `npx shadcn@latest add "https://21st.dev/r/olewandowski1/features-4"` · Dépendances : aucune · À adapter : onglets = Particuliers / Pros / Collectivités.
  - Version légère : boutons `role="tab"` + `[hidden]` sur les panneaux, ou radios + `:has(#tab2:checked) .panel2{display:grid}`.
  - Poids : léger
  - Idéal pour : services pour plusieurs cibles (B2B / B2C), salle de sport (cours / coaching / abonnement).

- **Feature Bento** (UI Layouts) · https://21st.dev/@uilayout.contact/components/feature-bento
  - Rendu : bento avec une grande carte principale, tuiles de chiffres et blocs d'appel à l'action.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/uilayout.contact/feature-bento"` · Dépendances : lucide-react · À adapter : grande carte = service signature. Origine gratuite : https://ui-layouts.com
  - Version légère : `grid-template-areas: "main main stat" "main main cta"`, tuiles arrondies.
  - Poids : léger
  - Idéal pour : coach, consultant, studio.

- **Bento Gallery** (ravikatiyar162) · https://21st.dev/@ravikatiyar162/components/bento-gallery
  - Rendu : galerie bento d'images que l'on fait glisser horizontalement, clic = image en plein écran.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ravikatiyar162/bento-gallery"` · Dépendances : lucide-react, framer-motion · À adapter : réalisations classées par service.
  - Version légère : grille `grid-auto-flow:column` dans un `overflow-x:auto`, clic qui ouvre un `<dialog>` avec l'image en grand.
  - Poids : moyen
  - Idéal pour : artisan (réalisations), fleuriste, tatoueur, photographe.

## Processus / étapes / timeline (6)

- **How It Works Steps (minimal)** (ln-dev7) · https://21st.dev/@ln-dev7/components/how-it-works-09
  - Rendu : 3 étapes en ligne avec ronds numérotés reliés par un trait horizontal, bouton centré. Sans icône.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ln-dev7/how-it-works-09"` · Dépendances : lucide-react · À adapter : 3 étapes = Appel / Devis / Réalisation.
  - Version légère : `<ol>` en `display:grid; grid-template-columns:repeat(3,1fr)`, trait en `::before` du `<ol>`, numéros via `counter()`.
  - Poids : léger
  - Idéal pour : artisan, consultant, coach (déroulé de l'accompagnement).

- **Vertical How It Works Timeline** (ln-dev7) · https://21st.dev/@ln-dev7/components/how-it-works-02
  - Rendu : 4 étapes verticales reliées par un rail en pointillés, nœuds numérotés et une icône par étape.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ln-dev7/how-it-works-02"` · Dépendances : lucide-react · À adapter : icônes métier.
  - Version légère : `<ol>` avec `border-left: 2px dashed`, pastilles `position:absolute; left:-12px`.
  - Poids : léger
  - Idéal pour : déroulé d'une prestation (rénovation, séance de soin, mariage).

- **How It Works** (chamaac) · https://21st.dev/@chamaac/components/how-it-works
  - Rendu : cartes d'étapes épinglées et reliées entre elles pendant le scroll.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/chamaac/how-it-works"` · Dépendances : motion · À adapter : 3 à 4 étapes avec visuel.
  - Version légère : section sticky, cartes qui apparaissent via `animation-timeline: view()`, connecteur SVG dont `stroke-dashoffset` suit le scroll.
  - Poids : moyen
  - Idéal pour : coach, consultant, service en ligne.

- **Timeline** (Aceternity UI) · https://21st.dev/@manuarora700/components/timeline
  - Rendu : frise verticale avec dates collantes à gauche et un faisceau coloré qui se remplit en suivant le scroll.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/manuarora700/timeline"` · Dépendances : framer-motion · À adapter : dates de l'histoire de l'entreprise ou étapes d'un chantier. Origine gratuite : https://ui.aceternity.com/components/timeline
  - Version légère : titres `position:sticky`, ligne de progression `scaleY` de 0 à 1 avec `animation-timeline: view()` et `transform-origin:top`.
  - Poids : moyen
  - Idéal pour : histoire d'une maison familiale, parcours du fondateur, déroulé d'un chantier.

- **Growth Story Timeline** (ShadcnSpace) · https://21st.dev/@shadcnspace/components/timeline-01
  - Rendu : frise verticale avec cartes alternées gauche / droite, images, ligne de progression qui se remplit au scroll.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/shadcnspace/timeline-01"` · Dépendances : aucune · À adapter : 4 à 6 jalons avec photo. Origine : https://shadcnspace.com
  - Version légère : ligne centrale en `::before`, `:nth-child(even)` à droite, cartes révélées par IntersectionObserver.
  - Poids : léger
  - Idéal pour : artisan d'expérience, entreprise familiale, restaurant historique.

- **Step Stack** (reacthive) · https://21st.dev/@reacthive/components/step-stack
  - Rendu : écran épinglé, les étapes arrivent par le bas une à une, se déroulent à plat sur la pile ; les précédentes restent dessous et s'assombrissent.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/reacthive/step-stack"` · Dépendances : aucune · À adapter : 4 étapes, une couleur de carte par étape.
  - Version légère : cartes `position:sticky` empilées, entrée `rotateX(30deg)` vers 0 avec `animation-timeline: view()`, `brightness` décroissant pour les précédentes.
  - Poids : moyen
  - Idéal pour : méthode en étapes d'un coach, processus de création (bijoutier, ébéniste).
