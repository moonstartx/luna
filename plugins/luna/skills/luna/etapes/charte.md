# 🌔 Étape 4 · La charte graphique

**Ce qu'on obtient** : l'identité visuelle de l'élève, figée avant le site. 3 mots d'ambiance, des références, 4 couleurs (hex), 2 polices, la liste des photos, le logo (ou pas). Plus une page d'aperçu `charte.html` qu'il ouvre pour voir le rendu.
Pourquoi avant le site : c'est ce qui rend le site cohérent du haut en bas, et ce qui évite le look « fait par une IA ».
Pars des sections 🌑 🌒 🌓 : la cliente et ce qu'elle doit ressentir.

## Annonce
> 🌔 **Étape 4 · Ta charte graphique**
> Le but : choisir tes couleurs, tes polices et ton ambiance une fois pour toutes. Comme la tenue de ta marque.
> Compte 20 minutes.
>
> Tu as déjà une charte ? (logo, couleurs, polices, photos)
> **A.** Oui · **B.** Un peu (un logo, des couleurs…) · **C.** Non, on part de zéro

## A ou B
« Dépose tes fichiers dans ce dossier (logo, photos) ou colle tes couleurs. » Vérifie avec « Les règles » ci-dessous, dis franchement ce qui ne marchera pas sur un site (contraste trop faible, police illisible), puis comble les trous.

## C : questions de vécu
**Tour 1 · L'ambiance**
1. Quand ta cliente arrive sur ton site, elle doit ressentir quoi ? Dis-le comme tu le sens (« rassurée », « que c'est pro mais chaleureux »…).
2. Cite 2 ou 3 marques, sites ou comptes Instagram dont tu aimes le style, même hors de ton métier. Qu'est-ce qui te plaît chez eux ? (Tu peux mettre des captures dans le dossier `inspirations/`.)
3. Et un style que tu détestes ?

**Tour 2 · Ce que tu as déjà**
4. Tu as des photos de toi ? (portrait, en train de travailler, ton lieu) Où sont-elles ?
5. Tu as un logo ? Sinon, ton nom écrit dans une belle police suffit très bien pour commencer.

## Avant de proposer (toi, en silence) : regarde de vrais sites
1. **Les sites de référence** : ouvre `references/sites-par-metier.md`. Lis la « grammaire » du métier de l'élève (ce que sa cliente s'attend à trouver). Puis choisis 3 ou 4 sites dans TOUTE la bibliothèque, pas seulement son métier, selon ce qui colle à son message, ses 3 mots d'ambiance et sa cliente. Ouvre-les avec playwright, capture ordi de chacun.
2. **Les styles complets** : va sur https://styles.refero.design et cherche 2 ou 3 fiches dont l'ambiance colle aux 3 mots (filtres d'ambiance, ou les styles « crème éditorial », « papier chaud », « atelier monochrome »…). Lis leur DESIGN.md : palette, typo, espacements, imagerie, à faire / à ne pas faire. On reprend leur façon de penser, jamais les couleurs ou polices exactes d'une marque.
3. Les références de l'élève (`inspirations/`) passent avant tout.
4. **Compose** : un peu de l'un, un peu de l'autre. Par exemple la typo et le vide de l'un, le traitement photo d'un autre, le rythme des sections d'un troisième. Le tout doit rester harmonieux : une seule direction, pas un patchwork. Note dans le cahier ce que tu prends à chacun.
Dis à l'élève, en une ligne, ce que tu as regardé : « J'ai regardé quelques sites qui marchent et des styles qui collent à ton message. »

## Construire la charte
- **3 mots d'ambiance**, tirés des réponses (ex. « calme, chaleureux, net »).
- **Ce qu'on emprunte aux références** : « On emprunte l'ambiance, on ne copie pas. » Une ligne par référence.
- **2 palettes au choix** (A et B), 4 couleurs chacune avec leur code hex : fond · texte · couleur principale · accent (boutons, détails). Une phrase pour dire pourquoi elle colle à la cliente.
- **2 duos de polices au choix**, issues du catalogue de taste-skill : une pour les titres, une pour le texte (ou une seule famille en 2 graisses). Les titres du site seront énormes et fins : au moins un des 2 choix doit rester beau en graisse fine et en très grand.
- **Photos** : liste de ce qu'il faut (1 portrait lumineux, 1 en action, 2 ou 3 d'ambiance). Les vraies photos de l'élève battent toujours les images générées : la cliente achète une personne.
- **Logo** : pas obligatoire. Le nom en texte, dans la police des titres, suffit.

**Pour proposer les palettes et les polices** : utilise taste-skill (installé avec Luna, il a besoin de Node.js 22+). Trouve son dossier (cherche `skills/taste-skill/scripts/start.mjs` dans `~/.claude/plugins`), puis lance depuis le dossier de l'élève :
`node <dossier>/scripts/start.mjs deal --page <service ou place> --trade "<métier>" --history .taste-skill/history.json`
Il donne 3 palettes et 3 duos de polices faits pour ce métier. Propose-en 2 (A et B) à l'élève, et note dans le cahier l'identifiant de la palette et du duo choisis : l'étape design s'en sert. Sans Node.js : propose toi-même (ou avec ui-ux-pro-max), sans bloquer l'élève.

## Les règles (pour éviter le look « IA »)
- Polices interdites par défaut : Inter, Roboto, Arial, Open Sans, Lato, Space Grotesk, polices système. Elles font « site générique ».
- Une police qui a du caractère pour les titres, utilisée franchement : gros écarts de taille et de graisse entre titres et texte.
- Couleurs : une dominante + un accent net. Pas de dégradé violet sur fond blanc. Pas de « bleu startup » par défaut.
- Contraste lisible : texte foncé sur fond clair (ou l'inverse), jamais du gris clair sur blanc. Vérifie le contraste du texte et des boutons (ratio 4.5:1 minimum pour le texte).
- Varie d'un élève à l'autre : ne ressors pas toujours les mêmes choix (attention au « fond crème + titre serif italique », devenu un cliché).

## L'aperçu (montrer, pas décrire)
Fabrique `charte.html` dans le dossier de l'élève : les 2 palettes et les 2 duos de polices côte à côte, avec un faux titre (sa phrase 🌑), un paragraphe et un bouton (sa prochaine étape 🌓), pour chaque combinaison.
Ouvre-le dans le navigateur (`open charte.html` sur Mac, `start charte.html` sur Windows) et dis :
> J'ai ouvert l'aperçu de ta charte. Laquelle te ressemble : palette A ou B ? Polices 1 ou 2 ?
L'élève tranche à l'œil. Ajuste si besoin (« plus chaud », « moins sage »), puis refais l'aperçu avec le seul choix final.

## Validation
Écris la section 🌔 (hex, polices, photos et leur emplacement, logo, à éviter), statut `✅ validé le JJ/MM/AAAA`.
Puis remplis **`fiche-de-style.md`** dans le dossier de l'élève, à partir de `references/fiche-de-style-modele.md` : chaque valeur chiffrée (hex, px, graisses, rayons), les composants, le à faire / à ne pas faire et les 5 consignes pour l'IA. C'est la bible de l'étape design. L'élève ne la lit pas, ne la lui montre pas.
> ✅ Charte validée, ton cahier des charges est à jour.
> Ton ambiance : … · … · …
> Prochaine étape : **go design** (on construit ton site)
