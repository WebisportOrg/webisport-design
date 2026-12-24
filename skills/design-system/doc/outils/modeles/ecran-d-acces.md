---
nom: Écran d'accès
statut: Spécifiée
theme: [chrome]
resume: L'écran qui précède un Outil (connexion, code reçu par e-mail, accès refusé), une seule tâche sur un contenu clair posé sur le chrome, hors de l'Enveloppe.
---

# Écran d'accès

## Problème et usage

Avant d'entrer dans un Outil, on se connecte, on saisit un code reçu par e-mail, ou l'on apprend qu'on n'a pas accès.

Dans Webigestion, les **Équipiers** se connectent avec Google, à condition que leur adresse `@webisport.com` figure dans une liste nominative ; les **Interlocuteurs** (les personnes d'un Club invitées par un Équipier) se connectent par un code reçu par e-mail, à condition que leur adresse ait été invitée. Il n'y a ni mot de passe ni lien magique, et une adresse inconnue reçoit à l'écran la même réponse qu'une adresse invitée, mais aucun e-mail (ADR 0003 de Webigestion).

Ce Modèle fixe leur forme commune : une seule tâche par écran, un formulaire court, sans navigation, sur le chrome du Support (Signature 3). Il vit **hors de l'[Enveloppe](enveloppe.md)** : la personne n'est pas encore connectée, ou n'a pas accès, et la navigation n'aurait rien à lui offrir.

Il s'emploie pour : la connexion, la demande et la saisie d'un code, la création ou la remise à zéro d'un mot de passe dans l'app, le choix d'un profil avant d'entrer, et les écrans « Connexion requise » et « Accès refusé ». Un formulaire long d'inscription (une licence) n'en est pas : c'est un assistant en étapes, une fois l'accès ouvert.

Un Modèle n'a jamais de code dans un paquet (ADR 0012) : il s'assemble dans le code partagé des Applications, dans le plugin et dans Webigestion.

## Composition

- Le **chrome** : l'aplat `chrome` du Thème résolu en fond de l'écran : celui du Club dans l'app d'un Club et le tableau de bord, celui de l'identité Webisport dans Webigestion et les apps sportives.
- L'**Écusson** du Club, ou l'**Emblème** sur un Support Webisport, et le nom du Support ou du Club en Fjalla One capitales, `on-chrome`. L'Écusson suit la Fondation [Écusson](../../socle/fondations/ecusson.md), sur sa pastille claire quand son bord se perd sur le chrome ; l'Emblème se pose sur sa pastille blanche (ADR 0010). **Néo n'y apparaît pas** : jamais en tête d'une page (ADR 0010, `neo-placement`).
- Au plus **un petit groupe de bandes**, dans le chrome, à l'écart de l'Écusson et du titre (`bands-misused`). Il est permis, pas exigé.
- Le **contenu clair** posé sur le chrome, en `surface`, avec son coin de `radius-corner` (voir Disposition). Ce n'est pas une [Carte](../composants/carte.md) : c'est le contenu de la Signature 3, et rien ne s'y emboîte.
- Dans le contenu, de haut en bas :
  - le titre de la tâche (`h1`), en Fjalla One capitales (« Se connecter », « Saisir le code ») et, au besoin, une phrase qui dit ce qui va se passer ;
  - un [Avis](../composants/avis.md) d'erreur, seulement après une réponse du serveur ;
  - au plus trois [Champs](../composants/champ.md), chacun avec son libellé visible et son `autocomplete` ;
  - un [Bouton](../composants/bouton.md) principal, en aplat de chrome, sur toute la largeur du contenu, qui reprend le titre ;
  - les actions secondaires dessous : des [Liens](../composants/lien.md) quand elles mènent ailleurs (« Changer d'adresse »), un Bouton discret quand elles agissent sur place (« Renvoyer le code »).
- **Connexion des Équipiers (Webigestion)** : un seul Bouton « Se connecter avec Google », qui mène à Google. C'est la seule exception au [Bouton](../composants/bouton.md) secondaire teinté : un Bouton neutre (filet `field-border`, fond `surface`, libellé `text`), sur toute la largeur du contenu, avec le logo officiel de Google à gauche du libellé, comme le demandent les règles de marque de Google pour ce bouton (arbitrage de Victor, #24). Le logo est une marque tierce posée en image (`<img>`, `alt=""` puisque le libellé dit « Google »), à la place de l'icône du Bouton et à sa taille, 20 px ; ce n'est pas une icône, et il ne relève pas de la famille d'icônes (`foreign-icon-family`). Il garde ses couleurs et son dessin, jamais recolorés au Thème. L'écran n'a pas de Bouton principal.
- **Connexion des Interlocuteurs (Webigestion)** : deux écrans. D'abord l'adresse e-mail et « Recevoir un code » ; puis le code, « Se connecter », et dessous « Renvoyer le code » et « Changer d'adresse ».
- **Connexion requise, Accès refusé (tableau de bord)** : le titre, une phrase qui dit pourquoi et quoi faire, et une seule action (« Se connecter », qui mène à la connexion de WordPress ; « Se déconnecter »). Ni icône sur pastille (`icon-on-tinted-disc`), ni Champ.

<!-- exemple ecran-d-acces:connexion -->

<!-- exemple ecran-d-acces:code -->

<!-- exemple ecran-d-acces:google -->

<!-- exemple ecran-d-acces:acces-refuse -->

## Disposition

- **Téléphone, et l'app** : le chrome occupe le haut de l'écran, avec le bouton de retour à gauche quand l'écran en a un (un Bouton d'icône seule nommé par sa destination) et le petit groupe de bandes à droite. Le contenu clair monte du bas jusque sous le chrome, sur toute la largeur, avec son coin haut droit en `radius-corner` et ses autres coins droits, comme dans l'Enveloppe de l'app (Signature 3). L'Écusson ou l'Emblème se pose à cheval sur la limite, à gauche, à 56 px dont la moitié sur le chrome (Fondation Écusson) ; le nom du Support se lit dans le chrome.
- **Grand écran (web)** : le chrome remplit la fenêtre. Le contenu clair se centre, en largeur de lecture, 400 px au plus (arbitrage de Victor, #24 ; au-delà, un champ d'adresse ou de code s'étire plus que ce qu'on lit d'un coup d'œil), l'Écusson ou l'Emblème à cheval sur son bord haut, à gauche, le nom du Support au-dessus, dans le chrome. Son coin haut droit est en `radius-corner`, ses trois autres en `radius-card` (arbitrage de Victor, #24 ; la Signature 3 arrondit « le seul coin qui touche le chrome » ; un contenu centré touche le chrome par ses quatre côtés, et des coins droits sur trois d'entre eux le feraient paraître coupé).
- Dans le contenu : un retrait de `space-24` (`space-16` sous 640 px de fenêtre, et dans l'app), un écart de `space-16` entre les Champs, de `space-24` entre le formulaire et les actions secondaires. Les actions secondaires se centrent sous le Bouton.
- Le contenu ne défile que s'il le faut (clavier ouvert, texte agrandi) ; le Bouton principal ne se colle jamais au bas de l'écran au-dessus du clavier.

<!-- exemple ecran-d-acces:telephone -->

<!-- exemple ecran-d-acces:app -->

## Comportement

- **Envoi** : le Bouton principal passe en chargement pendant l'envoi et ne s'enclenche pas deux fois. L'Avis d'erreur n'apparaît qu'après la réponse du serveur (`fake-success`).
- **Erreurs** : une erreur dit ce qui s'est passé, puis quoi faire (`error-message`) : « Ce code ne correspond pas, ou il a expiré. Demandez un nouveau code. » Elle ne dit jamais laquelle d'une adresse ou d'un mot de passe est fausse. L'erreur propre à un Champ (une adresse mal formée) s'écrit sous lui, reliée à lui, avant tout envoi.
- **Adresse inconnue** : la demande de code répond la même chose pour une adresse invitée et pour une adresse inconnue, et cette réponse ne prétend pas qu'un e-mail est parti : « Si cette adresse a été invitée, un code vient de lui être envoyé. » (ADR 0003 de Webigestion, `fake-success`).
- **Code** : un seul Champ, qui accepte le collage et le remplissage par le système (`autocomplete="one-time-code"`, `inputmode="numeric"` ; `AutofillHints.oneTimeCode` dans l'app). Un affichage en cases reste un seul champ derrière. « Renvoyer le code » se désactive pendant l'envoi.
- **Google** : le Bouton mène à Google dans la même fenêtre ; au retour, un refus (adresse absente de la liste des Équipiers) ramène à l'écran avec un Avis d'erreur qui dit à qui s'adresser.
- **Après l'accès** : la personne arrive sur la page qu'elle demandait, ou sur l'accueil de l'Outil.
- **Mouvement** : rien n'apparaît en fondu ni ne glisse à l'entrée (`fade-in-on-entry`) ; le passage de l'adresse au code est un changement de page.

## Accessibilité

**Critères RGAA** (4.1.2) : 1.1, 1.2, 7.5, 8.3, 8.5, 8.6, 9.1, 10.7, 11.1, 11.2, 11.9, 11.10, 11.13, 12.8.

- **Repères et titres** : le contenu est dans `<main>` ; un seul `h1`, le titre de la tâche. Le nom du Support dans le chrome n'est pas un titre. Le `<title>` de la page reprend le titre de la tâche et le nom du Support (« Se connecter - Webigestion »), et la page déclare `lang="fr"`.
- **Champs** : chacun a son libellé visible et sa finalité déclarée (`autocomplete="email"`, `one-time-code`, `current-password`, `new-password`), pour que le navigateur, le gestionnaire de mots de passe ou le système le remplissent (RGAA 11.13). Rien n'empêche le collage : se connecter ne demande ni de retenir ni de recopier à la main (WCAG 3.3.8).
- **Erreurs** : l'Avis d'erreur est une alerte (`role="alert"`), lue dès qu'il arrive ; le focus reste dans le formulaire, sur le Champ en faute s'il y en a un. L'erreur d'un Champ lui est reliée par `aria-describedby`, et le Champ porte `aria-invalid`.
- **Messages d'état** : « Si cette adresse a été invitée, un code vient de lui être envoyé. » et l'état de « Renvoyer le code » sont dans une région `role="status"` (RGAA 7.5). « Connexion requise » et « Accès refusé » sont des pages, pas des messages d'état : leur titre est le `h1`, sans `role="status"` autour du tout.
- **Écusson et Emblème** : décoratifs à côté du nom du Club ou du Support (`alt=""`, `ExcludeSemantics`) ; seuls, « Écusson du FC Exemple » (`missing-alt`).
- **Logo de Google** : décoratif (`alt=""`), puisque le libellé « Se connecter avec Google » nomme déjà le Bouton ; le nom accessible est le libellé seul.
- **Ordre du focus** : le bouton de retour s'il existe, les Champs, le Bouton principal, puis les actions secondaires.
- **Tests** : l'écran de l'app passe `meetsGuideline`, celui du web axe-core, avec et sans l'Avis d'erreur.

## Exemple

L'exemple est décrit ici<!-- provenance:debut --> ; la Fiche passera Spécifiée avec sa Planche, sous l'identité Webisport et sous le Thème de référence « Jaune et bleu nuit »<!-- provenance:fin -->.

- **Webigestion, connexion d'un Interlocuteur, sous l'identité Webisport** : sur le chrome bleu, « Webigestion » en Fjalla One capitales blanches ; à droite, trois bandes. Le contenu clair, centré, porte l'Emblème à cheval sur son bord haut, à gauche, sur sa pastille blanche, et son coin haut droit arrondi de 24. Dedans : « Se connecter » en `h1`, « Recevez un code par e-mail pour vous connecter. », le Champ « Adresse e-mail », le Bouton principal « Recevoir un code ». À l'écran suivant : « Saisir le code », le Champ « Code reçu par e-mail », « Se connecter », puis « Renvoyer le code » et « Changer d'adresse ».
- **Tableau de bord du FC Exemple, sous « Jaune et bleu nuit »** : sur le chrome bleu nuit, l'Écusson fictif des Planches sur sa pastille claire et « FC Exemple » ; le contenu clair porte « Accès refusé » en `h1`, « Votre compte n'a pas accès au tableau de bord du FC Exemple. Demandez l'accès à la personne qui gère le tableau de bord du Club. », et le Bouton « Se déconnecter ».
- **App du FC Exemple, mot de passe oublié** : le chrome bleu nuit avec le bouton de retour « Revenir à la connexion », l'Écusson à cheval à gauche, le contenu clair au coin haut droit arrondi ; « Saisir le code » en `h1`, un seul Champ de code, et le Bouton principal « Changer le mot de passe ».

```html
<main>
  <!-- chrome : l'Emblème ou l'Écusson, le nom du Support, au plus un petit groupe de bandes -->
  <section aria-labelledby="titre">
    <h1 id="titre">Se connecter</h1>
    <!-- Avis d'erreur (role="alert"), seulement après la réponse du serveur -->
    <form>
      <label for="adresse">Adresse e-mail</label>
      <input id="adresse" type="email" autocomplete="email" required>
      <button type="submit">Recevoir un code</button>
    </form>
  </section>
</main>
```

## À faire / À éviter

- **À faire** · Reflex · relecture : un `autocomplete` sur chaque Champ d'accès, et le collage toujours permis.
- **À faire** · Reflex · relecture `button-label` : un Bouton principal qui dit le verbe et son objet (« Recevoir un code »), jamais « Valider ».
- **À faire** · Floor · relecture `fake-success` : « Si cette adresse a été invitée, un code vient de lui être envoyé. », la même réponse pour toute adresse.
- **À faire** · Reflex · relecture `error-message` : « Ce code ne correspond pas, ou il a expiré. Demandez un nouveau code. »
- **À éviter** · Floor · relecture `neo-placement` : Néo au-dessus ou à côté du formulaire de connexion.
- **À éviter** · Floor · relecture `generated-imagery` : une illustration ou une photo à côté du formulaire.
- **À éviter** · Floor · lint `gradient-or-glow` : un fond en dégradé ou un halo derrière le contenu.
- **À éviter** · Floor · lint `uppercase-in-source` : « SE CONNECTER » tapé en capitales, comme dans l'app d'aujourd'hui.
- **À éviter** · Floor · lint `foreign-icon-family` : le logo de Google tiré d'une famille d'icônes (Font Awesome `fa-google`, un paquet d'icônes de marques) ; c'est le fichier officiel de Google, posé en `<img>`.
- **À éviter** · Reflex · relecture : un code découpé en cases qui sont autant de champs séparés, qu'on ne peut pas coller d'un coup.

## Migration

Chaque Support recode ces écrans. Ce Modèle remplace `LicenceAuthShell`, `render_gate_message` et la connexion de Webigestion (inventaire).

- l'app a `LicenceAuthShell`, qui empile trois aplats (la couleur secondaire, la couleur primaire avec le titre en capitales tapées, puis la surface), arrondit deux coins de 28 et pose le logo du Club au centre ; il porte la connexion, la recherche de licence, le mot de passe oublié et son code, le choix du profil ;
- le tableau de bord a `render_gate_message` (« Connexion requise », « Accès refusé ») : l'Écusson et le nom du Club, une icône, un titre, un message et un Bouton, le tout dans une région `role="status"` ;
- Webigestion n'a pas encore d'écran.

`LicenceAuthShell` limite ses formulaires à 600 px sur tablette ; le contenu passe à 400 px. L'affichage en cases de `Pinput`, dans l'app, est gardé s'il reste un seul champ.
