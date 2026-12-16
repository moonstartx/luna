# Exemples : le niveau de finition attendu

Le haut de page et 2 sections du site de Claire (rangement à domicile, Angers), en Next.js + Tailwind + motion.
Validé par Thomas le 16/12/2026 : « plus fluide, plus agréable, déjà plus propre ». C'est le **minimum**. La cible reste Zenora et Momcare (`sites-par-metier.md`, section 0).
Les photos viennent d'une seule série Pexels (numéros 8580xxx et 8581xxx) : même femme, même pièce, même lumière.

**On reprend** : la façon de faire (ci-dessous).
**On ne reprend jamais** : les textes, les couleurs, ni ces mises en page telles quelles. Chaque site compose les siennes à partir de ses références.

| Fichier | Ce qu'il montre |
|---|---|
| `globals.css` + `layout.tsx` | Les couleurs de la fiche de style dans `@theme`, une seule famille de police en 3 graisses (`next/font/google`). |
| `Hero.tsx` | Photo plein cadre avec léger zoom d'arrivée et parallaxe, voile dégradé pour lire le titre, titre énorme en graisse fine qui monte ligne par ligne derrière un masque, carte d'offre qui chevauche la photo. Sur téléphone : une composition à part, la photo passe sous le texte avec la carte posée dessus. |
| `Reconnais.tsx` | Texte centré, 3 photos flottantes qui bougent à des vitesses différentes au défilement (ordi), 2 photos en tête de section sur téléphone. Les mots exacts de la cliente, séparés par des filets fins. |
| `Methode.tsx` | Bande sombre, titre qui apparaît mot par mot, 3 grandes cartes photo décalées en hauteur, zoom lent au survol, appel à l'action en bas. |

## Les gestes qui font la différence
- **Titres** : `font-light`, interlettrage serré (`tracking-[-0.045em]`), interligne serré (`leading-[0.93]`), taille en `clamp()` jusqu'à environ 7,5 rem. Chaque ligne dans un `overflow-hidden`, le texte monte de `105%` à `0`.
- **Une seule courbe de mouvement** pour tout le site : `[0.22, 1, 0.36, 1]`, durées de 0,9 à 1,2 s.
- **Une seule apparition** : `whileInView` avec `viewport={{ once: true }}`.
- **Parallaxe** : `useScroll` + `useTransform`, petits écarts (±60 à ±140 px), sur les photos, jamais sur le texte qu'on lit.
- **Respect** : `useReducedMotion()` coupe le mouvement si la personne l'a demandé.
- **Images** : celle du haut en `loading="eager"` + `fetchPriority="high"`, les autres en différé avec un `sizes` juste. `object-[x_y]` pour cadrer ce qui compte.
- **Typo française** : guillemets « » avec une espace insécable à l'intérieur, `text-balance` sur les titres (pas de mot seul en dernière ligne).
- **Une seule couleur d'action** (le bouton), partout la même. Les autres liens sont soulignés, discrets.
