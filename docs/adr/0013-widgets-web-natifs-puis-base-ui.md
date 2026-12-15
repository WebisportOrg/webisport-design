# Les widgets web des Outils partent du natif, et prennent Base UI là où le natif manque

Webigestion est le premier Support des Outils écrit en React (Vite + React 19, son ADR 0002). Ses premiers écrans emploient des widgets que le HTML ne couvre pas tous : le Menu d'actions d'une ligne de Table, l'Infobulle, puis la Liste de choix à recherche. Le tableau de bord, en PHP et en JS sans framework, recode les siens à la main (`render_table_actions_menu`, `filter-multiselect.js`). Le paquet ne livre aucun Composant React (ADR 0011) : chaque Support web écrit les siens d'après les Fiches, et c'est la Fiche qui doit dire sur quoi ils reposent.

**Un Composant web des Outils part du natif** : `<button>`, `<dialog>`, `<select>`, `<details>`, l'attribut `popover`, les champs `<input>` de leur type. **Quand le natif ne couvre pas un widget, un Support React prend la primitive de Base UI, et aucune autre bibliothèque headless.** C'est le choix de l'ADR 0008 de Katalyx, repris pour la même raison : le natif tient déjà la Fenêtre, la Liste de choix simple et la Section repliable, et ses trous se comblent widget par widget.

La rubrique « Plateformes » de chaque Fiche dit, pour React, l'élément natif ou la primitive de Base UI employée. Le tableau de bord, sans React, écrit le comportement que la Fiche décrit, au clavier compris, sur l'élément natif le plus proche.

Décidé à la session de cadrage du lot Outils de Webigestion ([#24](https://github.com/WebisportOrg/webisport-design/issues/24)).

## Ce qui en découle

- **Les widgets concernés en v1** : le Menu (`Menu` de Base UI), les Onglets (`Tabs`, le HTML n'ayant pas d'onglets natifs), l'Infobulle (`Tooltip`, P2) et la Liste de choix à recherche (`Combobox`), quand une Fiche en décrit une. L'Annonce reste une région live native, sans `Toast`. Une autre primitive n'entre que par la Fiche qui en a besoin.
- **Le style reste celui du design system** : les rôles `--ws-*` et le pont Tailwind, jamais le style par défaut d'une bibliothèque. Les garde-fous jugent le code du Support comme le reste (ADR 0008).
- **Le paquet ne dépend pas de Base UI** : c'est une dépendance du Support React, épinglée par lui. Si un deuxième Support React apparaît, la question d'un export `@webisport/design/react` se rouvre (ADR 0011).
- **Flutter garde ses widgets Material**, habillés par `webisport_design`, sans bibliothèque de plus.

## Pistes écartées

- **Une bibliothèque headless pour tout** (Base UI ou Radix) : le natif couvre déjà la Fenêtre, la Liste de choix et la Section repliable, avec le clavier et le lecteur d'écran du navigateur.
- **Tout à la main, comme le tableau de bord** : un Menu ou une Liste de choix à recherche au clavier et au lecteur d'écran est long à bien faire, et chaque Support le referait.
- **React Aria** : la plus rigoureuse, mais plus lourde et plus verbeuse que Base UI pour les trois widgets concernés.
- **Radix** : son développement ralentit au profit de Base UI.
- **shadcn/ui** : son rendu par défaut est celui que le design system quitte, et il recopie ses composants dans chaque Support.
