# Composants · Visuel et mouvement

Source : 21st.dev, relevé du 16/12/2026. Chaque composant : version React (installée telle quelle) ou version légère en HTML simple.

## Mode d'emploi

- Deux chemins par composant. Luna choisit au cas par cas :
  - **Installer** (site Next.js + React + Tailwind + shadcn) : commande shadcn telle quelle. Toutes les URL 21st.dev demandent une clé : elle est lue dans la variable d'environnement `$API_KEY_21ST` (jamais écrite en clair, ni ici ni dans le code). Compte gratuit = 2 installations par jour, illimité en payant (https://21st.dev/pricing).
  - **Version légère** (HTML simple) : la recette vanilla à refaire à la main, sans librairie.
- **Origine gratuite** : quand le composant vient d'une bibliothèque libre (Magic UI, Aceternity UI, Motion Primitives, shadcnblocks, Fancy Components, SmoothUI…), on peut l'installer depuis ce lien sans limite quotidienne.
- **Poids** : léger = CSS ou quelques lignes de JS, sans dépendance. Moyen = framer-motion / motion. Lourd = gsap + lenis, WebGL, canvas, ou plusieurs dépendances.
- **À adapter** vaut pour tous : couleurs et polices branchées sur la fiche de style (variables CSS / tokens Tailwind), images du client, et repli `prefers-reduced-motion` (avec motion : `useReducedMotion()` ou `MotionConfig reducedMotion="user"`).
- ⚠️ tech = rendu trop start-up, néon ou tape-à-l'œil pour une petite entreprise. À éviter, ou à calmer fortement.
- Règle téléphone : tout survol doit avoir un équivalent au toucher (tap, ou contenu visible par défaut).

---

## Galeries photo / grilles / bento / lightbox

- **Layout Grid** (Manu Arora · Aceternity UI) · https://21st.dev/@manuarora700/components/layout-grid
  - Rendu : grille de photos ; au clic, la vignette s'agrandit en douceur au centre avec son texte, le reste s'assombrit.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/manuarora700/layout-grid?api_key=$API_KEY_21ST"`
  - Dépendances : framer-motion
  - À adapter : voile sombre aux couleurs de la marque, police du texte de carte, repli reduced-motion (ouverture sans animation).
  - Version légère : grille CSS + au clic, View Transitions API (`document.startViewTransition`) pour animer la carte vers sa taille agrandie ; repli : bascule de classe sans transition.
  - Poids : moyen
  - Idéal pour : artisan (réalisations), décorateur, photographe, chambres d'hôtes.
  - Origine gratuite : https://ui.aceternity.com/components/layout-grid

- **Masonry Grid** (Ravi Katiyar) · https://21st.dev/@ravikatiyar162/components/masonry-grid
  - Rendu : mur de photos de hauteurs différentes, façon Pinterest, qui apparaissent en fondu.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ravikatiyar162/masonry-grid?api_key=$API_KEY_21ST"`
  - Dépendances : framer-motion
  - À adapter : nombre de colonnes (1 sur téléphone), écart, arrondis de la fiche de style.
  - Version légère : `columns: 3 240px` + `break-inside: avoid` sur chaque image, fondu via IntersectionObserver ; repli : images visibles d'emblée.
  - Poids : moyen
  - Idéal pour : fleuriste, pâtissier, céramiste, tatoueur, portfolio créatif.

- **Gallery Grid with Lightbox** (Moumen Soliman · UI TripleD) · https://21st.dev/@moumensoliman/components/gallery-grid-block-shadcnui
  - Rendu : galerie filtrable par catégorie, ouverture en grand avec flèches précédent / suivant.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/moumensoliman/gallery-grid-block-shadcnui?api_key=$API_KEY_21ST"`
  - Dépendances : lucide-react, framer-motion
  - À adapter : noms des filtres (ex. Cuisine / Salle de bain), couleur du bouton actif.
  - Version légère : boutons filtres qui basculent `hidden` via `data-cat` + `<dialog>` natif pour la lightbox, flèches clavier ; repli : pas d'animation d'ouverture.
  - Poids : moyen
  - Idéal pour : artisan multi-métiers, paysagiste, architecte d'intérieur.
  - Origine gratuite : https://ui.tripled.work

- **Masonry Lightbox** (Ayushmaan Singh · Serenity UI) · https://21st.dev/@ayushmxxn/components/masonry-lightbox
  - Rendu : mosaïque en colonnes, léger zoom au survol, visionneuse animée au clic.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ayushmxxn/masonry-lightbox?api_key=$API_KEY_21ST"`
  - Dépendances : next, framer-motion
  - À adapter : fond de la visionneuse (crème plutôt que noir pur), légendes.
  - Version légère : `columns` CSS + `<dialog>` avec `::backdrop` flouté (`backdrop-filter: blur()`), zoom `transform: scale(1.03)` au survol ; repli : zoom désactivé.
  - Poids : moyen
  - Idéal pour : photographe, mariage, coiffeur (avant / après en série).

- **Gallery Lightbox** (f0rextasy · Bigbull UI) · https://21st.dev/@f0rextasy/components/gallery-lightbox
  - Rendu : grille de vignettes, visionneuse plein écran avec navigation au clavier et Échap pour fermer.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/f0rextasy/gallery-lightbox?api_key=$API_KEY_21ST"`
  - Dépendances : aucune déclarée
  - À adapter : couleurs des flèches, compteur « 3 / 12 » à la police du site.
  - Version légère : `<dialog>` + `keydown` (flèches, Échap) + glissement tactile via `pointerdown/pointerup` ; repli : changement d'image instantané.
  - Poids : léger
  - Idéal pour : n'importe quel site vitrine qui montre 10 à 40 photos. Le choix par défaut.

- **Interactive Image Accordion** (Le Thanh) · https://21st.dev/@minhxthanh/components/interactive-image-accordion
  - Rendu : bandes verticales d'images côte à côte ; celle qu'on survole s'élargit et montre son titre.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/minhxthanh/interactive-image-accordion?api_key=$API_KEY_21ST"`
  - Dépendances : aucune déclarée
  - À adapter : passer en pile verticale sur téléphone, titres à la police de titrage.
  - Version légère : `display:flex` + `flex: 1` / `flex: 4` sur `:hover, :focus-within` avec `transition: flex .5s` ; repli : `transition: none`.
  - Poids : léger
  - Idéal pour : présenter 4 à 5 prestations (soins, menus, formules, univers).

- **Hover Expand** (Eduardo Calvo · SmoothUI) · https://21st.dev/@educalvolpz/components/hover-expand
  - Rendu : accordéon d'images ; le panneau survolé (ou focus clavier) s'ouvre, les autres deviennent de fines bandes avec un titre vertical.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/educalvolpz/hover-expand?api_key=$API_KEY_21ST"`
  - Dépendances : motion
  - À adapter : ouverture au tap sur téléphone, titres verticaux (`writing-mode: vertical-rl`).
  - Version légère : même recette que l'accordéon ci-dessus + `writing-mode` sur les titres repliés ; repli : pas de transition.
  - Poids : moyen
  - Idéal pour : spa, institut, studio de yoga, restaurant (salles, ambiances).
  - Origine gratuite : https://smoothui.dev/docs/components/hover-expand

- **Bento Grid** (Mark Yo · karaui) · https://21st.dev/@my/components/bento-grid
  - Rendu : tuiles de tailles variées (1 à 2 colonnes / lignes), lueur qui suit le curseur, apparition en cascade au défilement.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/my/bento-grid?api_key=$API_KEY_21ST"`
  - Dépendances : motion, lucide-react
  - À adapter : lueur très douce (couleur de marque à 10 %), photos dans les grandes tuiles.
  - Version légère : `grid-template-columns: repeat(4,1fr)` + `grid-column: span 2` ; lueur via `--x/--y` mis à jour en `pointermove` dans un `radial-gradient` ; cascade avec `transition-delay` par tuile ; repli : pas de lueur ni de cascade.
  - Poids : moyen
  - Idéal pour : « pourquoi nous choisir », consultant, agence, coach (piliers de méthode).

- **Thumbnail image viewer** (Waqar H. Syed · ibrandify UI) · https://21st.dev/@ibrandify/components/thumbnail-image-viewer
  - Rendu : grande photo + bande de vignettes cliquables dessous, étiquette de lieu sur l'image.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ibrandify/thumbnail-image-viewer?api_key=$API_KEY_21ST"`
  - Dépendances : aucune déclarée
  - À adapter : ratio de la grande image, étiquette (ville, chantier, date).
  - Version légère : bande de vignettes en `overflow-x:auto; scroll-snap-type:x` ; au clic, changer `src` de la grande image avec un fondu `opacity` ; repli : sans fondu.
  - Poids : léger
  - Idéal pour : gîte, agent immobilier, fiche produit artisan, chantier détaillé.

- **Grayscale Mosaic Gallery** (Oliver · 7Ovr) · https://21st.dev/@olewandowski1/components/gallery-4
  - Rendu : mosaïque 4 × 2 en noir et blanc qui reprend ses couleurs au survol, ouverture avec légende et lieu.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/olewandowski1/gallery-4?api_key=$API_KEY_21ST"`
  - Dépendances : lucide-react
  - À adapter : sur téléphone, couleurs visibles par défaut (pas de survol).
  - Version légère : `filter: grayscale(1)` → `grayscale(0)` sur `:hover` avec transition + `<dialog>` ; `@media (hover:none)` = couleur d'emblée ; repli : transition coupée.
  - Poids : léger
  - Idéal pour : photographe, architecte, menuisier, galerie d'art.

## Carrousels et bandeaux défilants

- **Logo Marquee** (grootstudio · Groot Studio) · https://21st.dev/@grootstudio/components/logo-marquee
  - Rendu : rangée de logos qui défile sans fin, bords fondus, ralentit au survol.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/grootstudio/logo-marquee?api_key=$API_KEY_21ST"`
  - Dépendances : motion, react-use-measure
  - À adapter : logos en gris uni, vitesse lente.
  - Version légère : liste dupliquée + `@keyframes { to { transform: translateX(-50%) } }` + `mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)` ; repli : animation stoppée, liste en `overflow-x:auto`.
  - Poids : moyen
  - Idéal pour : « ils nous font confiance », partenaires, labels, presse.

- **Marquee** (Dillion Verma · Magic UI) · https://21st.dev/@dillionverma/components/marquee
  - Rendu : bandeau infini horizontal ou vertical, pour texte, images, avis ou vidéos.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/dillionverma/marquee?api_key=$API_KEY_21ST"`
  - Dépendances : aucune (keyframes à ajouter dans la config Tailwind)
  - À adapter : `--duration` longue (40 s et plus), pause au survol.
  - Version légère : même recette CSS que ci-dessus, `animation-play-state: paused` au survol ; repli : `animation: none`.
  - Poids : léger
  - Idéal pour : bandeau d'avis clients, mots-clés du métier, photos d'ambiance.
  - Origine gratuite : https://magicui.design/docs/components/marquee

- **Infinite Slider** (Julien Thibeaut · Motion Primitives) · https://21st.dev/@ibelick/components/infinite-slider/with-custom-hover-speed
  - Rendu : défilement continu horizontal ou vertical dont la vitesse change au survol.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ibelick/infinite-slider?api_key=$API_KEY_21ST"`
  - Dépendances : framer-motion, react-use-measure
  - À adapter : vitesse au survol plus lente (lecture), espacement.
  - Version légère : marquee CSS + changement de `animation-duration` au survol (ou `Element.animate()` avec `playbackRate`) ; repli : arrêt.
  - Poids : moyen
  - Idéal pour : galerie de produits qui tourne, bandeau Instagram.
  - Origine gratuite : https://motion-primitives.com/docs/infinite-slider

- **Vertical Testimonials Marquee** (ShadcnSpace) · https://21st.dev/@shadcnspace/components/marquee-03
  - Rendu : colonnes d'avis clients qui montent doucement, pause au survol, haut et bas fondus.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/shadcnspace/marquee-03?api_key=$API_KEY_21ST"`
  - Dépendances : aucune déclarée
  - À adapter : 1 colonne sur téléphone, photo + prénom + métier du client.
  - Version légère : `translateY(-50%)` en boucle + `mask-image` vertical ; repli : liste statique.
  - Poids : léger
  - Idéal pour : coach, thérapeute, formateur (beaucoup d'avis courts).
  - Origine gratuite : https://shadcnspace.com

- **Gallery with image cards** (Shadcnblocks.com) · https://21st.dev/@shadcnblockscom/components/gallery4
  - Rendu : carrousel de grandes cartes photo pleine hauteur avec titre et texte posés dessus, flèches.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/shadcnblockscom/gallery4?api_key=$API_KEY_21ST"`
  - Dépendances : lucide-react (+ carousel shadcn / embla)
  - À adapter : dégradé sombre sous le texte, nombre de cartes visibles.
  - Version légère : `display:flex; overflow-x:auto; scroll-snap-type:x mandatory` + `scroll-snap-align:start`, flèches = `scrollBy()` ; repli : `scroll-behavior:auto`.
  - Poids : léger
  - Idéal pour : études de cas, réalisations, destinations, séjours.
  - Origine gratuite : https://www.shadcnblocks.com/block/gallery4

- **Apple Card Carousel** (ShadcnSpace) · https://21st.dev/@shadcnspace/components/carousel-08
  - Rendu : cartes photo façon Apple, légende sur voile sombre, catégorie en petit, flèches rondes.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/shadcnspace/carousel-08?api_key=$API_KEY_21ST"`
  - Dépendances : lucide-react
  - À adapter : rayon des cartes, couleur des flèches.
  - Version légère : même recette scroll-snap que ci-dessus, cartes à `aspect-ratio: 3/4` ; repli : défilement sans lissage.
  - Poids : léger
  - Idéal pour : prestations, ateliers, collections d'une boutique.
  - Origine gratuite : https://shadcnspace.com

## Sections vidéo

- **Hero Video Dialog** (Dillion Verma · Magic UI) · https://21st.dev/@dillionverma/components/hero-video-dialog
  - Rendu : vignette avec bouton lecture ; au clic, la vidéo s'ouvre en grand dans une fenêtre animée.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/dillionverma/hero-video-dialog?api_key=$API_KEY_21ST"`
  - Dépendances : lucide-react, framer-motion
  - À adapter : bouton lecture aux couleurs de marque, style d'ouverture sobre (fondu).
  - Version légère : `<button>` sur l'image + `<dialog>` contenant l'iframe YouTube/Vimeo chargée au clic (`src` ajouté à l'ouverture) ; repli : ouverture sans zoom.
  - Poids : moyen
  - Idéal pour : vidéo de présentation du coach, visite d'atelier, témoignage client.
  - Origine gratuite : https://magicui.design/docs/components/hero-video-dialog

- **Video Hover Preview** (Dmitry · GooseUI) · https://21st.dev/@goosen-x/components/gooseui-video-hover-preview
  - Rendu : carte vidéo qui joue un aperçu muet au survol, son au clic, sous-titres et nom / rôle / citation en surimpression.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/goosen-x/gooseui-video-hover-preview?api_key=$API_KEY_21ST"`
  - Dépendances : aucune
  - À adapter : sur téléphone, lecture au tap ; poster (image fixe) soigné.
  - Version légère : `<video muted playsinline preload="none" poster>` + `play()` en `pointerenter` / `pause()` en `pointerleave` ; repli : poster seul, lecture uniquement au clic.
  - Poids : léger
  - Idéal pour : témoignages vidéo clients, coulisses, savoir-faire en 10 s.

- **Scroll media expansion hero** (Arunachalam) · https://21st.dev/@arunachalam/components/scroll-expansion-hero
  - Rendu : la vidéo ou l'image du hero part petite au centre et grandit jusqu'au plein écran quand on descend.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/arunachalam/scroll-expansion-hero?api_key=$API_KEY_21ST"`
  - Dépendances : next, framer-motion
  - À adapter : vidéo courte et légère (moins de 3 Mo), titre qui s'écarte à la police du site.
  - Version légère : section haute (200vh) + média `position:sticky` animé via `animation-timeline: view()` sur `clip-path: inset()` ou `scale` ; repli : média plein écran statique.
  - Poids : lourd
  - Idéal pour : lieu (restaurant, domaine, salle), artisan d'art, ouverture de site « waouh » sobre.

- **About section with play video** (prebuiltui · PrebuiltUI) · https://21st.dev/@prebuiltui/components/about/about-section-with-play-video
  - Rendu : section « À propos » avec texte d'un côté et image vidéo avec bouton lecture de l'autre.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/prebuiltui/about?api_key=$API_KEY_21ST"`
  - Dépendances : aucune déclarée
  - À adapter : photo du dirigeant, bouton lecture en couleur d'accent.
  - Version légère : grille 2 colonnes + bouton lecture qui remplace l'image par l'iframe au clic (façade vidéo, rien chargé avant) ; repli : rien à animer.
  - Poids : léger
  - Idéal pour : page « Qui suis-je » d'un coach, d'un consultant, d'une thérapeute.
  - Origine gratuite : https://www.prebuiltui.com

## Cartes (cards) élégantes

- **Spotlight Card** (terra vidhal · PrequelUI Animate) · https://21st.dev/@infiniterraetincelle/components/spotlight-card
  - Rendu : carte où un halo lumineux doux suit le pointeur.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/infiniterraetincelle/spotlight-card?api_key=$API_KEY_21ST"`
  - Dépendances : motion
  - À adapter : halo couleur de marque très léger (sinon ⚠️ tech sur fond noir).
  - Version légère : `pointermove` → `--x/--y` + `background: radial-gradient(300px at var(--x) var(--y), rgba(…,.12), transparent)` ; repli : halo fixe au centre.
  - Poids : moyen
  - Idéal pour : cartes d'offres, formules d'accompagnement.

- **Mist Card** (Ahmed Raza · movin.design) · https://21st.dev/@movin/components/mist-card
  - Rendu : carte profil en verre coloré dépoli ; un appui fait passer à la personne suivante en fondu.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/movin/mist-card?api_key=$API_KEY_21ST"`
  - Dépendances : aucune déclarée
  - À adapter : teinte du verre tirée de la palette, portraits réels.
  - Version légère : `backdrop-filter: blur(16px)` + fond `rgba` + bascule des portraits en `opacity` au clic ; repli : changement instantané.
  - Poids : léger
  - Idéal pour : présenter l'équipe (salon, cabinet, studio).
  - Origine gratuite : https://movin.design/components/cards/

- **Progressive Blur Card** (waiz) · https://21st.dev/@waleedkibhen/components/progressive-blur-card
  - Rendu : carte photo dont le bas se floute progressivement pour rendre le texte lisible.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/waleedkibhen/progressive-blur-card?api_key=$API_KEY_21ST"`
  - Dépendances : lucide-react
  - À adapter : hauteur du flou, police du titre.
  - Version légère : couche en bas avec `backdrop-filter: blur(12px)` + `mask-image: linear-gradient(to top, #000, transparent)` ; rien à animer.
  - Poids : léger
  - Idéal pour : séjours, soins, ateliers, biens immobiliers. Très premium pour presque rien.

- **Notched Project Card** (Maud Benaddi) · https://21st.dev/@maudbenaddi/components/notched-project-card
  - Rendu : carte projet dont la photo a une encoche arrondie dans un coin, avec la flèche « ouvrir » nichée dedans.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/maudbenaddi/notched-project-card?api_key=$API_KEY_21ST"`
  - Dépendances : lucide-react
  - À adapter : couleur de la pastille flèche, rayon de l'encoche.
  - Version légère : `mask` avec `radial-gradient(circle at 100% 100%, transparent 36px, #000 37px)` sur l'image + bouton rond positionné dans le creux ; flèche qui pivote au survol ; repli : sans rotation.
  - Poids : léger
  - Idéal pour : portfolio créatif, réalisations d'artisan, études de cas consultant.

- **Optimized Tilt Card** (Shaswat Raj) · https://21st.dev/@sh20raj/components/optimized-tilt-card
  - Rendu : carte qui s'incline en 3D sous le pointeur avec un reflet lumineux, tenue au doigt sur téléphone.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/sh20raj/optimized-tilt-card?api_key=$API_KEY_21ST"`
  - Dépendances : aucune
  - À adapter : inclinaison maximale faible (6 à 8°), reflet discret.
  - Version légère : `perspective: 800px` + `transform: rotateX() rotateY()` calculés en `pointermove` dans un `requestAnimationFrame` ; repli : carte à plat.
  - Poids : léger
  - Idéal pour : carte cadeau, produit phare, carte de fidélité, bon d'achat.

- **Destination Card** (Ravi Katiyar) · https://21st.dev/@ravikatiyar162/components/card-21
  - Rendu : grande image de fond, texte en surimpression, légère inclinaison 3D au survol.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ravikatiyar162/card-21?api_key=$API_KEY_21ST"`
  - Dépendances : lucide-react
  - À adapter : dégradé sous texte aux couleurs de marque, bouton d'action.
  - Version légère : image en `object-fit:cover` + dégradé `linear-gradient(to top, rgba(0,0,0,.6), transparent)` + `scale(1.04)` de l'image au survol ; repli : sans zoom.
  - Poids : léger
  - Idéal pour : gîte, agence de voyage locale, lieux d'intervention, offres de séjour.

- **Contact Card** (Shaban · Efferd) · https://21st.dev/@shaban/components/contact-card
  - Rendu : bloc contact propre : coordonnées avec icônes d'un côté, formulaire de l'autre.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/shaban/contact-card?api_key=$API_KEY_21ST"`
  - Dépendances : lucide-react
  - À adapter : téléphone cliquable (`tel:`), horaires, champs réduits au strict minimum.
  - Version légère : grille 2 colonnes + `<form>` natif ; pas d'animation nécessaire.
  - Poids : léger
  - Idéal pour : tous les métiers locaux. Fin de page.
  - Origine gratuite : https://efferd.com

- **Folded Card** (cult/ui) · https://21st.dev/@cult-ui/components/folded-card
  - Rendu : carte avec un coin de papier replié, petites bulles de dialogue, fond quadrillé pointillé.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/cult-ui/folded-card?api_key=$API_KEY_21ST"`
  - Dépendances : next
  - À adapter : retirer les bulles « chatbot », garder le coin plié façon papeterie.
  - Version légère : coin plié = pseudo-élément `::after` triangle (`clip-path: polygon()`) + ombre douce ; repli : rien à animer.
  - Poids : léger
  - Idéal pour : papeterie, créatif, atelier d'écriture, coach (fiches « exercice »).
  - Origine gratuite : https://www.cult-ui.com

## Onglets

- **Sliding Tabs** (ShadcnStore) · https://21st.dev/@shadcnstore/components/motion-sliding-tabs
  - Rendu : onglets avec une pastille qui glisse sous l'onglet actif.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/shadcnstore/motion-sliding-tabs?api_key=$API_KEY_21ST"`
  - Dépendances : aucune déclarée
  - À adapter : couleur de pastille, police.
  - Version légère : un seul `<span>` indicateur positionné via `left/width` lus sur l'onglet actif (`offsetLeft`), `transition: left .3s, width .3s` ; repli : sans transition.
  - Poids : léger
  - Idéal pour : tarifs par formule, menu midi / soir, prestations femme / homme.

- **Underline Tabs** (Cnippet) · https://21st.dev/@cnippet-dev/components/v-tabs-2
  - Rendu : onglets sobres avec un trait de soulignement animé.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/cnippet-dev/v-tabs-2?api_key=$API_KEY_21ST"`
  - Dépendances : aucune
  - À adapter : épaisseur et couleur du trait.
  - Version légère : même indicateur que ci-dessus mais 2 px de haut ; rôles ARIA `tablist/tab/tabpanel` ; repli : sans glissement.
  - Poids : léger
  - Idéal pour : consultant, cabinet, sites éditoriaux. Le plus élégant.
  - Origine gratuite : https://cnippet.dev

- **Tabbed Feature Categories** (Oliver · 7Ovr) · https://21st.dev/@olewandowski1/components/features-4
  - Rendu : section qui bascule une grille de 3 cartes (icône, titre, texte) selon l'onglet choisi.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/olewandowski1/features-4?api_key=$API_KEY_21ST"`
  - Dépendances : aucune déclarée
  - À adapter : catégories du métier (ex. Particuliers / Pros / Collectivités).
  - Version légère : boutons onglets + panneaux `hidden`, fondu `opacity` au changement ; repli : bascule instantanée.
  - Poids : léger
  - Idéal pour : services pour plusieurs publics.

- **Fade Slide Tabs** (Ruixen · Ruixen UI) · https://21st.dev/@ruixen.ui/components/fade-slide-tabs
  - Rendu : le contenu de l'ancien onglet s'efface, le nouveau glisse depuis la droite.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ruixen.ui/fade-slide-tabs?api_key=$API_KEY_21ST"`
  - Dépendances : framer-motion
  - À adapter : glissement court (16 px), durée 250 ms.
  - Version légère : `@keyframes in { from { opacity:0; transform:translateX(16px) } }` sur le panneau affiché ; repli : fondu seul.
  - Poids : moyen
  - Idéal pour : déroulé d'un accompagnement (étape 1, 2, 3), FAQ par thème.
  - Origine gratuite : https://www.ruixen.com

## Effets de texte pour titres

- **Blur Fade** (Dillion Verma · Magic UI) · https://21st.dev/@dillionverma/components/blur-fade
  - Rendu : le texte (ou bloc) apparaît en passant du flou au net, avec léger glissement.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/dillionverma/blur-fade?api_key=$API_KEY_21ST"`
  - Dépendances : framer-motion
  - À adapter : délai en cascade 0,1 s par ligne.
  - Version légère : `@keyframes { from { opacity:0; filter:blur(8px); transform:translateY(8px) } }` déclenché par IntersectionObserver (classe `.is-in`) ; repli : opacité seule.
  - Poids : moyen
  - Idéal pour : tous les titres de section. Le plus sûr.
  - Origine gratuite : https://magicui.design/docs/components/blur-fade

- **Word Pull Up** (Dillion Verma · Magic UI) · https://21st.dev/@dillionverma/components/word-pull-up
  - Rendu : les mots du titre montent un par un depuis le bas.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/dillionverma/word-pull-up?api_key=$API_KEY_21ST"`
  - Dépendances : framer-motion
  - À adapter : délai par mot 60 à 80 ms.
  - Version légère : JS découpe le titre en `<span>` par mot (`style="--i:n"`), chaque span dans un parent `overflow:hidden`, `animation-delay: calc(var(--i) * 70ms)` ; garder le texte complet en `aria-label` ; repli : mots visibles d'emblée.
  - Poids : moyen
  - Idéal pour : titre du hero d'un coach ou d'un consultant.

- **Text Effect** (Julien Thibeaut · Motion Primitives) · https://21st.dev/@ibelick/components/text-effect
  - Rendu : animation par lettre ou par mot avec préréglages (fondu, flou, glissement, échelle).
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ibelick/text-effect?api_key=$API_KEY_21ST"`
  - Dépendances : framer-motion
  - À adapter : préréglage « fade-in-blur » par mot, pas par lettre (plus calme).
  - Version légère : même découpage en spans que Word Pull Up, keyframes au choix ; repli : texte fixe.
  - Poids : moyen
  - Idéal pour : boîte à outils de titres, un seul style par site.
  - Origine gratuite : https://motion-primitives.com/docs/text-effect

- **Text Highlighter** (Daniel Petho · Fancy Components) · https://21st.dev/@danielpetho/components/text-highlighter
  - Rendu : un coup de surligneur balaie un mot clé derrière le texte, au survol ou à l'arrivée à l'écran.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/danielpetho/text-highlighter?api_key=$API_KEY_21ST"`
  - Dépendances : motion
  - À adapter : couleur de surligneur = accent pastel de la marque.
  - Version légère : `background: linear-gradient(accent, accent) no-repeat 0 85% / 0% 40%` → `100% 40%` avec transition, déclenché par IntersectionObserver ; repli : surlignage déjà plein.
  - Poids : moyen
  - Idéal pour : mettre en avant LA promesse (« sans régime », « en 8 semaines »). Coach, bien-être, formateur.
  - Origine gratuite : https://www.fancycomponents.dev/docs/components/text/text-highlighter

- **Text Rotate** (Daniel Petho · Fancy Components) · https://21st.dev/@danielpetho/components/text-rotate/landing-hero
  - Rendu : un mot du titre change en boucle (« pour les mamans / les cadres / les entrepreneures »).
  - Installer : `npx shadcn@latest add "https://21st.dev/r/danielpetho/text-rotate?api_key=$API_KEY_21ST"`
  - Dépendances : motion
  - À adapter : 3 mots max, 2,5 s par mot.
  - Version légère : pile de mots dans un conteneur `overflow:hidden` à hauteur d'une ligne, `setInterval` qui déplace `translateY(-100% * i)` avec transition ; repli : premier mot fixe.
  - Poids : moyen
  - Idéal pour : hero qui parle à plusieurs cibles.
  - Origine gratuite : https://www.fancycomponents.dev/docs/components/text/text-rotate

- **Animated Text Cycle** (thimows) · https://21st.dev/@thimows/components/animated-text-cycle/animated-text-cycle
  - Rendu : liste de mots qui se succèdent en douceur dans un titre, la largeur s'ajuste au mot.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/thimows/animated-text-cycle?api_key=$API_KEY_21ST"` (fiche markdown absente : vérifier la commande sur la page)
  - Dépendances : framer-motion (selon la description)
  - À adapter : couleur du mot changeant.
  - Version légère : comme Text Rotate + transition sur `width` mesurée du mot suivant ; repli : premier mot fixe.
  - Poids : moyen
  - Idéal pour : alternative plus souple à Text Rotate.

- **Typing Animation** (Dillion Verma · Magic UI) · https://21st.dev/@dillionverma/components/typing-animation
  - Rendu : effet machine à écrire, lettre par lettre.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/dillionverma/typing-animation?api_key=$API_KEY_21ST"`
  - Dépendances : aucune
  - À adapter : phrase courte, vitesse 40 à 60 ms par lettre, curseur à la couleur d'accent.
  - Version légère : `width` animée en `steps(n)` avec police à chasse fixe, ou JS qui ajoute une lettre par `setTimeout` ; texte complet en `aria-label` ; repli : phrase entière d'emblée. ⚠️ tech si police code + curseur vert.
  - Poids : léger
  - Idéal pour : citation, question d'accroche (« Et si vous retrouviez de l'énergie ? »).
  - Origine gratuite : https://magicui.design/docs/components/typing-animation

- **Scroll Word Reveal** (Dmitry · GooseUI) · https://21st.dev/@goosen-x/components/gooseui-scroll-word-reveal
  - Rendu : un paragraphe gris dont les mots s'allument un par un au défilement.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/goosen-x/gooseui-scroll-word-reveal?api_key=$API_KEY_21ST"`
  - Dépendances : aucune (CSS scroll timelines, repli sans JS)
  - À adapter : gris de départ et couleur finale de la palette.
  - Version légère : spans par mot + `animation-timeline: view()` avec `animation-range: entry 0% cover 40%` et un décalage par mot ; `@supports not (animation-timeline: view())` = texte plein ; repli reduced-motion : texte plein.
  - Poids : léger
  - Idéal pour : manifeste, histoire du fondateur, « ma philosophie ».

- **Text Scroll Read** (YoucefBnm · Systaliko UI) · https://21st.dev/@youcefbnm/components/text-scroll-read
  - Rendu : texte qui se « lit » au défilement grâce à un masque en dégradé qui avance.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/youcefbnm/text-scroll-read?api_key=$API_KEY_21ST"`
  - Dépendances : motion
  - À adapter : grand corps de texte, 2 à 3 phrases max.
  - Version légère : `background: linear-gradient(90deg, ink 50%, gris 50%) 100% / 200%` + `background-clip:text` dont `background-position` est piloté par `animation-timeline: view()` ; repli : texte encre.
  - Poids : moyen
  - Idéal pour : phrase de positionnement en milieu de page.
  - Origine gratuite : https://systaliko-ui.vercel.app

- **Apple Hello Effect** (Chánh Đại) · https://21st.dev/@ncdai/components/apple-hello-effect
  - Rendu : un mot manuscrit qui s'écrit tout seul, trait par trait, façon « hello » d'Apple.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ncdai/apple-hello-effect?api_key=$API_KEY_21ST"`
  - Dépendances : motion
  - À adapter : remplacer le tracé par « Bonjour » ou la signature du client (chemin SVG).
  - Version légère : `<path>` SVG + `stroke-dasharray: L; stroke-dashoffset: L → 0` en `@keyframes` (L = `getTotalLength()`) ; repli : tracé complet affiché.
  - Poids : moyen
  - Idéal pour : signature du fondateur, « Bienvenue » d'un gîte, pâtisserie, fleuriste.

- **Text Shimmer** (Julien Thibeaut · Motion Primitives) · https://21st.dev/@ibelick/components/text-shimmer
  - Rendu : un reflet lumineux passe sur le texte en boucle.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ibelick/text-shimmer?api_key=$API_KEY_21ST"`
  - Dépendances : framer-motion
  - À adapter : à réserver à un petit libellé (badge, « Nouveau »), jamais au titre.
  - Version légère : `background: linear-gradient(90deg, base 40%, clair 50%, base 60%) / 200%` + `background-clip:text` + `background-position` animé ; repli : couleur unie. ⚠️ tech si utilisé en grand.
  - Poids : moyen
  - Idéal pour : badge « Places limitées », nouvelle collection.
  - Origine gratuite : https://motion-primitives.com/docs/text-shimmer

- **Split Reveal Text** (animbits) · https://21st.dev/@animbits/components/text-split-reveal
  - Rendu : le texte s'ouvre en deux moitiés qui glissent depuis le centre.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/animbits/text-split-reveal?api_key=$API_KEY_21ST"`
  - Dépendances : motion
  - À adapter : un seul titre de page, pas plus.
  - Version légère : deux copies du texte en surimpression, `clip-path: inset(0 0 50% 0)` et `inset(50% 0 0 0)`, chacune part de `translateY(±100%)` ; repli : texte fixe.
  - Poids : moyen
  - Idéal pour : portfolio créatif, studio photo, marque de mode.

## Effets au défilement

- **Scroll Reveal** (Cnippet) · https://21st.dev/@cnippet-dev/components/scroll-reveal
  - Rendu : les éléments apparaissent quand ils entrent à l'écran (une seule fois, réglable).
  - Installer : `npx shadcn@latest add "https://21st.dev/r/cnippet-dev/scroll-reveal?api_key=$API_KEY_21ST"`
  - Dépendances : motion
  - À adapter : un seul style d'entrée sur tout le site.
  - Version légère : IntersectionObserver (`threshold: .15`, `unobserve` après) qui ajoute `.is-in` ; CSS `opacity/transform` en transition ; repli : tout visible.
  - Poids : moyen
  - Idéal pour : la base de toute page vitrine.
  - Origine gratuite : https://cnippet.dev

- **Parallax Scrolling** (Osmo) · https://21st.dev/@osmosupply/components/parallax-scrolling
  - Rendu : hero en couches (fond, milieu, premier plan) qui bougent à des vitesses différentes au défilement.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/osmosupply/parallax-scrolling?api_key=$API_KEY_21ST"`
  - Dépendances : gsap, @studio-freight/lenis
  - À adapter : couches détourées du lieu ou du paysage du client, amplitude faible.
  - Version légère : couches en `position:absolute`, `animation-timeline: scroll()` avec `translateY` différent par couche ; repli : couches figées.
  - Poids : lourd
  - Idéal pour : domaine viticole, gîte nature, paysagiste. (Osmo d'origine = abonnement payant, passer par 21st.dev.)

- **Zoom Parallax** (Shaban · Efferd) · https://21st.dev/@shaban/components/zoom-parallax
  - Rendu : plusieurs images zooment à des vitesses différentes au défilement, effet cinéma.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/shaban/zoom-parallax?api_key=$API_KEY_21ST"`
  - Dépendances : framer-motion
  - À adapter : 5 à 7 photos maxi, compressées.
  - Version légère : conteneur 300vh + scène `sticky`, chaque image avec `animation-timeline: view()` sur `scale(1 → 4)` à des plages différentes ; repli : grille statique.
  - Poids : moyen
  - Idéal pour : restaurant, hôtel, studio photo, lieu événementiel.
  - Origine gratuite : https://efferd.com

- **Sticky Scroll** (UI Layouts) · https://21st.dev/@uilayout.contact/components/sticky-scroll
  - Rendu : sections qui s'épinglent puis se recouvrent au défilement, avec défilement lissé.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/uilayout.contact/sticky-scroll?api_key=$API_KEY_21ST"`
  - Dépendances : lenis
  - À adapter : retirer Lenis si le site n'en a pas besoin (défilement natif = mieux au doigt).
  - Version légère : chaque section `position:sticky; top:0; height:100vh` dans un parent long ; repli : sections empilées normalement.
  - Poids : moyen
  - Idéal pour : 3 étapes d'une méthode, 3 univers d'une boutique.
  - Origine gratuite : https://www.ui-layouts.com

- **Scroll Stacking Cards** (Aakash) · https://21st.dev/@aakashmehra/components/scroll-stacking-cards
  - Rendu : chaque carte monte, se pose au centre et devient nette, celles du dessous reculent et dépassent en haut comme une pile.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/aakashmehra/scroll-stacking-cards?api_key=$API_KEY_21ST"`
  - Dépendances : motion, lucide-react
  - À adapter : retirer le flou (coûteux sur téléphone), garder l'empilement.
  - Version légère : cartes `position:sticky; top: calc(80px + var(--i) * 16px)` + `scale` réduit via `animation-timeline: view()` ; repli : liste simple.
  - Poids : moyen
  - Idéal pour : réalisations, offres, étapes d'un accompagnement.

- **Scroll Progress** (Cnippet) · https://21st.dev/@cnippet-dev/components/scroll-progress
  - Rendu : fine barre en haut de page qui se remplit selon la lecture.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/cnippet-dev/scroll-progress?api_key=$API_KEY_21ST"`
  - Dépendances : motion
  - À adapter : 2 à 3 px, couleur d'accent.
  - Version légère : `.bar { transform-origin:left; animation: grow linear; animation-timeline: scroll(root) }` avec `@keyframes grow { from { transform: scaleX(0) } }` ; repli : inutile (pas de mouvement gênant), sinon masquer.
  - Poids : léger
  - Idéal pour : articles de blog, pages longues (méthode, programme).

- **Container Scroll Animation** (Manu Arora · Aceternity UI) · https://21st.dev/@manuarora700/components/container-scroll-animation
  - Rendu : un grand cadre incliné en 3D se redresse face à soi quand on descend.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/manuarora700/container-scroll-animation?api_key=$API_KEY_21ST"`
  - Dépendances : framer-motion
  - À adapter : mettre une photo du lieu ou une capture du programme en ligne, pas un tableau de bord. ⚠️ tech par défaut (mockup SaaS).
  - Version légère : `perspective` + `rotateX(20deg) → 0` via `animation-timeline: view()` ; repli : cadre à plat.
  - Poids : moyen
  - Idéal pour : formation en ligne, espace membre d'un coach.
  - Origine gratuite : https://ui.aceternity.com/components/container-scroll-animation

- **Scroll animated timeline** (Waqar H. Syed · ibrandify UI) · https://21st.dev/@ibrandify/components/scroll-timeline
  - Rendu : frise verticale ; une ligne se dessine au défilement et les étapes apparaissent une à une.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ibrandify/scroll-timeline?api_key=$API_KEY_21ST"`
  - Dépendances : aucune déclarée
  - À adapter : dates ou étapes du client, pastilles aux couleurs de marque.
  - Version légère : ligne `scaleY(0 → 1)` avec `animation-timeline: view()` sur la section + cartes révélées par IntersectionObserver ; repli : ligne pleine.
  - Poids : léger
  - Idéal pour : histoire de l'entreprise, déroulé d'un chantier, parcours d'accompagnement.

- **Horizontal Feature Reveal** (Hyperiux Vault) · https://21st.dev/@hyperiux/components/horizontal-feature-reveal
  - Rendu : le défilement vertical fait avancer une bande horizontale éditoriale (numéro, titre, texte) avec images en parallaxe.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/hyperiux/horizontal-feature-reveal?api_key=$API_KEY_21ST"`
  - Dépendances : gsap (SplitText)
  - À adapter : la version téléphone empile déjà ; garder 3 à 4 panneaux.
  - Version légère : parent `height: 400vh` + piste `sticky` translatée en X via `animation-timeline: view()` ; téléphone : `overflow-x:auto` + scroll-snap ; repli : panneaux empilés.
  - Poids : lourd
  - Idéal pour : agence créative, architecte, présentation de collections.
  - Origine gratuite : https://hyperiux.com

- **Text Parallax Content (scroll)** (Sonu kumar) · https://21st.dev/@uniquesonu/components/text-parallax-content-scroll
  - Rendu : grande image épinglée qui rétrécit et s'efface pendant qu'un titre monte et se fond par-dessus ; blocs répétables.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/uniquesonu/text-parallax-content-scroll?api_key=$API_KEY_21ST"`
  - Dépendances : react-icons, framer-motion
  - À adapter : 2 à 3 blocs max, texte lisible sur l'image.
  - Version légère : image `sticky` avec `scale(1 → .85)` + `opacity` pilotés par `animation-timeline: view()`, titre en `translateY` sur la même timeline ; repli : image puis texte.
  - Poids : moyen
  - Idéal pour : « Notre histoire », savoir-faire, valeurs d'un artisan.

- **Sticky Services Stack** (Syed) · https://21st.dev/@abushaidislam7/components/sticky-services-stack
  - Rendu : services empilés en couches au défilement, titres révélés par masque, les couches passées s'assombrissent.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/abushaidislam7/sticky-services-stack?api_key=$API_KEY_21ST"`
  - Dépendances : framer-motion
  - À adapter : 3 à 5 services, assombrissement léger.
  - Version légère : panneaux `sticky` + `filter: brightness()` décroissant via `animation-timeline: view()` ; repli : liste simple.
  - Poids : moyen
  - Idéal pour : page Services d'un artisan, d'une agence, d'un cabinet.

- **Svg follow scroll** (reuno-ui) · https://21st.dev/@reuno-ui/components/svg-follow-scroll
  - Rendu : un trait SVG se dessine le long de la page au fil du défilement.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/reuno-ui/svg-follow-scroll?api_key=$API_KEY_21ST"`
  - Dépendances : framer-motion
  - À adapter : trait fin, couleur d'accent, tracé qui relie les étapes.
  - Version légère : `stroke-dasharray` + `stroke-dashoffset` lié au défilement via `animation-timeline: view()` ; repli : trait déjà dessiné.
  - Poids : moyen
  - Idéal pour : parcours client, « comment ça se passe », cartes de randonnée, fil de couture.

## Fonds subtils

- **Background snippets · radial** (Julien Thibeaut · Background Snippets) · https://21st.dev/@ibelick/components/background-snippets/background-radial
  - Rendu : fond uni avec une tache de lumière radiale douce.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ibelick/background-snippets?api_key=$API_KEY_21ST"`
  - Dépendances : aucune
  - À adapter : couleur de la tache = teinte de marque à faible opacité.
  - Version légère : `background: radial-gradient(60% 50% at 50% 0%, rgba(…,.15), transparent), var(--bg)` ; rien à animer.
  - Poids : léger
  - Idéal pour : hero de n'importe quel métier. Le plus simple.
  - Origine gratuite : https://bg.ibelick.com

- **Dot Pattern** (Dillion Verma · Magic UI) · https://21st.dev/@dillionverma/components/dot-pattern
  - Rendu : trame de petits points en fond, réglable en Tailwind.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/dillionverma/dot-pattern?api_key=$API_KEY_21ST"`
  - Dépendances : aucune
  - À adapter : points gris très clairs, fondu sur les bords.
  - Version légère : `background-image: radial-gradient(#0001 1px, transparent 1px); background-size: 20px 20px` + `mask-image: radial-gradient(ellipse, #000 40%, transparent 75%)` ; rien à animer.
  - Poids : léger
  - Idéal pour : consultant, formateur, papeterie, section « méthode ».
  - Origine gratuite : https://magicui.design/docs/components/dot-pattern

- **Grid Pattern** (Dillion Verma · Magic UI) · https://21st.dev/@dillionverma/components/grid-pattern
  - Rendu : quadrillage fin en SVG derrière le contenu.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/dillionverma/grid-pattern?api_key=$API_KEY_21ST"`
  - Dépendances : aucune
  - À adapter : lignes à 5 % d'opacité, masque en fondu. ⚠️ tech si sur fond noir.
  - Version légère : deux `linear-gradient` croisés (1 px) en `background-size: 32px 32px` + `mask-image` ; rien à animer.
  - Poids : léger
  - Idéal pour : architecte, menuisier, artisan de précision (effet « plan »).
  - Origine gratuite : https://magicui.design/docs/components/grid-pattern

- **Amber Glow Background** (meghtrix) · https://21st.dev/@meghtrix/components/gradient-backgrounds/amber-glow-background
  - Rendu : fond clair réchauffé par une lueur ambrée diffuse.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/meghtrix/gradient-backgrounds?api_key=$API_KEY_21ST"`
  - Dépendances : aucune
  - À adapter : la collection contient plusieurs teintes (vert, rose, bleu) : prendre celle de la palette.
  - Version légère : 2 `radial-gradient` superposés aux tons chauds sur fond crème ; rien à animer.
  - Poids : léger
  - Idéal pour : bien-être, boulangerie, cosmétique naturelle.

- **Mesh Gradient** (Dmitry · GooseUI) · https://21st.dev/@goosen-x/components/gooseui-mesh-gradient
  - Rendu : taches de couleur floutées qui dérivent lentement, avec grain de film, en pur CSS.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/goosen-x/gooseui-mesh-gradient?api_key=$API_KEY_21ST"`
  - Dépendances : aucune
  - À adapter : 2 à 3 couleurs pastel de la palette, dérive très lente (20 s et plus).
  - Version légère : 3 `div` rondes `filter: blur(80px)` animées en `@keyframes` translate + couche grain (SVG `feTurbulence` en `background-image`, `opacity:.08`) ; repli : taches figées.
  - Poids : léger
  - Idéal pour : coach, thérapeute, sophrologue, marque de cosmétique.

- **Aurora** (kevingirelli · delego) · https://21st.dev/@kevingirelli/components/aurora
  - Rendu : lumière douce multicolore qui dérive lentement derrière un hero ou une carte.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/kevingirelli/aurora?api_key=$API_KEY_21ST"`
  - Dépendances : aucune déclarée
  - À adapter : couleurs pâles sur fond clair (sur fond noir = ⚠️ tech).
  - Version légère : `conic-gradient` flouté (`filter: blur(60px)`) animé en `rotate` lent ; repli : figé.
  - Poids : léger
  - Idéal pour : yoga, méditation, naturopathe, photographe de naissance.

- **Noise Texture** (meghtrix) · https://21st.dev/@meghtrix/components/background-components/noise-texture
  - Rendu : grain fin type papier photo posé sur le fond.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/meghtrix/background-components?api_key=$API_KEY_21ST"`
  - Dépendances : aucune
  - À adapter : opacité 4 à 8 %.
  - Version légère : `body::before` fixe avec `background-image: url("data:image/svg+xml,…feTurbulence…")`, `pointer-events:none`, `opacity:.06` ; rien à animer.
  - Poids : léger
  - Idéal pour : tous. Donne le côté « imprimé » qui fait premium.

- **BG Patterns** (Shaban · Efferd) · https://21st.dev/@shaban/components/bg-pattern
  - Rendu : 6 motifs (points, grille, lignes…) et 8 masques de fondu, en pur dégradé CSS.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/shaban/bg-pattern?api_key=$API_KEY_21ST"`
  - Dépendances : aucune
  - À adapter : un seul motif par site, masque en fondu vers le bas.
  - Version légère : `repeating-linear-gradient` ou `radial-gradient` + `mask-image` ; rien à animer.
  - Poids : léger
  - Idéal pour : fonds de sections alternées, bandeau d'appel à l'action.
  - Origine gratuite : https://efferd.com

## Effets d'image

- **Image Comparison** (Julien Thibeaut · Motion Primitives) · https://21st.dev/@ibelick/components/image-comparison
  - Rendu : deux photos superposées avec une poignée à glisser pour comparer avant / après.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ibelick/image-comparison?api_key=$API_KEY_21ST"`
  - Dépendances : framer-motion
  - À adapter : poignée large au doigt (44 px), libellés « Avant / Après ».
  - Version légère : image du dessus en `clip-path: inset(0 calc(100% - var(--pos)) 0 0)` + `<input type="range">` invisible qui met à jour `--pos` (accessible au clavier et au doigt) ; repli : aucun mouvement automatique.
  - Poids : moyen
  - Idéal pour : rénovation, coiffure, esthétique, nettoyage, jardin, retouche photo.
  - Origine gratuite : https://motion-primitives.com/docs/image-comparison

- **Before after comparison** (Waqar H. Syed · ibrandify UI) · https://21st.dev/@ibrandify/components/before-after-comparison
  - Rendu : comparateur avant / après avec poignée, onglets pour basculer vite, navigation clavier.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ibrandify/before-after-comparison?api_key=$API_KEY_21ST"`
  - Dépendances : aucune déclarée
  - À adapter : plusieurs paires (une par chantier) via les onglets.
  - Version légère : même recette `range` + `clip-path` ; boutons Avant / Après qui posent `--pos` à 0 % ou 100 % ; repli : sans transition.
  - Poids : léger
  - Idéal pour : peintre, carreleur, paysagiste, home staging.

- **Image Zoom** (terra vidhal · PrequelUI Animate) · https://21st.dev/@infiniterraetincelle/components/image-zoom
  - Rendu : zoom qui suit le pointeur, loupe ronde, molette, glisser pour se déplacer, mode comparaison.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/infiniterraetincelle/image-zoom?api_key=$API_KEY_21ST"`
  - Dépendances : motion
  - À adapter : garder seulement le zoom au survol + loupe, image haute définition.
  - Version légère : `transform-origin` = position du pointeur + `scale(2)` au survol ; téléphone : ouverture plein écran avec pincement natif ; repli : pas de zoom auto.
  - Poids : moyen
  - Idéal pour : bijoutier, céramiste, couturière, boutique (voir la matière).

- **Hover Reveal** (kevingirelli · delego) · https://21st.dev/@kevingirelli/components/hover-reveal
  - Rendu : un cercle doux suit le pointeur et dévoile une seconde image sous la première (photo sous croquis).
  - Installer : `npx shadcn@latest add "https://21st.dev/r/kevingirelli/hover-reveal?api_key=$API_KEY_21ST"`
  - Dépendances : aucune déclarée
  - À adapter : au doigt, révéler au toucher-glisser ou afficher les deux images côte à côte.
  - Version légère : image du dessus avec `mask-image: radial-gradient(circle 120px at var(--x) var(--y), transparent 0, #000 100%)`, `--x/--y` en `pointermove` ; repli : image du dessous visible au clic.
  - Poids : léger
  - Idéal pour : architecte (plan / réalisation), tatoueur (croquis / peau), décorateur.

- **Scroll Reveal Image** (unlumen · Unlumen UI) · https://21st.dev/@unlumen/components/scroll-reveal-image
  - Rendu : en entrant à l'écran, l'image s'élargit, dézoome et ses coins s'arrondissent avec un effet ressort.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/unlumen/scroll-reveal-image?api_key=$API_KEY_21ST"`
  - Dépendances : next, framer-motion
  - À adapter : rayon final de la fiche de style.
  - Version légère : `animation-timeline: view()` sur `width: 70% → 100%`, `border-radius` et `scale(1.2 → 1)` de l'image interne ; repli : image finale.
  - Poids : moyen
  - Idéal pour : grande photo d'ambiance entre deux sections.

- **Iris Scroll** (ReactHive · ReactHive UI) · https://21st.dev/@reacthive/components/iris-scroll
  - Rendu : une petite pastille photo dans une ligne de gros texte ; au défilement, elle s'ouvre jusqu'à remplir l'écran.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/reacthive/iris-scroll?api_key=$API_KEY_21ST"`
  - Dépendances : aucune déclarée
  - À adapter : une seule fois par site, photo forte.
  - Version légère : scène `sticky` + image en `clip-path: circle(4% at 50% 50%) → circle(75%)` via `animation-timeline: view()` ; repli : photo plein cadre sous le texte.
  - Poids : moyen
  - Idéal pour : ouverture de « Notre lieu », créatif, restaurant gastronomique.

- **SVG Clip Mask** (Eduardo Calvo · SmoothUI) · https://21st.dev/@educalvolpz/components/svg-clip-mask
  - Rendu : photo vue à travers une forme (arche, goutte, vague, losange) qui peut se transformer en boucle, au défilement ou au survol.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/educalvolpz/svg-clip-mask?api_key=$API_KEY_21ST"`
  - Dépendances : motion
  - À adapter : forme en arche, statique ou très lente.
  - Version légère : `clip-path: path()` ou `mask` avec un SVG d'arche (`border-radius: 999px 999px 0 0` suffit souvent) ; repli : forme fixe.
  - Poids : moyen
  - Idéal pour : portrait du praticien, spa, fleuriste, mariage. Très tendance « bien-être ».
  - Origine gratuite : https://smoothui.dev

- **Hover Image List** (Eduardo Calvo · SmoothUI) · https://21st.dev/@educalvolpz/components/hover-image-list
  - Rendu : liste de lignes (prestations, projets) ; au survol, une photo d'aperçu apparaît près du curseur avec un léger effet ressort.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/educalvolpz/hover-image-list?api_key=$API_KEY_21ST"`
  - Dépendances : motion, lucide-react
  - À adapter : sur téléphone, vignette fixe à droite de chaque ligne.
  - Version légère : une `<img>` `position:fixed` déplacée en `pointermove` avec interpolation (lerp dans `requestAnimationFrame`), `src` changé par ligne ; `@media (hover:none)` = vignettes en ligne ; repli : pas de suivi.
  - Poids : moyen
  - Idéal pour : carte des soins, liste de réalisations, menu de restaurant, portfolio.
  - Origine gratuite : https://smoothui.dev

## Curseurs, survols et micro-interactions

- **Magnetic** (Julien Thibeaut · Motion Primitives) · https://21st.dev/@ibelick/components/magnetic
  - Rendu : le bouton est légèrement attiré par le curseur quand on s'en approche.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ibelick/magnetic?api_key=$API_KEY_21ST"`
  - Dépendances : motion
  - À adapter : force faible (0,2 à 0,3), seulement sur le bouton principal.
  - Version légère : `pointermove` sur une zone autour du bouton → `transform: translate(dx*.25, dy*.25)`, retour en transition au `pointerleave` ; ignoré si `(hover:none)` ; repli : désactivé.
  - Poids : moyen
  - Idéal pour : bouton « Réserver » / « Prendre rendez-vous ».
  - Origine gratuite : https://motion-primitives.com/docs/magnetic

- **Arrow Fill Button** (Hyperiux Vault) · https://21st.dev/@hyperiux/components/arrow-fill-button
  - Rendu : bouton pilule dont un cercle de couleur se remplit au survol, le texte change de couleur et une flèche glisse.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/hyperiux/arrow-fill-button?api_key=$API_KEY_21ST"`
  - Dépendances : lucide-react
  - À adapter : orange d'origine → couleur d'accent de la marque.
  - Version légère : `::before` rond en `scale(0) → scale(1)` depuis la gauche (`transform-origin`) sous le texte + flèche en `translateX` ; repli : changement de couleur sans animation.
  - Poids : léger
  - Idéal pour : tous les appels à l'action.
  - Origine gratuite : https://hyperiux.com

- **Interactive Hover Button** (Rama · fancy-ui) · https://21st.dev/@rama/components/fancy-interactive-hover-button
  - Rendu : un petit point devient un cercle qui remplit le bouton, le texte roule vers le haut et revient avec une flèche.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/rama/fancy-interactive-hover-button?api_key=$API_KEY_21ST"`
  - Dépendances : aucune
  - À adapter : couleurs du point et du remplissage.
  - Version légère : point `::before` qui passe de `scale(1)` à `scale(30)` + texte dupliqué dans un `overflow:hidden` qui glisse de `-100%` ; repli : couleur seule.
  - Poids : léger
  - Idéal pour : bouton principal d'un créatif ou d'une boutique.

- **Text Roll** (Julien Thibeaut · Motion Primitives) · https://21st.dev/@ibelick/components/text-roll
  - Rendu : au survol, les lettres d'un lien roulent une à une et laissent place à la même étiquette.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ibelick/text-roll?api_key=$API_KEY_21ST"`
  - Dépendances : motion
  - À adapter : seulement sur les liens du menu.
  - Version légère : lettres en spans avec `--i`, `text-shadow: 0 1.2em currentColor` + `translateY(-1.2em)` au survol avec `transition-delay: calc(var(--i)*20ms)` ; repli : soulignement simple.
  - Poids : moyen
  - Idéal pour : menu d'un portfolio, d'un studio, d'une agence.
  - Origine gratuite : https://motion-primitives.com/docs/text-roll

- **Animated Tooltip** (Md Shejan Mahamud · Joly UI) · https://21st.dev/@dev.shejanmahamud/components/animated-tooltip
  - Rendu : bulle d'info qui apparaît en fondu ou ressort au survol / focus, avec variantes image ou statut.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/dev.shejanmahamud/animated-tooltip?api_key=$API_KEY_21ST"`
  - Dépendances : motion
  - À adapter : bulle crème, petite flèche, ouverture au tap sur téléphone.
  - Version légère : Popover API (`popover` + `popovertarget`) ou `:hover/:focus-visible` sur un `role="tooltip"` en `opacity/translateY` ; repli : apparition sans mouvement.
  - Poids : moyen
  - Idéal pour : visages de l'équipe, labels et certifications, termes techniques.

- **Image Mouse Trail** (UI Layouts) · https://21st.dev/@uilayout.contact/components/image-mousetrail-without-component
  - Rendu : en bougeant la souris sur le hero, une traînée de photos apparaît et disparaît derrière le curseur.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/uilayout.contact/image-mousetrail-without-component?api_key=$API_KEY_21ST"`
  - Dépendances : aucune
  - À adapter : désactivé au doigt, 6 à 10 photos, apparition espacée.
  - Version légère : à chaque 80 px parcourus en `pointermove`, cloner une `<img>` à la position, animer `opacity/scale` avec `Element.animate()` puis la retirer ; `(hover:none)` = grille fixe ; repli : grille fixe.
  - Poids : léger
  - Idéal pour : photographe, créatif, fleuriste, traiteur (ludique).
  - Origine gratuite : https://www.ui-layouts.com

- Curseurs entiers remplacés (Smooth Cursor de Magic UI https://21st.dev/@dillionverma/components/smooth-cursor, Cursor Follower de UI Layouts https://21st.dev/@uilayout.contact/components/cursor-follower) : vérifiés, mais déconseillés pour une petite entreprise. Inutiles au doigt, gênants pour l'accessibilité. ⚠️ tech. À n'utiliser que sur un portfolio créatif, et jamais en masquant le curseur natif.

## Écrans de chargement et transitions de page

- **Page Transition** (Subhan Uddin · amicro) · https://21st.dev/@su2491251/components/page-transition
  - Rendu : voile plein écran qui passe entre deux pages en escalier, vague ou fondu.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/su2491251/page-transition?api_key=$API_KEY_21ST"`
  - Dépendances : framer-motion
  - À adapter : style « fondu » ou « escalier » à 3 bandes maxi, couleur de marque, 400 ms.
  - Version légère : View Transitions entre pages (`@view-transition { navigation: auto }` + `::view-transition-old/new(root)` en fondu) ; repli : `@media (prefers-reduced-motion)` → `animation: none`.
  - Poids : moyen
  - Idéal pour : site multi-pages d'un créatif ou d'un lieu.

- **Text Reveal Preloader** (Dot) · https://21st.dev/@dharunkumar290/components/text-reveal-preloader
  - Rendu : des mots montent lettre par lettre (nom de la marque) puis l'écran s'ouvre sur la page.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/dharunkumar290/text-reveal-preloader?api_key=$API_KEY_21ST"`
  - Dépendances : framer-motion
  - À adapter : durée totale sous 1,5 s, une seule fois par visite (`sessionStorage`).
  - Version légère : overlay fixe avec le nom en spans animés, puis `clip-path: inset(0 0 100% 0)` pour lever le voile ; retiré au `load` ; repli : pas d'overlay du tout.
  - Poids : moyen
  - Idéal pour : marque à forte identité (créateur, boutique de mode, restaurant).

- **Block Transition** (Hyperiux Vault) · https://21st.dev/@hyperiux/components/block-transition
  - Rendu : des rangées de blocs se ferment depuis les côtés, couvrent la vue pendant le changement de contenu, puis s'ouvrent.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/hyperiux/block-transition?api_key=$API_KEY_21ST"`
  - Dépendances : gsap
  - À adapter : 4 rangées, couleur de marque ; prévoit déjà un repli fondu en mouvement réduit.
  - Version légère : 4 `div` en `scaleX(0 → 1)` décalées (`transition-delay`) puis inverse ; repli : fondu.
  - Poids : lourd
  - Idéal pour : changer de contenu dans une même page (galerie par catégorie, portfolio).
  - Origine gratuite : https://hyperiux.com

- **Skeleton Loader** (Subhan Uddin · amicro) · https://21st.dev/@su2491251/components/amicro-skeleton-loader
  - Rendu : formes grises qui pulsent à la place du contenu pendant son chargement.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/su2491251/amicro-skeleton-loader?api_key=$API_KEY_21ST"`
  - Dépendances : framer-motion
  - À adapter : teinte du gris = fond de la palette assombri.
  - Version légère : `background: linear-gradient(90deg, #eee, #f6f6f6, #eee) / 200%` animé en `background-position` ; repli : gris fixe.
  - Poids : léger en vanilla, moyen en React
  - Idéal pour : galerie ou flux Instagram chargés après coup, prise de rendez-vous intégrée.

- Vérifiés mais écartés pour une petite entreprise : Velvet Curtain Page Transition (https://21st.dev/@aakashmehra/components/velvet-curtain, rideau de théâtre en WebGL, lourd ⚠️ tech sauf théâtre / salle de spectacle) et Warped Circle Transition (https://21st.dev/@educalvolpz/components/warped-circle-transition, cercle ondulé, léger, possible pour un créatif).
