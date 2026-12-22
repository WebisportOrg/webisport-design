# Le Thème de Club : deux couleurs, un écusson, une source

Aujourd'hui, un Club porte trois jeux de couleurs sans lien entre eux : les paramètres du Club, le kit Elementor et l'app. Seul le web les lit à l'exécution. L'app les recopie à la main au build, et la démo foot porte les couleurs de Webisport. Le design system ramène le **Thème de Club** à un objet unique.

**Ce qu'un Club fixe : deux couleurs et son écusson.** Il n'a pas de police à lui, puisque Fjalla One porte une Signature. `couleur_3` (texte sur primaire) disparaît : l'encre se calcule. Les couleurs de maillot restent des données sportives. Un Club ne touche jamais aux neutres, aux couleurs d'état, au focus, au désactivé, à la typographie, aux rayons, aux espacements, aux Composants ni aux Signatures.

**Les Supports concernés** sont l'Application de Club, le tableau de bord, le Site public et les E-mails du club. Les apps sportives, webisport.com et les contenus de `webisport-studio` portent l'identité Webisport, sauf un contenu consacré à un Club (visuel de match, captures stores, vidéo du Club), qui porte le Thème de ce Club (amendement de l'ADR 0010). Un Support porte une seule identité, fixée à sa création.

**Les rôles s'attribuent par luminance, pas par ordre de saisie.** La couleur la plus foncée fait le chrome (Signature 3), l'autre fait l'accent. Si aucune ne tient un texte blanc à 4,5:1, le chrome prend un neutre foncé du Socle. Pour le Club, les champs s'appellent « Couleur principale » et « Couleur secondaire », et ces libellés ne décident d'aucun rôle.

**La couleur du Club reste exacte en aplat**, avec une encre calculée dessus : chrome, bandeaux, bandes diagonales, boutons pleins. Pour un texte, un lien ou une bordure sur fond clair, on emploie un rôle dérivé (Material `fidelity`), assombri jusqu'à l'AA. Ce rôle dérive de la couleur du chrome, pas de l'accent, qui tomberait sur de l'olive ou du gris (ADR 0005). Personne ne surcharge un rôle dérivé à la main. Un contrôle à l'émission vérifie chaque paire déclarée sur les hex produits, et le niveau visé reste celui de l'AA.

**Amendement (ADR 0015).** La couleur du Club teinte aussi des fonds, par des rôles dérivés, et l'accent se limite à des touches : le Bouton principal est au chrome.

**`parametres-club` est la seule source.** Le Thème reste une donnée du Club et n'entre dans aucun dépôt. L'équipe Webisport le saisit à la mise en service, et le Club le modifie ensuite depuis son tableau de bord. Un contrôle à la saisie **avertit sans bloquer**, avec un aperçu, dans trois cas : couleur quasi grise ou blanche, deux couleurs à moins de 3:1, teinte proche de l'erreur. Sa règle vit dans le design system. Le kit Elementor du Site public et l'app reçoivent leurs valeurs de cette source.

**Un changement de couleur arrive dans l'Application de Club au lancement suivant**, sans nouvelle version sur les stores. L'app garde en repli les valeurs de la mise en service. Un nouvel écusson demande une nouvelle version, parce que l'icône, l'écran de démarrage et les fiches des stores restent figés au build.

**L'écusson prend la place de l'Emblème** : chrome de l'app, barre latérale du tableau de bord, en-tête du Site public et des E-mails. Il n'est jamais recoloré, recadré, ombré ni placé dans les bandes. Il se pose sur une pastille claire quand son fond ne le porte pas.

**Il n'y a pas de Thème par défaut.** Aucun Support d'un Club n'est mis en service sans son Thème. Chaque Application de démonstration reçoit le Thème de son Club fictif.

Décidé à la Question [Architecture en couches et périmètre du Thème de Club](https://github.com/WebisportOrg/webisport-design/issues/6), sur les recherches [Des jetons aux thèmes de chaque cible](https://github.com/WebisportOrg/webisport-design/issues/3) et [Une palette accessible depuis les couleurs d'un Club](https://github.com/WebisportOrg/webisport-design/issues/4).

## Pistes écartées

- **Le Club choisit sa couleur de chrome** : un Club jaune choisirait le jaune, qu'il faudrait assombrir en olive pour tenir le texte blanc.
- **Le jaune assombri partout** (`primary` seul, sans aplat exact) : le Club ne retrouverait plus sa couleur sur ses boutons.
- **Une seule couleur par Club** : elle ne rend pas le jaune et bleu nuit de Vence, Carros et Mougins.
- **Les surcharges manuelles d'aujourd'hui** (`primary`, `onPrimary`, `outline`…) : elles contournent la garantie de Material.
- **Bloquer à la saisie** : la dérivation garantit déjà les contrastes, et un refus pousserait le Club vers une autre couleur que la sienne.
- **Un manifeste par Club dans un dépôt** : il ferait entrer des données de Club dans un dépôt, ce que `webisport-hosting` s'interdit, et chaque changement de couleur passerait par l'équipe.
- **Les couleurs de Webisport comme Thème par défaut**, ou sur la démo : Webisport apparaîtrait là où le Club doit passer d'abord.
- **Une police de Club**.

## Conséquences

- Le Rédacteur du site public ne choisit plus les couleurs ni les polices du kit Elementor.
- Il faut réattribuer `couleur_1` et `couleur_2` au tableau de bord (aujourd'hui `couleur_2` est la primaire, `couleur_1` la barre latérale) et aux E-mails (`couleur_1` en en-tête) selon la règle de luminance.
- L'Application de Club lit son Thème à l'exécution. La Chaîne de génération dira comment, et ce que produit l'émetteur Dart.
- La règle de dérivation et celle du contrôle à la saisie vivent dans le design system, et le tableau de bord les appelle.
- La démo foot et `webivolley` reçoivent un Thème de Club fictif ; `asfontonne` cesse de partager ses valeurs avec `webisport`.
- Une Fiche « Écusson » du Socle fixera la zone de protection, la taille minimale et la pastille.
