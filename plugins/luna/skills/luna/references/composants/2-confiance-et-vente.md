# Composants · Confiance et vente

Source : 21st.dev, relevé du 16/12/2026. Chaque composant : version React (installée telle quelle) ou version légère en HTML simple.

Mode d'emploi :
- Luna choisit au cas par cas : **Installer** (Next.js + React + Tailwind + shadcn, composant tel quel) ou **Version légère** (HTML/CSS/JS vanilla).
- Toutes les URLs d'installation 21st.dev exigent une clé : `export API_KEY_21ST=...` puis ajouter `?api_key=$API_KEY_21ST` à la fin de l'URL (clé jamais écrite dans un fichier, quota limité en gratuit). Quand une **Origine gratuite** est indiquée, installer depuis là : pas de limite.
- **À adapter** : brancher couleurs (variables `--primary`, `--background`, `--muted`…) et polices sur la fiche de style du client. Remplacer toutes les images/avis/chiffres d'exemple par du vrai.
- Formulaires : envoi via Formspree (le plus simple), Resend dans une route API Next.js (`app/api/contact/route.ts`), ou Netlify Forms en export statique. En version légère : `action` Formspree, `mailto:` ou lien `https://wa.me/<numéro>?text=` construit en JS.
- **Poids** : léger = zéro dépendance ou icônes seules · moyen = framer-motion / motion · lourd = 3D, d3, globe, plusieurs librairies.

## Témoignages / avis

- **Testimonials with Marquee** (Serafim) · https://21st.dev/@serafimcloud/components/testimonials-with-marquee
  - Rendu : titre + bande de cartes d'avis qui défile en boucle, pause au survol.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/serafimcloud/testimonials-with-marquee"` · Dépendances : aucune · À adapter : couleur des cartes, police des citations.
  - Version légère : piste flex dupliquée 2 fois, `@keyframes` translateX(-50%) en boucle, `animation-play-state: paused` sur `:hover`, masque `mask-image: linear-gradient` sur les bords.
  - Poids : léger
  - Idéal pour : coach, consultant, boutique avec beaucoup d'avis courts.

- **Animated Testimonials** (Manu Arora, Aceternity UI) · https://21st.dev/@manuarora700/components/animated-testimonials
  - Rendu : photo du client qui pivote en 3D en pile, citation qui apparaît mot par mot, flèches.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/manuarora700/animated-testimonials"` · Dépendances : framer-motion, @tabler/icons-react · À adapter : fond, police de la citation.
  - Origine gratuite : https://ui.aceternity.com/components/animated-testimonials
  - Version légère : photos empilées en `position:absolute` avec `rotate` aléatoire et `z-index` changé au clic ; texte découpé en `<span>` avec `animation-delay` croissant.
  - Poids : moyen
  - Idéal pour : coach, bien-être, praticien avec 3 à 6 témoignages forts avec photo.

- **Staggered Testimonials Grid** (Shaban, Efferd) · https://21st.dev/@shaban/components/testimonials-3
  - Rendu : grille de cartes d'avis décalées en hauteur, guillemets, avatars, coins décoratifs.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/shaban/testimonials-3"` · Dépendances : aucune · À adapter : couleur des coins, bordures.
  - Origine gratuite : https://efferd.com
  - Version légère : `columns: 3` (maçonnerie CSS) ou grille avec `margin-top` décalé sur la colonne du milieu ; coins en pseudo-éléments `::before/::after`.
  - Poids : léger
  - Idéal pour : artisan, service local, tout site avec 6 à 12 avis.

- **Split Testimonial** (Jatin Yadav) · https://21st.dev/@jatin-yadav05/components/split-testimonial
  - Rendu : moitié photo, moitié texte ; bouton suivant qui change photo et citation ensemble.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/jatin-yadav05/split-testimonial"` · Dépendances : framer-motion, lucide-react · À adapter : ratio photo, police.
  - Version légère : grille 2 colonnes, tableau JS d'avis, au clic fondu `opacity` + `transform` via classe, `aria-live="polite"` sur le texte.
  - Poids : moyen
  - Idéal pour : consultant, coach, studio créatif (témoignage premium).

- **Image Testimonial Grid** (Ravi Katiyar) · https://21st.dev/@ravikatiyar162/components/image-testimonial-grid
  - Rendu : cartes façon Pinterest, grande photo de fond, nom et citation en surimpression.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ravikatiyar162/image-testimonial-grid"` · Dépendances : framer-motion · À adapter : dégradé de lisibilité, polices.
  - Version légère : `columns` CSS, carte en `position:relative` avec image `object-fit:cover` et calque `linear-gradient(transparent, rgba(0,0,0,.7))` sous le texte.
  - Poids : moyen
  - Idéal pour : bien-être, voyage, photographe, salon (clients en situation).

- **Single Voice Spotlight Testimonial** (Oliver) · https://21st.dev/@olewandowski1/components/testimonials-2
  - Rendu : une seule grande citation, avatar en noir et blanc, 3 chiffres de résultat dessous.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/olewandowski1/testimonials-2"` · Dépendances : @remixicon/react · À adapter : taille de la citation, couleur des chiffres.
  - Version légère : `<figure><blockquote>` en `font-size: clamp()`, `<img>` avec `filter: grayscale(1)`, rangée de 3 chiffres en grille.
  - Poids : léger
  - Idéal pour : consultant, coach business (un cas client chiffré).

- **Testimonial Rotator** (Dmitry, GooseUI) · https://21st.dev/@goosen-x/components/gooseui-testimonial-rotator
  - Rendu : rangée d'avatars, l'actif porte un anneau de progression qui se remplit avant l'avis suivant ; fondu entre citations.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/goosen-x/gooseui-testimonial-rotator"` · Dépendances : aucune · À adapter : couleur de l'anneau.
  - Version légère : anneau en `conic-gradient` animé via `@property --p` ; `setInterval` qui change l'actif, pause sur `:hover`/`:focus-within`.
  - Poids : léger
  - Idéal pour : coach, thérapeute, cabinet (4 à 6 avis avec visage).

- **Editorial Testimonial** (Jatin Yadav) · https://21st.dev/@jatin-yadav05/components/editorial-testimonial
  - Rendu : citation façon magazine, très grosse typo, nom discret.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/jatin-yadav05/editorial-testimonial"` · Dépendances : next, lucide-react · À adapter : police serif ou display de la marque.
  - Version légère : `<blockquote>` en grosse police serif, guillemet géant en `::before` positionné, `text-wrap: balance`.
  - Poids : léger
  - Idéal pour : architecte, designer, artisan haut de gamme.

- **Centered Testimonial** (Shaban, Efferd) · https://21st.dev/@shaban/components/testimonials-1
  - Rendu : logo de l'entreprise cliente, citation centrée, nom, rôle, avatar.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/shaban/testimonials-1"` · Dépendances : aucune · À adapter : logo client, police.
  - Origine gratuite : https://efferd.com
  - Version légère : bloc centré `max-width: 60ch`, `<figure>` + `<figcaption>` avec avatar rond.
  - Poids : léger
  - Idéal pour : consultant B2B, agence, freelance (un client entreprise connu).

- **Testimonial Coverflow** (Holo) · https://21st.dev/@vovalopuh13/components/testimonial-coverflow
  - Rendu : carrousel 3D en éventail, on glisse avec élan, cartes floutées selon la distance.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/vovalopuh13/testimonial-coverflow"` · Dépendances : framer-motion, lucide-react · À adapter : couleur des cartes et des points.
  - Version légère : `scroll-snap-type: x mandatory` + JS qui calcule la distance au centre et applique `rotateY` / `filter: blur()` par carte au scroll.
  - Poids : moyen
  - Idéal pour : boutique, créatif, restaurant (beaucoup d'avis, côté spectacle).

- **Receipt Print Testimonials** (Systra Tools) · https://21st.dev/@systra-tools/components/receipt-print-testimonials
  - Rendu : chaque avis sort d'une petite imprimante comme un ticket de caisse, étoiles et code-barres.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/systra-tools/receipt-print-testimonials"` · Dépendances : framer-motion, lucide-react · À adapter : police mono, couleur papier.
  - Origine gratuite : https://systra.tools
  - Version légère : ticket en `clip-path` dentelé, animation `translateY` depuis une fente (`overflow:hidden`), déclenchée par IntersectionObserver.
  - Poids : moyen
  - Idéal pour : boulangerie, café, commerce de proximité, boutique (ton ludique).

- **Animated Cards Stack** (YoucefBnm, Systaliko UI) · https://21st.dev/@youcefbnm/components/animated-cards-stack
  - Rendu : cartes d'avis qui s'empilent une à une au défilement.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/youcefbnm/animated-cards-stack"` · Dépendances : motion, class-variance-authority · À adapter : couleurs des cartes.
  - Version légère : cartes en `position: sticky; top: calc(10vh + n*1rem)` ; option `animation-timeline: view()` pour le rétrécissement.
  - Poids : moyen
  - Idéal pour : coach, formation, bien-être (parcours en 3-5 histoires).

## Logos clients / presse / labels

- **Infinite Slider** (Julien Thibeaut, Motion Primitives) · https://21st.dev/@ibelick/components/infinite-slider
  - Rendu : bande de logos qui défile en boucle, ralentit au survol.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ibelick/infinite-slider"` · Dépendances : framer-motion, react-use-measure · À adapter : vitesse, logos en `grayscale`.
  - Origine gratuite : https://motion-primitives.com/docs/infinite-slider
  - Version légère : contenu dupliqué, `@keyframes` translateX(-50%) linéaire infini, masque dégradé sur les bords, `prefers-reduced-motion` coupe l'animation.
  - Poids : moyen
  - Idéal pour : « Vu dans » presse, partenaires, labels (Qualibat, RGE, Bio).

- **Logo Cloud 2** (Shaban, Efferd) · https://21st.dev/@shaban/components/logo-cloud-2
  - Rendu : grille de logos séparés par des bordures fines avec petits « + » aux intersections.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/shaban/logo-cloud-2"` · Dépendances : lucide-react · À adapter : couleur des traits.
  - Origine gratuite : https://efferd.com
  - Version légère : grille CSS avec `border` partagés (`gap:0`), « + » en pseudo-éléments absolus sur les coins.
  - Poids : léger
  - Idéal pour : consultant, agence, formateur (6 à 8 clients).

- **Logo Cloud with CTA Card** (shadcnui-blocks) · https://21st.dev/@shadcnui-blocks/components/logo-cloud-14
  - Rendu : carte « Ils nous font confiance » avec bouton, à côté d'une grille de logos.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/shadcnui-blocks/logo-cloud-14"` · Dépendances : lucide-react · À adapter : texte et couleur de la carte.
  - Origine gratuite : https://www.shadcnui-blocks.com
  - Version légère : grille `grid-template-columns: 1fr 2fr`, carte CTA à gauche, logos en sous-grille.
  - Poids : léger
  - Idéal pour : prestataire B2B, consultant (logos + appel à l'action direct).

- **Logo Carousel** (cult ui) · https://21st.dev/@cult-ui/components/logo-carousel
  - Rendu : quelques emplacements fixes dont les logos se remplacent un à un en fondu vertical.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/cult-ui/logo-carousel"` · Dépendances : framer-motion · À adapter : nombre de colonnes, taille des logos.
  - Origine gratuite : https://www.cult-ui.com/docs/components/logo-carousel
  - Version légère : N cases, `setInterval` qui remplace le logo d'une case au hasard avec transition `opacity` + `translateY` + `filter: blur`.
  - Poids : moyen
  - Idéal pour : beaucoup de logos dans peu de place (presse, partenaires).

- **Animated Logo Rolodex** (uniquesonu) · https://21st.dev/@uniquesonu/components/animated-logo-rolodex
  - Rendu : logos qui tournent comme un rolodex, chacun sur sa couleur de fond.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/uniquesonu/animated-logo-rolodex"` · Dépendances : framer-motion, react-icons, tailwind-merge · À adapter : couleurs de fond par logo.
  - Version légère : pile de logos avec `rotateX` + `transform-origin: bottom`, rotation toutes les 2 s via classe JS.
  - Poids : moyen
  - Idéal pour : créatif, événementiel, petit badge « vu dans » dans un hero.

## Chiffres clés / statistiques / compteurs

- **Number Ticker** (Dillion Verma, Magic UI) · https://21st.dev/@dillionverma/components/number-ticker
  - Rendu : chiffre qui compte jusqu'à sa valeur quand il apparaît.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/dillionverma/number-ticker"` · Dépendances : framer-motion · À adapter : police chiffres (`tabular-nums`).
  - Origine gratuite : https://magicui.design/docs/components/number-ticker
  - Version légère : IntersectionObserver + `requestAnimationFrame` avec easing, `Intl.NumberFormat('fr-FR')`, `font-variant-numeric: tabular-nums`.
  - Poids : moyen
  - Idéal pour : tous (« 350 clients », « 15 ans », « 4,9/5 »).

- **Stats Bento** (UI Layouts) · https://21st.dev/@uilayout.contact/components/stats-bento
  - Rendu : grille bento de cartes de tailles variées (part de marché, croissance, prix, note).
  - Installer : `npx shadcn@latest add "https://21st.dev/r/uilayout.contact/stats-bento"` · Dépendances : aucune · À adapter : couleurs des cartes.
  - Origine gratuite : https://ui-layouts.com
  - Version légère : `grid-template-areas` avec cartes `span 2`, chiffres en grande police.
  - Poids : léger
  - Idéal pour : consultant, agence, entreprise établie (prix, années, note).

- **Number Ticker Social Proof** (ShadcnSpace) · https://21st.dev/@shadcnspace/components/number-ticker-06
  - Rendu : pile d'avatars + compteur « personnes inscrites » qui augmente.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/shadcnspace/number-ticker-06"` · Dépendances : @number-flow/react · À adapter : avatars réels, libellé.
  - Origine gratuite : https://shadcnspace.com
  - Version légère : avatars avec `margin-left` négatif et bordure blanche, compteur JS (rAF) à côté.
  - Poids : léger
  - Idéal pour : coach, atelier, newsletter, liste d'attente.

- **About Us Impact Stats** (ShadcnSpace) · https://21st.dev/@shadcnspace/components/about-us-section-01
  - Rendu : section « À propos » avec titre fort, pastilles de valeurs et compteurs animés.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/shadcnspace/about-us-section-01"` · Dépendances : lucide-react · À adapter : valeurs, couleurs des pastilles.
  - Origine gratuite : https://shadcnspace.com
  - Version légère : 2 colonnes texte + grille de chiffres, compteur IntersectionObserver.
  - Poids : léger
  - Idéal pour : studio, agence, artisan avec équipe.

- **Numbers Stats Grid** (shadcnui-blocks) · https://21st.dev/@shadcnui-blocks/components/stats-06
  - Rendu : grille de chiffres clés avec icônes et illustration décorative.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/shadcnui-blocks/stats-06"` · Dépendances : lucide-react · À adapter : icônes, illustration.
  - Origine gratuite : https://www.shadcnui-blocks.com
  - Version légère : grille `repeat(auto-fit, minmax(180px,1fr))`, icône SVG + chiffre + libellé.
  - Poids : léger
  - Idéal pour : service local, artisan (« 500 chantiers », « 48 h d'intervention »).

## Avant / après (comparateur à glisser)

- **Image Comparison** (Julien Thibeaut, Motion Primitives) · https://21st.dev/@ibelick/components/image-comparison
  - Rendu : deux images superposées, poignée qu'on glisse pour révéler l'avant ou l'après.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ibelick/image-comparison"` · Dépendances : framer-motion · À adapter : style de la poignée.
  - Origine gratuite : https://motion-primitives.com/docs/image-comparison
  - Version légère : `<input type="range">` transparent par-dessus, sa valeur pilote `--pos`, image du dessus en `clip-path: inset(0 calc(100% - var(--pos)) 0 0)`.
  - Poids : moyen
  - Idéal pour : rénovation, paysagiste, esthétique, coiffure, retouche photo.

- **Compare Slider** (Dice UI) · https://21st.dev/@diceui/components/compare-slider
  - Rendu : comparateur accessible, horizontal ou vertical, avec étiquettes « Avant / Après ».
  - Installer : `npx shadcn@latest add "https://21st.dev/r/diceui/compare-slider"` · Dépendances : radix-ui, lucide-react · À adapter : étiquettes en français, couleur de la poignée.
  - Origine gratuite : https://www.diceui.com/docs/components/compare-slider
  - Version légère : même base `input range` + `clip-path` ; étiquettes en absolu ; vertical = `inset()` sur l'axe Y avec `writing-mode` ou range pivoté.
  - Poids : léger
  - Idéal pour : artisan, décorateur, home staging.

- **Before after comparison** (ibrandify) · https://21st.dev/@ibrandify/components/before-after-comparison
  - Rendu : comparateur écran partagé avec onglets « Avant / Après » rapides et flèches clavier.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ibrandify/before-after-comparison"` · Dépendances : aucune · À adapter : onglets, couleurs.
  - Version légère : base `input range` (le clavier marche tout seul) + 2 boutons qui posent la valeur à 0 ou 100 avec `transition` sur `clip-path`.
  - Poids : léger
  - Idéal pour : photographe, retoucheur, rénovation, relooking.

- **Comparison Slider with Highlights** (ziegfiroyt) · https://21st.dev/@ziegfiroyt/components/reveal2
  - Rendu : comparateur à gauche, colonne de points forts avec icônes à droite.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ziegfiroyt/reveal2"` · Dépendances : lucide-react · À adapter : textes, icônes.
  - Version légère : grille 2 colonnes, comparateur `input range` + liste `<ul>` d'atouts.
  - Poids : léger
  - Idéal pour : institut de beauté, cuisiniste, salle de bain (expliquer le travail réalisé).

## Équipe / portrait

- **Creative Team Showcase** (ShadcnSpace) · https://21st.dev/@shadcnspace/components/team-01
  - Rendu : grille de cartes animées avec photo, rôle et liens sociaux.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/shadcnspace/team-01"` · Dépendances : motion, lucide-react · À adapter : ratio photo, couleurs.
  - Origine gratuite : https://shadcnspace.com
  - Version légère : grille de `<article>`, apparition en cascade via IntersectionObserver + `transition-delay`, liens révélés au `:hover`.
  - Poids : moyen
  - Idéal pour : cabinet, agence, salon (3 à 8 personnes).

- **Team Section** (Shaban, Efferd) · https://21st.dev/@shaban/components/team-1
  - Rendu : grille centrée d'avatars en noir et blanc, séparateurs verticaux, bouton « recrutement ».
  - Installer : `npx shadcn@latest add "https://21st.dev/r/shaban/team-1"` · Dépendances : aucune · À adapter : bouton (« Prendre rendez-vous » plutôt que recrutement).
  - Origine gratuite : https://efferd.com
  - Version légère : grille avec `border-inline` entre colonnes, `filter: grayscale(1)` qui s'enlève au survol.
  - Poids : léger
  - Idéal pour : cabinet de kiné, notaire, petite équipe sobre.

- **Team Showcase** (makviesainte) · https://21st.dev/@makviesainte/components/team-showcase
  - Rendu : grille photo décalée façon magazine + liste de noms ; survoler un nom colore la bonne photo.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/makviesainte/team-showcase"` · Dépendances : react-icons · À adapter : polices, couleur d'accent.
  - Version légère : `:has()` sur le conteneur (`.team:has([data-id="3"]:hover) img[data-id="3"]{filter:none}`), zéro JS.
  - Poids : léger
  - Idéal pour : studio créatif, architecte, restaurant (brigade).

- **About 3** (Shadcnblocks.com) · https://21st.dev/@shadcnblockscom/components/about-3
  - Rendu : page « À propos » avec images débordantes, logos et chiffres sur l'entreprise et l'équipe.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/shadcnblockscom/about-3"` · Dépendances : aucune · À adapter : photos réelles, chiffres.
  - Origine gratuite : https://www.shadcnblocks.com/block/about3
  - Version légère : grille asymétrique avec image qui sort de la colonne (`margin-inline: calc(-1 * var(--gap))`), rangée de logos et de chiffres.
  - Poids : léger
  - Idéal pour : artisan, PME locale, fondateur qui raconte son histoire.

- **Team Lanyard Rail** (DHxWhy) · https://21st.dev/@dhxwhy/components/team-lanyard-rail
  - Rendu : badges suspendus à une barre, qu'on tire pour les retourner et lire la présentation.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/dhxwhy/team-lanyard-rail"` · Dépendances : aucune · À adapter : couleur des cordons, logo sur badges.
  - Version légère : carte recto/verso avec `transform-style: preserve-3d`, `backface-visibility:hidden`, `rotateY(180deg)` au clic ; balancement `@keyframes rotate` léger.
  - Poids : moyen
  - Idéal pour : agence créative, événementiel, école (côté ludique).

## Études de cas / réalisations / portfolio

- **Logo Cloud Story Tabs** (Mohammad Shehadeh, Hirael) · https://21st.dev/@mohammadshehadeh/components/logo-cloud-04
  - Rendu : 6 logos clients en onglets ; chacun ouvre un panneau preuve (chiffre, citation, lien vers le cas).
  - Installer : `npx shadcn@latest add "https://21st.dev/r/mohammadshehadeh/logo-cloud-04"` · Dépendances : lucide-react · À adapter : chiffres et citations réels.
  - Version légère : `role="tablist"` + boutons, panneaux `hidden`, avance auto `setInterval` coupée au premier clic.
  - Poids : léger
  - Idéal pour : consultant, agence, coach business (preuves chiffrées par client).

- **Scroll Stacking Cards** (aakashmehra) · https://21st.dev/@aakashmehra/components/scroll-stacking-cards
  - Rendu : projets en cartes qui montent et s'empilent au défilement, les précédentes s'enfoncent.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/aakashmehra/scroll-stacking-cards"` · Dépendances : motion, lucide-react · À adapter : images, couleurs de fond par carte.
  - Version légère : `position: sticky` par carte + `animation-timeline: view()` pour `scale` et `filter: blur` (repli sans effet si non supporté).
  - Poids : moyen
  - Idéal pour : agence web, architecte, photographe (3 à 6 projets phares).

- **Project Showcase** (Jatin Yadav) · https://21st.dev/@jatin-yadav05/components/project-showcase
  - Rendu : liste de projets minimaliste ; au survol, une image flotte et suit la souris.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/jatin-yadav05/project-showcase"` · Dépendances : lucide-react · À adapter : typo de la liste.
  - Version légère : `mousemove` + interpolation (lerp) dans `requestAnimationFrame` sur un `<img>` fixe ; désactivé sur tactile via `@media (hover: none)`.
  - Poids : léger
  - Idéal pour : designer, photographe, créatif indépendant.

- **Selected Work Scroll** (dharunkumar290) · https://21st.dev/@dharunkumar290/components/selected-work-scroll
  - Rendu : chaque projet : grand titre, année, rôle, et image qui grandit depuis le coin en entrant à l'écran.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/dharunkumar290/selected-work-scroll"` · Dépendances : aucune · À adapter : polices, images.
  - Version légère : image en `clip-path: inset(0 0 100% 100%)` qui passe à `inset(0)` via IntersectionObserver + `transition`.
  - Poids : léger
  - Idéal pour : architecte, paysagiste, menuisier d'agencement.

- **Portfolio Showcase Grid** (uiable) · https://21st.dev/@uiable/components/block-portfolio-9
  - Rendu : titre + bouton, grille asymétrique de cartes projet avec titre, description et visuel.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/uiable/block-portfolio-9"` · Dépendances : aucune · À adapter : couleurs des cartes.
  - Version légère : `grid-template-columns` avec cartes `span` variables, `aspect-ratio` sur les images.
  - Poids : léger
  - Idéal pour : agence, studio graphique, consultant (cas clients illustrés).

- **Cases with Infinite Scroll** (Tommy Jepsen) · https://21st.dev/@tommyjepsen/components/cases-with-infinite-scroll
  - Rendu : titre + carrousel d'images de réalisations ou partenaires qui défile tout seul.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/tommyjepsen/cases-with-infinite-scroll"` · Dépendances : aucune déclarée (utilise le carrousel shadcn) · À adapter : images, vitesse.
  - Version légère : `scroll-snap` horizontal + `setInterval` qui fait `scrollBy`, ou bande CSS dupliquée en boucle.
  - Poids : léger
  - Idéal pour : artisan, traiteur, fleuriste (photos de réalisations en vrac).

## Tarifs / formules

- **Toggle Pricing Cards** (Diar Muradi) · https://21st.dev/@diarmuradi/components/pricing-7
  - Rendu : sélecteur segmenté entre formules ; prix, description et liste changent en douceur.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/diarmuradi/pricing-7"` · Dépendances : motion, lucide-react · À adapter : formules, couleur active.
  - Version légère : boutons radio stylés en segmenté, contenu via `data-*` + JS, transition `opacity`.
  - Poids : moyen
  - Idéal pour : coach (séance / pack / suivi), salle de sport.

- **Single Pricing Card** (Shaban, Efferd) · https://21st.dev/@shaban/components/single-pricing-card-1
  - Rendu : une seule offre bien mise en valeur, liste d'inclus, bouton.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/shaban/single-pricing-card-1"` · Dépendances : framer-motion, lucide-react · À adapter : couleurs, textes.
  - Origine gratuite : https://efferd.com
  - Version légère : carte centrée, `<ul>` avec coches SVG, bouton CTA.
  - Poids : moyen
  - Idéal pour : formation, atelier, offre unique de coaching.

- **Toggleable Add-on Pricing** (Diar Muradi) · https://21st.dev/@diarmuradi/components/pricing-9
  - Rendu : options à cocher, le prix total se recalcule et s'anime en direct.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/diarmuradi/pricing-9"` · Dépendances : motion, lucide-react · À adapter : options et prix.
  - Version légère : cases `<input type="checkbox" data-prix>`, `change` → somme JS dans `<output>`.
  - Poids : moyen
  - Idéal pour : photographe (options), traiteur, création de site, mariage.

- **Pricing With FAQ** (Diar Muradi) · https://21st.dev/@diarmuradi/components/pricing-1
  - Rendu : carte de prix unique à côté d'un accordéon de questions sur le paiement.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/diarmuradi/pricing-1"` · Dépendances : lucide-react · À adapter : questions réelles.
  - Version légère : grille 2 colonnes, FAQ en `<details name="faq">`.
  - Poids : léger
  - Idéal pour : coach, formateur (lever les objections à côté du prix).

- **Two-Plan Pricing Cards** (lndev-ui) · https://21st.dev/@ln-dev7/components/pricing-16
  - Rendu : deux formules côte à côte, une marquée « recommandée ».
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ln-dev7/pricing-16"` · Dépendances : lucide-react · À adapter : badge, couleur de la recommandée.
  - Origine gratuite : https://ui.lndev.me
  - Version légère : grille 2 colonnes, carte recommandée avec `outline` + badge en absolu.
  - Poids : léger
  - Idéal pour : séance découverte vs accompagnement, essentiel vs premium.

- **Single Plan Pricing Card** (lndev-ui) · https://21st.dev/@ln-dev7/components/pricing-17
  - Rendu : carte centrée avec prix barré, coches, badges de confiance et bouton.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ln-dev7/pricing-17"` · Dépendances : lucide-react · À adapter : badges (paiement sécurisé, satisfait ou remboursé).
  - Origine gratuite : https://ui.lndev.me
  - Version légère : `<s>` pour l'ancien prix, rangée d'icônes de confiance sous le bouton.
  - Poids : léger
  - Idéal pour : produit numérique, atelier, boutique (promo).

- **Volume Pricing Card** (Diar Muradi) · https://21st.dev/@diarmuradi/components/pricing-10
  - Rendu : curseur qui recalcule le prix en direct selon la quantité.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/diarmuradi/pricing-10"` · Dépendances : motion, lucide-react · À adapter : paliers de prix.
  - Version légère : `<input type="range">` + `input` event → calcul par paliers → `<output>` formaté `Intl.NumberFormat`.
  - Poids : moyen
  - Idéal pour : ménage à l'heure, cours, nettoyage au m², impression.

- **Pricing Section** (Launch UI) · https://21st.dev/@mikolajdobrucki/components/pricing
  - Rendu : cartes de formules avec effet verre et formule mise en avant.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/mikolajdobrucki/pricing"` · Dépendances : lucide-react · À adapter : fond, effet verre selon la marque.
  - Version légère : `backdrop-filter: blur()` + fond semi-transparent, carte centrale `scale(1.05)`.
  - Poids : léger
  - Idéal pour : 3 formules classiques (spa, coaching, abonnement).

- **Review Stack Pricing** (WRAPCODERS) · https://21st.dev/@wrapcoders/components/review-stack-pricing
  - Rendu : deux formules + pile verticale de témoignages à côté.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/wrapcoders/review-stack-pricing"` · Dépendances : clsx, lucide-react, tailwind-merge · À adapter : vrais avis.
  - Version légère : grille 3 colonnes (2 prix + colonne d'avis), avis en `position: sticky` ou défilement vertical CSS.
  - Poids : léger
  - Idéal pour : coach, consultant (preuve collée au prix).

- **Spotlight Pricing** (Caliper UI) · https://21st.dev/@sarmaasis/components/spotlight-pricing
  - Rendu : 3 cartes avec halo lumineux qui suit la souris, bascule mensuel / annuel.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/sarmaasis/spotlight-pricing"` · Dépendances : aucune · À adapter : couleur du halo.
  - Origine gratuite : https://caliperui.site
  - Version légère : `mousemove` pose `--x/--y`, fond `radial-gradient(circle at var(--x) var(--y), ...)` ; bascule en radios.
  - Poids : léger
  - Idéal pour : abonnement (salle, box, cours), studio créatif.

## Comparatif d'offres / tableau

- **Comparison Table** (Mohammad Shehadeh, Hirael) · https://21st.dev/@mohammadshehadeh/components/comparison-02
  - Rendu : tableau 3 colonnes, colonne du milieu surlignée, coches et textes, bouton en bas.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/mohammadshehadeh/comparison-02"` · Dépendances : lucide-react · À adapter : couleur de surlignage.
  - Version légère : vrai `<table>` avec `<col class="mise-en-avant">`, `thead` sticky, scroll horizontal sur mobile (`overflow-x:auto`).
  - Poids : léger
  - Idéal pour : 3 formules détaillées (coaching, entretien, abonnement).

- **Us vs Them Comparison** (Oliver) · https://21st.dev/@olewandowski1/components/comparison-2
  - Rendu : deux cartes, « nous » avec coches et bouton, « les autres » avec croix.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/olewandowski1/comparison-2"` · Dépendances : @remixicon/react · À adapter : textes (sans dénigrer nommément).
  - Version légère : grille 2 colonnes, deux `<ul>` avec icônes ✓ / ✗ en SVG.
  - Poids : léger
  - Idéal pour : artisan vs « bricolage », coach vs « faire seul », service local vs plateforme.

- **Compare Section** (ShadcnStudio) · https://21st.dev/@clevision/components/shadcn-studio-compare-07
  - Rendu : tableau comparatif entre deux options avec une colonne « à retenir ».
  - Installer : `npx shadcn@latest add "https://21st.dev/r/clevision/shadcn-studio-compare-07"` · Dépendances : aucune · À adapter : couleurs, textes.
  - Origine gratuite : https://shadcnstudio.com
  - Version légère : `<table>` 3 colonnes, dernière colonne en fond teinté.
  - Poids : léger
  - Idéal pour : deux formules ou deux méthodes à départager.

## FAQ / accordéon

- **Dual Column FAQ** (shadcn/ui) · https://21st.dev/@shadcn/components/dual-column-faq
  - Rendu : FAQ en deux colonnes équilibrées, apparition au défilement.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/shadcn/dual-column-faq"` · Dépendances : motion · À adapter : polices, séparateurs.
  - Version légère : `<details name="faq">` (un seul ouvert à la fois) répartis en `columns: 2` ; `::details-content` + `interpolate-size: allow-keywords` pour animer.
  - Poids : moyen
  - Idéal pour : tous, à partir de 8 questions.

- **Centered Accordion FAQ** (lndev-ui) · https://21st.dev/@ln-dev7/components/faqs-01
  - Rendu : FAQ centrée + encart « Encore une question ? Contactez-nous » en bas.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ln-dev7/faqs-01"` · Dépendances : lucide-react · À adapter : lien de l'encart (WhatsApp, téléphone).
  - Origine gratuite : https://ui.lndev.me
  - Version légère : `<details name>` empilés + bloc contact avec lien `tel:` et `wa.me`.
  - Poids : léger
  - Idéal pour : service local, artisan, praticien.

- **Two-Column FAQ** (lndev-ui) · https://21st.dev/@ln-dev7/components/faqs-02
  - Rendu : intro + carte contact fixes à gauche, accordéon qui défile à droite.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ln-dev7/faqs-02"` · Dépendances : lucide-react · À adapter : carte contact.
  - Origine gratuite : https://ui.lndev.me
  - Version légère : grille 2 colonnes, colonne gauche `position: sticky; top: 2rem`, `<details name>` à droite.
  - Poids : léger
  - Idéal pour : consultant, coach (5 questions et plus).

- **FAQ tabs** (Vaibhav Kumar Singh) · https://21st.dev/@vaib215/components/faq-tabs
  - Rendu : onglets de catégories + accordéon animé.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/vaib215/faq-tabs"` · Dépendances : framer-motion, lucide-react · À adapter : catégories.
  - Version légère : onglets en radios cachés + `:has(#tab2:checked) .groupe-2 {display:block}`, puis `<details name>`.
  - Poids : moyen
  - Idéal pour : boutique (livraison / retours / produits), cabinet multi-services.

- **Categorized FAQ** (SmoothUI) · https://21st.dev/@educalvolpz/components/faq-4
  - Rendu : navigation par catégories et réponses en accordéon fluide.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/educalvolpz/faq-4"` · Dépendances : motion, lucide-react · À adapter : catégories, couleur active.
  - Origine gratuite : https://smoothui.dev
  - Version légère : même recette que FAQ tabs ; animation hauteur via `grid-template-rows: 0fr → 1fr`.
  - Poids : moyen
  - Idéal pour : bien-être (séances, tarifs, déroulé), école, gîte.

- **FAQ Drawer** (Ciprian Titire, Tactile UI) · https://21st.dev/@cipriantitire/components/faq-drawer
  - Rendu : FAQ en tiroir à fiches ; tirer une fiche la sort et montre la réponse.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/cipriantitire/faq-drawer"` · Dépendances : aucune · À adapter : matière du tiroir, couleur des onglets.
  - Version légère : `<details>` natif ; `details[open]` décale la fiche en `translateY` ; onglets décalés via `nth-child`.
  - Poids : léger
  - Idéal pour : librairie, papeterie, créatif, artisan (ton tactile).

- **Accordion plus / moins** (Origin UI) · https://21st.dev/@originui/components/accordion/w-icon-and-plus-minus
  - Rendu : accordéon sobre avec icône à gauche et signe + qui devient −.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/originui/accordion"` · Dépendances : @radix-ui/react-accordion, @radix-ui/react-icons · À adapter : icônes métier.
  - Origine gratuite : https://coss.com/origin (ex originui.com)
  - Version légère : `<details name>` + `<summary>` avec icône ; `+` dessiné en 2 barres, la verticale tourne à 90° sur `[open]`.
  - Poids : léger
  - Idéal pour : tous (FAQ de base la plus sûre).

- **Editorial service list** (ibrandify) · https://21st.dev/@ibrandify/components/editorial-service-list
  - Rendu : services numérotés 01, 02, 03 qui se décalent au survol et s'ouvrent pour décrire.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ibrandify/editorial-service-list"` · Dépendances : aucune · À adapter : polices, numéros.
  - Version légère : `<details>` avec compteur CSS `counter()` pour la numérotation, `:hover summary { translate: 1rem }`.
  - Poids : léger
  - Idéal pour : agence, consultant, studio (services en accordéon, aussi utilisable en FAQ).

## Formulaires de contact / réservation / prise de rendez-vous / newsletter

- **Contact 01 - Project Inquiry Form** (ShadcnSpace) · https://21st.dev/@shadcnspace/components/contact-01
  - Rendu : formulaire de demande de projet + coordonnées + bande de logos de confiance.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/shadcnspace/contact-01"` · Dépendances : aucune · À adapter : champs (budget, délai), branchement Formspree ou route API Resend.
  - Origine gratuite : https://shadcnspace.com
  - Version légère : `<form action="https://formspree.io/f/ID" method="POST">` + `<select>` budget ; validation native `required` / `type=email`.
  - Poids : léger
  - Idéal pour : agence, freelance, artisan sur devis.

- **Centered Contact Form** (lndev-ui) · https://21st.dev/@ln-dev7/components/contact-01
  - Rendu : formulaire centré nom / email / message + badges « réponse sous 24 h », « données protégées ».
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ln-dev7/contact-01"` · Dépendances : lucide-react · À adapter : badges, envoi Formspree ou route API.
  - Origine gratuite : https://ui.lndev.me
  - Version légère : formulaire Formspree ou `mailto:` en secours ; badges en `<ul>` sous le bouton.
  - Poids : léger
  - Idéal pour : tous (formulaire de base).

- **Appointment Booking Split** (Oliver) · https://21st.dev/@olewandowski1/components/booking-2
  - Rendu : arguments rassurants à gauche, demande de rendez-vous à droite (type d'intervention, jour, téléphone, notes).
  - Installer : `npx shadcn@latest add "https://21st.dev/r/olewandowski1/booking-2"` · Dépendances : lucide-react · À adapter : champs métier, envoi Formspree / Resend.
  - Version légère : grille 2 colonnes, `<input type="date">` natif, envoi Formspree ou bouton qui compose un message `wa.me` avec les champs.
  - Poids : léger
  - Idéal pour : garagiste, plombier, électricien, dépannage.

- **Time Slot Picker** (Klyv-UI) · https://21st.dev/@klyv-ui/components/time-slot-picker
  - Rendu : bande de jours puis créneaux libres / pris du jour choisi.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/klyv-ui/time-slot-picker"` · Dépendances : aucune · À adapter : créneaux réels, envoi.
  - Version légère : 2 groupes de `<input type="radio">` stylés en pastilles, créneaux pris en `disabled` ; résultat envoyé dans le formulaire ou WhatsApp.
  - Poids : léger
  - Idéal pour : coiffeur, praticien, coach (sans outil de réservation payant).

- **Booking Slot Calendar** (@delego) · https://21st.dev/@bidyut10/components/booking-slot-calendar
  - Rendu : semaine façon Google Agenda, on choisit le jour puis le créneau.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/bidyut10/booking-slot-calendar"` · Dépendances : lucide-react · À adapter : plages horaires, couleurs.
  - Version légère : semaine générée en JS (`Date`), créneaux en boutons `aria-pressed`, champ caché rempli puis envoi Formspree.
  - Poids : léger
  - Idéal pour : kiné, ostéo, esthéticienne, cours particuliers.

- **Appointment Intake Match** (Beste) · https://21st.dev/@ziegfiroyt/components/booking29
  - Rendu : 3 questions qui orientent vers le bon type de rendez-vous, la bonne durée et le bon praticien, avec carte de dispo.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/ziegfiroyt/booking29"` · Dépendances : next · À adapter : questions, praticiens, envoi.
  - Version légère : 3 `<fieldset>` de radios, JS qui mappe les réponses vers une recommandation affichée dans un `<output>`.
  - Poids : léger
  - Idéal pour : cabinet paramédical, centre bien-être, coach (qualifier avant l'appel).

- **Coach Scheduling Card** (Isaiah) · https://21st.dev/@isaiahbjork/components/coach-scheduling-card
  - Rendu : carte coach avec photo, dispos de la semaine, choix du lieu et confirmation animée.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/isaiahbjork/coach-scheduling-card"` · Dépendances : framer-motion, lucide-react · À adapter : lieux (cabinet / visio), envoi.
  - Version légère : carte + radios créneaux + `<select>` lieu, confirmation dans un `<dialog>` ouvert par `showModal()`.
  - Poids : moyen
  - Idéal pour : coach sportif, coach de vie, thérapeute.

- **Live Contact Form** (Holo) · https://21st.dev/@vovalopuh13/components/live-contact-form
  - Rendu : formulaire qui guide en direct, compteur en anneau, bouton qui se transforme en avion en papier.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/vovalopuh13/live-contact-form"` · Dépendances : framer-motion, lucide-react · À adapter : messages d'aide en français, envoi Formspree / route API.
  - Version légère : `:user-invalid` pour n'afficher l'erreur qu'après saisie, compteur en `conic-gradient`, `fetch` vers Formspree puis animation CSS de succès.
  - Poids : moyen
  - Idéal pour : créatif, studio, coach (formulaire qui marque les esprits).

- **Newsletter Section** (Origin UI) · https://21st.dev/@originui/components/newsletter-section
  - Rendu : bloc inscription newsletter avec états chargement / erreur et fond animé.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/originui/newsletter-section"` · Dépendances : lucide-react · À adapter : fond, branchement Brevo / Resend audiences / Formspree.
  - Origine gratuite : https://coss.com/origin (ex originui.com)
  - Version légère : `<form>` email + bouton, `fetch` en POST, bouton `disabled` pendant l'envoi, message dans `aria-live`.
  - Poids : léger
  - Idéal pour : boutique, coach, créateur (lead magnet, recettes, conseils).

- **Newsletter Signup Card** (@balick) · https://21st.dev/@balick/components/newsletter-01
  - Rendu : carte titre / sous-titre / email qui se transforme en message de confirmation.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/balick/newsletter-01"` · Dépendances : lucide-react · À adapter : textes, envoi.
  - Version légère : après `fetch` réussi, `form.hidden = true` et affichage d'un paragraphe merci.
  - Poids : léger
  - Idéal pour : pied de page de tous les sites, boutique.

## Carte / adresse / horaires

- **Expand Map** (Jatin Yadav) · https://21st.dev/@jatin-yadav05/components/expand-map
  - Rendu : petite carte d'adresse qui s'agrandit au clic en vue plan avec détails.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/jatin-yadav05/expand-map"` · Dépendances : framer-motion · À adapter : adresse, ajouter les horaires.
  - Version légère : bouton qui bascule une classe (transition `height`), `<iframe>` OpenStreetMap ou Google Maps `loading="lazy"` chargé seulement à l'ouverture ; horaires en `<dl>` avec le jour courant surligné en JS (`new Date().getDay()`).
  - Poids : moyen
  - Idéal pour : boutique, restaurant, salon, cabinet (accès au local).

- **Location Map** (Gamma UI) · https://21st.dev/@Mazyar%20kawa/components/location-map
  - Rendu : carte stylisée avec marqueurs qui pulsent.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/Mazyar kawa/location-map"` (guillemets obligatoires, espace dans le nom) · Dépendances : motion · À adapter : couleurs, position du marqueur.
  - Version légère : image ou SVG de plan, marqueur en absolu avec `@keyframes` `scale` + `opacity` sur un `::after` (onde), lien « Itinéraire » vers `https://maps.google.com/?q=adresse`.
  - Poids : moyen
  - Idéal pour : commerce local, plusieurs points de vente, zone d'intervention.

- **Expanded Map** (Joly UI) · https://21st.dev/@dev.shejanmahamud/components/expanded-map
  - Rendu : carte de lieu avec léger effet 3D, s'ouvre au clic sur une vraie carte, coordonnées et marqueur.
  - Installer : `npx shadcn@latest add "https://21st.dev/r/dev.shejanmahamud/expanded-map"` · Dépendances : next, motion · À adapter : coordonnées, ajouter horaires et téléphone.
  - Version légère : carte avec `transform: perspective() rotateX/Y` suivant la souris, au clic `<dialog>` contenant l'`<iframe>` OpenStreetMap ; bloc horaires + `tel:` à côté.
  - Poids : moyen
  - Idéal pour : gîte, restaurant, artisan avec atelier ouvert au public.
