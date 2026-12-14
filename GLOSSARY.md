# webisport-design

Le design system de Webisport : ce qui fait qu'un écran, une page, un e-mail ou un contenu se reconnaît comme Webisport, ou comme le Club qui le porte, et comment cela s'applique à chaque Support. Le vocabulaire métier (Club, Membre, Match, Convocation…) est celui de `../webisport-context/CONTEXT.md`.

## Structure

**Design system Webisport** :
L'unique design system de Webisport, pour tous ses Supports, ceux à l'identité Webisport comme ceux à l'identité d'un Club. On dit « le design system ».
_Avoid_: charte, kit de marque (l'actuel `webisport-studio/brand/`, qu'il doit remplacer ou absorber), les design systems (au pluriel)

**Support** :
Ce qui applique le design system à un public : une app Flutter, le tableau de bord, un Site public du club, les E-mails du club, le site webisport.com, un contenu de `webisport-studio`. L'assistant WhatsApp n'est un Support que pour la Rédaction.
_Avoid_: produit, canal, surface

**Thème de Club** :
Les valeurs d'identité propres à un Club (couleurs, écusson) que le design system permet de substituer à celles de Webisport sur les Supports du Club, sans toucher à la structure, aux composants ni à l'accessibilité.
_Avoid_: marque blanche (le principe, pas l'objet), skin, couleurs du club, `ws_theme`

## Identité

**Signature** :
Un trait de structure qui fait reconnaître Webisport sur tout Support, y compris sous le Thème d'un Club, donc sans son bleu ni son emblème. En changer une se décide par un ADR.
_Avoid_: ADN, marque de fabrique, élément signature

**Emblème** :
Le motif à bandes bleues et rouges du logo de Webisport, employé seul. Il n'apparaît que sur les Supports à l'identité Webisport ; sur ceux d'un Club, l'écusson du Club tient sa place.
_Avoid_: logo (le logo complet porte aussi le nom), icône

**Néo** :
Le personnage de Webisport, dessiné sur l'Emblème. Comme lui, il n'apparaît que sur les Supports à l'identité Webisport.
_Avoid_: mascotte, avatar

## Mots exclus

**Déclinaison** : déjà pris par le domaine Webisport, où il désigne une variante d'un produit de la boutique (Product Variant, `webisport-context/CONTEXT.md`). Le design system ne l'emploie pas, même pour nommer ses couches.
