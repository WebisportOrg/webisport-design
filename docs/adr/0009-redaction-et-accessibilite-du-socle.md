# Rédaction et accessibilité du Socle

Aujourd'hui, aucun Support ne suit de règle d'écriture ni ne vise un niveau d'accessibilité. L'app et le tableau de bord vouvoient, les notifications push tutoient avec des émojis (« {nom}, tu es convoqué 👋 »), et l'Assistant tutoie les dirigeants. Les textes d'interface hésitent entre « Veuillez », « Une erreur est survenue » sans suite et « Êtes-vous sûr ? » suivi d'un « OK ». Côté accessibilité, l'app n'emploie presque pas `Semantics` hors du Musée, plusieurs écrans rétrécissent les cibles tactiles, et le tableau de bord retire le focus à quinze endroits. Aucun dépôt ne mentionne d'obligation légale.

Le design system fait de la **Rédaction** et de l'**Accessibilité** deux Fondations du Socle. Chaque Gamme y ajoute sa section, et l'Assistant a sa propre Fiche au Socle.

Décidé à la Question [Rédaction et accessibilité](https://github.com/WebisportOrg/webisport-design/issues/9).

## Rédaction

- **Les Supports vouvoient**, en Floor, notifications push comprises, et sans exception pour les mineurs. L'app ne sait pas qui lit, car le compte d'un Parent sert souvent pour l'enfant.
- **L'Assistant tutoie** la personne qu'il aide, par une Levée écrite dans sa Fiche, et dit « je ». Les messages qu'il prépare pour un Parent restent au vouvoiement. Il suit toutes les autres règles.
- **Qui parle** : sur les Supports d'un Club, l'interface ne dit ni « je » ni « nous ». Elle décrit ce qui se passe et, quand il faut un émetteur, nomme le Club (« Le FC Carros a modifié l'entraînement »). Webisport ne dit « nous » que sur ses propres Supports et dans « Propulsé par Webisport ».
- **Floor** :
  - typographie française : insécables avant `; : ! ?` et dans les « », apostrophe typographique, U+00A0 dans les nombres (ADR 0005) ;
  - pas de point médian, au profit de tournures neutres ;
  - une liste fermée de mots creux ;
  - rien d'inventé : un fait manquant s'écrit `[À compléter]` dans un brouillon et n'est jamais publié ;
  - aucun émoji dans un texte ;
  - le texte s'écrit en casse normale dans la source, et les capitales de la Signature 1 viennent du style.
- **Reflex** :
  - le vocabulaire de `webisport-context/GLOSSARY.md` : les termes « _Avoid_ » sont contrôlés par une liste générée depuis ce fichier, jamais recopiée ;
  - l'orthographe « e-mail ».
- **Outils (Reflex)** :
  - un bouton dit un verbe et son objet, jamais « OK », « Valider », « Oui » ni « Confirmer » seuls ;
  - une confirmation a pour titre une question avec un verbe et un objet, et son bouton reprend le verbe ;
  - une erreur dit ce qui s'est passé, puis quoi faire, sans erreur brute ni « Veuillez » ;
  - un état vide dit ce qui manque, puis l'action qui le remplit ;
  - pas de « ! ».
- **Publication** : le titre dit l'information, et les chiffres et fonctions sont tenus par `fonctions-et-preuves.md`.
- **Ce qu'écrit le Club** (articles du Site public, Textes modifiables, messages aux Membres) lui appartient. Les outils l'aident seulement, avec un champ alt proposé et des textes par défaut conformes.

**Amendement ([#65](https://github.com/WebisportOrg/webisport-design/issues/65), décembre 2026).** Une image produite par le paquet (les SVG des stores) écrit elle-même ses capitales, parce que le moteur qui la rend peut ignorer le style ; elle garde la casse d'origine en `aria-label`.

**Amendement ([#97](https://github.com/WebisportOrg/webisport-design/issues/97), décembre 2026).** Le tutoiement de l'Assistant n'est pas une Levée : `formal-address` est Floor, et une Levée n'en excepte aucun. C'est une exception à part, la seule d'une règle Floor, que `webisport-design verifier` reconnaît à deux conditions tenues ensemble : le fichier est nommé dans la clé `assistant` de `webisport-design.json`, et le texte porte le repère `tutoiement: Assistant` sur sa ligne ou seul au-dessus. Déclarer les fichiers ne suffit pas, parce que le code de l'Assistant écrit aussi pour les Parents ; le repère seul ne suffit pas, parce qu'il se poserait partout. Écartés : `formal-address` en Reflex, qui ouvrirait le tutoiement à tout Support par une Levée ; une raison par texte, qui se recopierait. La Fiche est dans les Outils, pas au Socle, qui n'a aucun Composant (ADR 0003) ; la Rédaction qu'elle fixe vaut aussi sur WhatsApp.

## Accessibilité

**WCAG 2.2 AA, entièrement en Floor, sur tous les Supports des deux Gammes, E-mails compris.** Le RGAA sert de grille de critères, selon la méthode du DSFR, sans déclaration de conformité. L'obligation légale fait l'objet d'une recherche à part.

Règles Floor du Socle :

1. Contraste des paires déclarées (ADR 0004). Le sens n'est jamais porté par la seule couleur : une erreur a toujours une icône et un texte, car le rouge d'erreur est proche de celui de certains Clubs.
2. Cibles tactiles de **48 × 48 dp dans les apps** (une main, au bord du terrain) et de 24 × 24 px dans le tableau de bord et sur le web.
3. Anneau de focus visible de 2 px, décalé de 2 px, dans un rôle focus fixe du Socle, jamais pris au Thème du Club. Jamais d'`outline: none` sans remplacement.
4. L'agrandissement du texte par le système n'est jamais bloqué, et les écrans tiennent 200 %.
5. Le mouvement réduit est respecté : transition instantanée, ou fondu de 100 ms au plus. Rien ne défile ni ne clignote seul sans pause.
6. Alternatives textuelles :
   - l'Écusson se dit « Écusson du <Club> », et il est décoratif s'il est placé à côté du nom du Club ;
   - les bandes, les icônes décoratives et l'ombre dure sont masquées aux technologies d'assistance ;
   - tout bouton fait d'une seule icône a un nom ;
   - toute image publiée a un alt.
7. La langue est déclarée. Une modale rend le focus à son déclencheur et se ferme avec Échap.

**Par outil** :

- le contraste, à l'émission ;
- `meetsGuideline` dans les tests de widgets Flutter (taille des cibles, cibles nommées, contraste du texte) ;
- axe-core sur les pages web ;
- les règles ast-grep de l'ADR 0008 pour la Rédaction, les `alt` et les noms de bouton.

**À la main** :

- un passage au lecteur d'écran (VoiceOver ou TalkBack, NVDA) avant qu'une Fiche de Composant interactif passe Prête ;
- un onglet Accessibilité dans chaque Fiche, avec les critères RGAA concernés et les contrastes mesurés par état.

## Pistes écartées

- **Le tutoiement pour les joueurs**, ou un Registre choisi selon le public : le lecteur réel est inconnu, et deux Registres dans une même app se contredisent.
- **Le vouvoiement pour l'Assistant** : sa spec a déjà choisi la conversation au tutoiement, qui convient au tête-à-tête.
- **Le vocabulaire en Floor** : certains termes à éviter sont légitimes dans un contexte, comme « responsable légal » dans une mention juridique.
- **Les capitales écrites dans la source** (`toUpperCase()`) : un lecteur d'écran peut les épeler, et la casse d'origine se perd.
- **Une conformité RGAA déclarée** : aucune obligation connue, et la recherche sur l'European Accessibility Act dira s'il en existe une.
- **24 × 24 dp dans les apps**, le minimum de WCAG 2.5.8 : trop petit pour un usage d'une main, debout.
- **Régir le contenu du Club** : ses textes et ses images lui appartiennent.

## Conséquences

- Les notifications push passent au vouvoiement et perdent leurs émojis. La seule chaîne de l'app qui tutoie un enfant passe au vouvoiement.
- Les 22 « tuteur » et « représentant légal » de l'app deviennent « Parent ». « email » devient « e-mail ».
- Les `toUpperCase()` de l'app passent au style, et les `shrinkWrap` avec `Size.zero` reçoivent une zone de toucher conforme.
- Le tableau de bord retrouve son focus et ses `alt`, et respecte `prefers-reduced-motion`.
- Les règles de Rédaction et d'accessibilité détectables rejoignent le lot ast-grep de l'ADR 0008, absorbées par le Cliquet.
