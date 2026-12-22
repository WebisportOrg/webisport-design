// PROTOTYPE jetable (Question #60). Trois variantes de la direction des Outils, quatre écrans,
// ?v=A|B|C &e=accueil|liste|fiche|formulaire|icones &t=jaune|rouge|vert|grenat, et p1…p7 pour les sept points.
// Données entièrement fictives. Aucun enregistrement.
(() => {
  const VARIANTES = { F: 'Direction retenue', A: 'Tableau de bord assaini', D: 'Tableau de bord en couleurs', B: 'Tribune', C: 'Programme vivant' }
  const ECRANS = { accueil: 'Accueil', liste: 'Inscriptions', fiche: 'Fiche licencié', formulaire: 'Formulaire', icones: 'Icône Inscriptions' }
  const POINTS = [
    ['accent', 'Seconde couleur du Club', { absente: 'Absente', touche: 'En touche' }],
    ['kpi', 'Chiffres clés', { egales: 'Égales', dominante: 'Une dominante' }],
    ['lignes', 'Lignes de Table', { confort: 'Confortables', compactes: 'Compactes' }],
    ['cats', 'Catégories', { teintes: 'Teintes réservées', neutres: 'Neutres' }],
    ['fjalla', 'Fjalla One', { titres: 'Titres et chiffres', partout: 'Partout' }],
    ['coins', 'Coins', { nets: '4 et 8 px', ronds: 'Plus ronds' }],
    ['assistant', 'Assistant', { flottant: 'Flottant', coquille: 'Coquille' }],
  ]
  const DEFAUTS = {
    F: ['touche', 'egales', 'confort', 'teintes', 'partout', 'nets', 'coquille'],
    A: ['absente', 'egales', 'confort', 'teintes', 'titres', 'nets', 'flottant'],
    D: ['absente', 'egales', 'confort', 'teintes', 'titres', 'nets', 'flottant'],
    B: ['touche', 'dominante', 'confort', 'neutres', 'titres', 'ronds', 'coquille'],
    C: ['touche', 'egales', 'compactes', 'neutres', 'partout', 'nets', 'coquille'],
  }
  const q = new URLSearchParams(location.search || location.hash.slice(1))
  const S = { v: VARIANTES[q.get('v')] ? q.get('v') : 'F', e: ECRANS[q.get('e')] ? q.get('e') : 'accueil', t: THEMES[q.get('t')] ? q.get('t') : 'jaune', p: {}, filtre: '', nu: q.has('nu') }
  POINTS.forEach(([, , o], i) => { if (o[q.get('p' + (i + 1))]) S.p[i] = q.get('p' + (i + 1)) })
  // D reprend la composition de A, et rend sa couleur à chaque sujet : club = licenciés, violet = app et paiement en ligne,
  // vert = argent reçu, cyan = à venir, orange = à traiter, rose = en retard ou refusé.
  const V = () => (S.v === 'F' ? (S.e === 'formulaire' ? 'C' : 'D') : S.v)
  const F = () => S.v === 'F'
  const comme = (v) => V() === v || (V() === 'D' && v === 'A')
  const val = (i) => S.p[i] ?? DEFAUTS[S.v][i]

  const i = (n, c = '') => `<span class="i ${c}" aria-hidden="true">${n}</span>`
  const METIER = {
    convocation: '<path d="M10 8h11v3l-5.3 1.2A6 6 0 1 1 10 8z"/><circle cx="10" cy="14" r="1.5"/><path d="M6.5 3.5 7.5 5M11 3v2M15.5 3.5 14.5 5"/>',
    maillot: '<path d="M9 3.5c.5 1.3 1.6 2 3 2s2.5-.7 3-2l4.2 1.5L21 9.5 18 11v9.5H6V11L3 9.5 4.8 5z"/><path d="M10.25 8.5v12M13.75 8.5v12" stroke-width="1.5"/>',
  }
  const metier = (n) => `<span class="metier" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${METIER[n]}</svg></span>`
  const ecusson = () => { const v = THEMES[S.t].vars; return `<svg class="ecusson" viewBox="0 0 38 44" role="img" aria-label="Écusson du FC Belleroche"><path d="M2 3h34v22c0 9-8 14-17 18C10 39 2 34 2 25z" fill="#fff"/><path d="M4 5h30v20c0 8-7 12-15 16C11 37 4 33 4 25z" fill="${v.chrome}"/><path d="M4 21 34 7v11L6 31c-1.300-2-2-4-2-6z" fill="${v.accent}"/><circle cx="19" cy="21" r="6" fill="#fff"/><path d="m19 17 3.600 2.600-1.400 4.200h-4.400l-1.400-4.200z" fill="${v.chrome}"/></svg>` }
  const statut = (t) => { const [c, ic] = { Payé: ['ok', 'check'], Payée: ['ok', 'check'], 'Partiellement payé': ['warn', 'schedule'], 'En attente': ['warn', 'schedule'], Impayé: ['err', 'error'], 'En retard': ['err', 'error'], 'Pièce refusée': ['err', 'error'], Programmée: [V() === 'D' ? 'cyan' : '', 'calendar_today'], Validée: ['ok', 'check'], 'Saisie manuelle': ['', 'edit'], 'Compte créé': ['ok', 'check'] }[t] ?? ['', 'schedule']; return `<span class="statut ${c}">${i(ic, 's')}${t}</span>` }
  const CAT = { U6: 'c3', U13: 'c1', Seniors: 'c2', Dirigeant: 'c4', 'U13 F': 'c1' }
  const eti = (t) => `<span class="eti ${CAT[t] ?? ''}">${t}</span>`
  const ini = (n) => n.split(' ').map((x) => x[0]).join('').slice(0, 2)
  const portrait = (n, c = '') => `<span class="portrait ${c}" aria-hidden="true">${ini(n)}</span>`
  const e = (n) => `${n.toLocaleString('fr-FR').replace(/\u202f/g, '\u00a0')}\u00a0€`
  const anneau = (p, t = `${p}\u00a0%`) => `<svg class="anneau" viewBox="0 0 40 40" role="img" aria-label="${p} %"><circle class="fond" cx="20" cy="20" r="17"/><circle class="val" cx="20" cy="20" r="17" pathLength="100" stroke-dasharray="${p} 100" stroke-linecap="${p > 4 ? 'round' : 'butt'}" transform="rotate(-90 20 20)"/><text x="20" y="20.500">${t}</text></svg>`
  const barre = (p, l) => `<div class="barre" role="img" aria-label="${l}"><span style="width:${p}%"></span></div>`
  const titre = (t, lien) => `<div class="titre"><h2>${t}</h2>${lien ? (F() && /^(Modifier|Ajouter|Gérer)/.test(lien) ? `<button class="b c pousse">${i(lien === 'Ajouter' ? 'add' : lien === 'Modifier' ? 'edit' : 'euro', 's')}${lien}</button>` : `<a href="#">${lien}</a>`) : ''}</div>`
  const va = (ecran) => `href="#" data-va="${ecran}"`

  /* ---------- Coquille ---------- */
  const NAV = [
    ['', [['home', 'Tableau de bord', 'accueil']]],
    ['Gérer', [['calendar_today', 'Saisons'], ['assignment_ind', 'Inscriptions', 'liste'], ['sell', 'Catégories'], ['euro', 'Cotisations'], ['@maillot', 'Équipements'], ['shopping_cart', 'Boutique'], ['local_cafe', 'Buvette']]],
    ['Communiquer', [['newspaper', 'Publications'], ['mail', 'Messagerie'], ['groups', 'Groupes'], ['flag', 'Signalements']]],
    ['Sur le terrain', [['sports_soccer', 'Entraînements'], ['@convocation', 'Convocations'], ['directions_run', 'Stages'], ['trophy', 'Compétitions']]],
    ['Vie du club', [['calendar_month', 'Événements'], ['account_balance', 'Musée'], ['handshake', 'Partenaires'], ['menu_book', 'Wikifoot']]],
  ]
  const actif = () => (S.e === 'accueil' ? 'accueil' : 'liste')
  const assistant = `<button class="b assistant-coquille">${i('auto_awesome')}Assistant</button>`
  const laterale = () => `<aside class="laterale chrome"><div class="laterale-dedans">
    ${V() === 'D' && !F() ? `<div class="pied tete-d">${portrait('Inès Carrel', 'clair')}<span>Inès Carrel<small>FC Belleroche</small></span><span class="pousse">${ecusson()}</span></div>` : `<a class="club" ${va('accueil')}>${ecusson()}<span>FC Belleroche</span></a>`}
    <nav class="nav" aria-label="Navigation principale">${NAV.map(([t, l]) => `${t ? `<h2>${t}</h2>` : ''}<ul>${l.map(([ic, n, to]) => `<li><a ${va(to ?? '')} ${to && to === actif() ? 'aria-current="page"' : ''}>${ic[0] === '@' ? metier(ic.slice(1)) : i(ic, to === actif() ? 'plein' : '')}${n}</a></li>`).join('')}</ul>`).join('')}</nav>
    ${assistant}
    ${V() === 'D' && !F() ? '' : `<div class="pied">${portrait('Inès Carrel', 'clair')}<span>Inès Carrel</span></div>`}</div></aside>`
  const haut = () => `<div class="haut ${''}"><button class="b burger" aria-label="Ouvrir le menu" data-burger>${i('menu', 'l')}</button>
    <a class="club telephone" ${va('accueil')}>${ecusson()}<span>FC Belleroche</span></a>
    <label class="recherche">${i('search')}<span class="lu">Rechercher</span><input placeholder="Un licencié, un paiement, une équipe"></label>
    <button class="choix bureau">${i('calendar_today', 's')}Saison 2026-2027${i('expand_more', 's')}</button>
    <span class="pousse bureau"></span><button class="b assistant-coquille" aria-label="Assistant">${i('auto_awesome')}<span class="bureau">Assistant</span></button></div>`
  const bandes = '<svg class="bandes" viewBox="0 0 132 56" aria-hidden="true"><path d="M34 0h22L22 56H0z" fill="var(--b1)"/><path d="M72 0h22L60 56H38z" fill="var(--on-chrome)" opacity=".9"/><path d="M110 0h22L98 56H76z" fill="var(--b1)"/></svg>'
  const entete = (h, sous, actions, retour) => {
    const r = retour ? `<a class="retour" ${va('liste')}>${i('arrow_back', 's')}Inscriptions</a>` : ''
    return `${r}<div class="entete"><div><h1>${h}</h1>${sous ? `<p class="sous">${sous}</p>` : ''}</div>${actions ? `<div class="actions">${actions}</div>` : ''}</div>`
  }
  // C : l'en-tête vit dans le chrome ; A et B : sur le fond.
  const page = (tete, corps, boite = false) => `<div class="coquille">${laterale()}<div class="principal">${haut()}${V() === 'C'
    ? `<div class="tete chrome">${bandes}${tete}</div><main class="contenu"><div class="${boite ? 'chevauche' : 'sansboite'}">${corps}</div></main>`
    : `<main class="contenu">${tete}${corps}</main>`}</div></div><button class="b p assistant-flottant">${i('auto_awesome')}Assistant</button>`

  /* ---------- Accueil ---------- */
  const KPI = [
    ['savings', '10 400 €', 'Encaissé', '54 licenciés sur 70', 'ok'],
    ['payments', '3 340 €', 'Reste à encaisser', 'dont 100 € programmés', ''],
    ['groups', '70', 'Licenciés', 'tous ont un compte app', ''],
    ['folder_open', '1', 'Dossier incomplet', 'une pièce à fournir', ''],
  ]
  const KPI_D = [
    ['groups', '70', 'Licenciés', 'saison 2026-2027', ''],
    ['phone_iphone', '70', 'Comptes app', 'tous les licenciés', 'violet'],
    ['folder_open', '1', 'Dossier incomplet', 'pièce refusée', 'rose'],
    ['savings', '10 400 €', 'Encaissé', '54 licenciés', 'ok'],
    ['event_upcoming', '100 €', 'Programmé', 'échéances à venir', 'cyan'],
    ['payments', '3 340 €', 'Reste à encaisser', '16 licenciés', 'warn'],
  ]
  const SUJETS = ['club', 'violet', 'cyan', 'warn', 'ok']
  const kpi = ([ic, n, l, d, c]) => `<a class="kpi s-${c || 'club'}" ${va('liste')}><span class="pastille ${c}">${i(ic, 'l')}</span><span><b>${n}</b><span class="lib">${l}</span><span class="det">${d}</span></span></a>`
  const chiffres = () => val(1) === 'egales'
    ? `<div class="kpis">${(V() === 'D' ? KPI_D : KPI).map(kpi).join('')}</div>`
    : `<div class="domine"><section class="heros chrome"><div><h2>Cotisations encaissées</h2><p class="grand">10 400 €</p><p>sur 13 740 € attendus cette saison</p><ul><li><b>3 340 €</b>reste à encaisser</li><li><b>100 €</b>programmés</li></ul></div>${anneau(76)}</section><div class="seconds">${KPI.slice(2).map(kpi).join('')}${kpi(['event_upcoming', '50 €', 'En retard', 'un chèque, attendu le 15 novembre', 'warn'])}</div></div>`
  const PARCOURS = [['Licenciés', 70], ['Comptes créés', 70], ['Infos vérifiées', 69], ['Documents complets', 69], ['Cotisations payées', 54]]
  const parcours = () => `<section class="carte">${titre('Parcours d’inscription')}<ul class="etapes">${PARCOURS.map(([l, n], k) => `<li class="s-${F() ? 'club' : SUJETS[k]}"><p class="l">${l}<span class="num">${n}<span class="lu"> sur 70</span></span></p>${barre((n / 70) * 100, `${l} : ${n} sur 70`)}</li>`).join('')}</ul></section>`
  const entonnoir = () => `<section class="carte">${titre('Parcours d’inscription', 'Voir les inscriptions')}<ul class="entonnoir">${PARCOURS.map(([l, n]) => `<li><b>${n}</b>${barre((n / 70) * 100, `${l} : ${n} sur 70`)}<span>${l}</span></li>`).join('')}</ul></section>`
  const modes = () => `<section class="carte">${titre('Modes de paiement')}<ul class="lignes">${[['Application', '49 paiements', 9820, 91], ['Chèque', '1 paiement', 200, 2], ['Autres', '4 paiements', 380, 7]].map(([l, d, m, p], k) => `<li class="s-${(F() ? ['violet', 'club', 'club'] : ['violet', 'cyan', 'warn'])[k]}">${anneau(p)}<div class="t"><strong>${l}</strong><span>${d}</span></div><span class="num">${e(m)}</span></li>`).join('')}</ul></section>`
  const dus = () => `<section class="carte">${titre('Restent à payer', 'Tout voir')}<ul class="lignes">${['Élise Roque', 'Marius Teyssier', 'Jeanne Aubanel', 'Sofia Mercadal'].map((n) => `<li>${portrait(n)}<div class="t"><strong>${n}</strong><span>Seniors</span></div><span class="num">${e(220)}</span></li>`).join('')}</ul></section>`
  const cheques = () => `<section class="carte">${titre('Chèques à remettre', 'Voir l’échéancier')}<ul class="lignes">${[['Lina Castel', '15 novembre', 'En retard'], ['Lina Castel', '15 janvier', 'Programmée']].map(([n, d, s]) => `<li>${portrait(n)}<div class="t"><strong>${n}</strong><span>U13, le ${d}</span></div><div style="text-align:right"><span class="num">${e(50)}</span><br>${statut(s)}</div></li>`).join('')}</ul></section>`
  const recouvrement = () => `<section class="carte s-ok">${titre('Recouvrement des cotisations', 'Voir les paiements')}<p style="display:flex;align-items:baseline;gap:10px;margin-bottom:12px"><span class="num" style="font-size:40px;line-height:46px">76 %</span><span class="muted">de 13 740 € attendus</span></p>${barre(76, '76 % encaissés')}<dl class="defs" style="margin-top:16px"><div><dt>Encaissé</dt><dd class="num">10 400 €</dd></div><div><dt>Programmé</dt><dd class="num">100 €</dd></div><div><dt>Reste à encaisser</dt><dd class="num">3 340 €</dd></div></dl></section>`
  const avis = () => `<div class="avis">${i('warning', 'l')}<div><strong>74 matchs à venir n’ont pas d’équipe</strong>Les éducateurs ne peuvent pas convoquer tant que leur compétition n’est pas rattachée.</div><a class="b" href="#">Rattacher les équipes</a></div>`
  const atraiter = () => `<section class="carte">${titre('À traiter')}<ul class="lignes">
    <li><span class="marque warn">${i('warning','l')}</span><div class="t"><strong>74 matchs à venir n’ont pas d’équipe</strong><span>Les éducateurs ne peuvent pas convoquer</span></div><a class="b c" href="#">Rattacher</a></li>
    <li><span class="marque">${i('payments','l')}</span><div class="t"><strong>Chèque de Lina Castel, 50 €</strong><span>Attendu le 15 novembre</span></div><a class="b c" href="#">Encaisser</a></li>
    <li><span class="marque">${i('folder_open','l')}</span><div class="t"><strong>Dossier de Noah Vidal</strong><span>Photo d’identité refusée</span></div><a class="b c" ${va('fiche')}>Ouvrir</a></li></ul></section>`
  const derniers = () => `<section class="carte pleine"><div class="titre" style="padding:20px 24px 0;margin-bottom:8px"><h2>Derniers paiements</h2><a href="#">Tout voir</a></div><table class="table"><thead><tr><th>Licencié</th><th>Mode</th><th>Date</th><th>Statut</th><th class="d">Montant</th></tr></thead><tbody>${[['Adam Verdier', 220], ['Rose Lantier', 200], ['Paul Escoffier', 220], ['Basile Orsini', 220], ['Zoé Pradel', 120]].map(([n, m]) => `<tr><td><div class="qui">${portrait(n)}<a ${va('fiche')}>${n}</a></div></td><td class="bureau">Application</td><td class="bureau">25 nov. 2026</td><td class="bureau">${statut('Payé')}</td><td class="d num">${e(m)}</td></tr>`).join('')}</tbody></table></section>`
  const accueil = () => {
    const sous = `Inscriptions et cotisations <span aria-hidden="true">·</span> saison 2026-2027`
    const act = `<button class="b">${i('upload')}Importer Footclub</button><a class="b p" ${va('formulaire')}>${i('person_add')}Ajouter un licencié</a>`
    const t = entete('Tableau de bord', sous, act)
    if (comme('A')) return page(t, `${avis()}${chiffres()}<div class="g g2">${recouvrement()}${parcours()}</div><div class="g g3">${cheques()}${modes()}${dus()}</div>${derniers()}`)
    if (V() === 'B') return page(t, `${chiffres()}<div class="g g21"><div class="pile">${atraiter()}${entonnoir()}</div><div class="pile">${modes()}${dus()}</div></div>`)
    return page(t, `${chiffres()}<div class="g g21"><div class="pile">${atraiter()}${derniers()}</div><div class="pile">${parcours()}${modes()}</div></div>`, true)
  }

  /* ---------- Inscriptions ---------- */
  const NOMS = [['Lina Castel', 'U13', 'Joueur', 'Partiellement payé', 200, 100], ['Gabriel Ferrand', 'U13', 'Joueur', 'Payé', 200, 200], ['Noah Vidal', 'U13', 'Joueur', 'Pièce refusée', 200, 0], ['Élise Roque', 'Seniors', 'Joueur', 'En attente', 220, 0], ['Paul Escoffier', 'Seniors', 'Joueur', 'Payé', 220, 220], ['Théo Marchetti', 'U6', 'Joueur', 'Payé', 120, 120], ['Maya Fontaine', 'U13 F', 'Joueur', 'Partiellement payé', 240, 80], ['Rose Lantier', 'U13', 'Joueur', 'Payé', 200, 200], ['Karim Belaïd', 'Dirigeant', 'Dirigeant', 'Payé', 60, 60], ['Basile Orsini', 'Seniors', 'Joueur', 'Payé', 220, 220], ['Zoé Pradel', 'U6', 'Joueur', 'Payé', 120, 120], ['Marius Teyssier', 'Seniors', 'Éducateur', 'En attente', 220, 0]]
  const FILTRES = [['', 'Toutes', 70], ['Payé', 'Payées', 54], ['Partiellement payé', 'Partielles', 2], ['En attente', 'En attente', 13], ['Pièce refusée', 'Pièce refusée', 1]]
  const table = () => { const l = NOMS.filter((r) => !S.filtre || r[3] === S.filtre); return `<table class="table"><caption class="lu">Inscriptions de la saison 2026-2027</caption><thead><tr><th><input type="checkbox" class="coche" aria-label="Tout sélectionner"></th><th aria-sort="ascending">Licencié</th><th>Catégorie</th><th>Rôle</th><th>Footclub</th><th>Inscription</th><th class="d">Payé</th><th class="d">Cotisation</th><th><span class="lu">Actions</span></th></tr></thead><tbody>${l.map(([n, c, r, s, m, p], k) => `<tr><td class="bureau"><input type="checkbox" class="coche" aria-label="Sélectionner ${n}"></td><td><div class="qui">${portrait(n)}<div><a ${va('fiche')}>${n}</a><span class="det">2602001${String(k + 21)}</span></div></div></td><td>${eti(c)}</td><td class="bureau">${V() === 'D' ? `<span class="eti r-${r[0]}">${r}</span>` : r}</td><td class="bureau">${statut(k % 4 === 1 ? 'Validée' : 'Saisie manuelle')}</td><td>${statut(s)}</td><td class="d num bureau">${e(p)}</td><td class="d num">${e(m)}</td><td class="d bureau"><button class="b c n">Actions${i('expand_more', 's')}</button></td></tr>`).join('')}</tbody></table>
    <div class="sous-table"><span>${l.length} affichées${S.filtre ? '' : ' sur 70'}</span><span class="pousse"></span><button class="b c n" disabled style="opacity:.55">${i('chevron_left', 's')}Précédent</button><button class="b c n">Suivant${i('chevron_right', 's')}</button></div>` }
  const liste = () => {
    const act = `<button class="b">${i('upload')}Importer Footclub</button><a class="b p" ${va('formulaire')}>${i('person_add')}Ajouter un licencié</a>`
    const onglets = `<nav class="onglets" aria-label="Inscriptions">${['Liste', 'Saisies terrain', 'Imports', 'Configuration'].map((o, k) => `<a href="#" ${k ? '' : 'aria-current="page"'}>${o}</a>`).join('')}</nav>`
    const cherche = `<label class="recherche">${i('search')}<span class="lu">Rechercher un licencié</span><input placeholder="Nom, prénom, n° de personne"></label>`
    const choix = (t) => `<button class="choix">${t}${i('expand_more', 's')}</button>`
    const outils = `<button class="b n bureau">${i('view_column')}Colonnes</button><button class="b n bureau">${i('download')}Exporter</button>`
    const puces = `<div class="filtres defiler" role="group" aria-label="Filtrer par statut">${FILTRES.map(([k, l, n]) => `<button class="puce" data-filtre="${k}" aria-pressed="${S.filtre === k}">${l}<span class="num">${n}</span></button>`).join('')}</div>`
    const tri = `<div class="tri" role="group" aria-label="Filtrer par statut">${FILTRES.map(([k, l, n]) => `<button data-filtre="${k}" aria-pressed="${S.filtre === k}"><b class="num">${n}</b>${l}</button>`).join('')}</div>`
    const t = entete('Inscriptions', '70 licenciés, saison 2026-2027', act)
    if (comme('A')) return page(t, `${onglets}<div class="filtres">${cherche}${choix('Catégorie')}${choix('Statut')}${choix('Rôle')}<button class="b nu">${i('tune')}Plus de filtres</button><span class="pousse bureau"></span>${outils}</div><section class="carte pleine">${table()}</section>`)
    if (V() === 'B') return page(t, `${onglets}${puces}<section class="carte pleine"><div class="filtres" style="padding:16px 24px 4px;margin:0">${cherche}${choix('Catégorie')}${choix('Rôle')}<span class="pousse bureau"></span>${outils}</div>${table()}</section>`)
    return page(t, `${tri}<div class="filtres">${cherche}${choix('Catégorie')}${choix('Rôle')}<span class="pousse bureau"></span>${outils}</div><section class="carte pleine">${table()}</section>`, true)
  }

  /* ---------- Fiche licencié ---------- */
  const ongletsFiche = () => `<nav class="onglets" aria-label="Fiche de Maya Fontaine">${[['badge', 'Informations'], ['family_restroom', 'Représentants'], ['groups', 'Groupes et rôles'], ['folder_open', 'Documents'], ['euro', 'Cotisation'], ['health_and_safety', 'Santé'], ['sticky_note_2', 'Notes']].map(([ic, o], k) => `<a href="#" ${k ? '' : 'aria-current="page"'}>${V() === 'C' ? '' : i(ic, k ? '' : 'plein')}${o}</a>`).join('')}</nav>`
  const defs = (t, l, lien) => `<section class="carte">${titre(t, lien)}<dl class="defs">${l.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>`
  const identite = () => defs('Identité', [['Naissance', '8 mars 2014, Nice'], ['Genre', 'Féminin'], ['Nationalité', 'Française'], ['N° de personne', 'Non renseigné']], 'Modifier')
  const contact = () => defs('Contact et adresse', [['E-mail', 'maya.fontaine@example.test'], ['Téléphone', 'Non renseigné'], ['Adresse', '19 rue de la Fiction, 06000 Nice']], 'Modifier')
  const licence = () => defs('Licence', [['Catégorie', eti('U13 F')], ['Demande', 'Nouvelle demande'], ['Footclub', statut('Saisie manuelle')], ['Taille, pointure', '150 cm, 36']])
  const reps = () => `<section class="carte">${titre('Représentants', 'Ajouter')}<ul class="lignes">${[['Lou Fontaine', 'Mère', 'Compte créé'], ['Marc Fontaine', 'Père', 'En attente']].map(([n, r, s]) => `<li>${portrait(n)}<div class="t"><strong>${n}</strong><span>${r}</span></div>${statut(s)}</li>`).join('')}</ul></section>`
  const frise = () => `<ol class="frise">${[['80 €', '12 novembre 2026', 'Payée'], ['80 €', '12 janvier 2027', 'Programmée'], ['80 €', '12 février 2027', 'Programmée']].map(([m, d, s]) => `<li class="${s === 'Payée' ? 'fait' : ''}"><span class="point">${s === 'Payée' ? i('check', 's') : ''}</span><strong class="num" style="font-size:18px;font-weight:400">${m}</strong><p class="muted">${d}</p>${statut(s)}</li>`).join('')}</ol>`
  const cotisation = () => `<section class="carte">${titre('Cotisation', 'Gérer le paiement')}<div class="principal-info">${anneau(33, '1/3')}<div><p class="grand">80 € <span class="muted" style="font:400 16px var(--body)">payés sur 240 €</span></p><p>Prochaine échéance de 80 € le 12 janvier, par carte.</p></div></div>${frise()}</section>`
  const kpiFiche = () => { const k = V() === 'D' ? [['euro', '240 €', 'Cotisation', 'en 3 échéances', ''], ['savings', '80 €', 'Encaissé', '1 échéance sur 3', 'ok'], ['event_upcoming', '160 €', 'Programmé', 'le 12 janvier', 'cyan'], ['phone_iphone', 'Créé', 'Compte app', 'et celui de sa mère', 'violet']] : [['euro', '240 €', 'Cotisation', 'en 3 échéances', ''], ['savings', '80 €', 'Encaissé', '1 échéance sur 3', 'ok'], ['event_upcoming', '160 €', 'Programmé', 'prochaine le 12 janvier', '']]; return `<div class="kpis ${V() === 'D' ? '' : 'trois'}">${k.map(kpi).join('')}</div>` }
  const fiche = () => {
    const act = `<button class="b">${i('euro')}Gérer le paiement</button><button class="b">Actions${i('expand_more')}</button>`
    const sous = `${eti('U13 F')} ${statut('Partiellement payé')} <span>Joueuse, 12 ans</span>`
    if (comme('A')) return page(`<a class="retour" ${va('liste')}>${i('arrow_back', 's')}Inscriptions</a>`, `<div class="fiche"><section class="carte identite">${portrait('Maya Fontaine', 'g')}<h1>Maya Fontaine</h1><p style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-bottom:16px">${eti('U13 F')}${statut('Partiellement payé')}</p><dl class="defs"><div><dt>Âge</dt><dd>12 ans</dd></div><div><dt>Rôle</dt><dd>Joueuse</dd></div><div><dt>Compte app</dt><dd>${statut('Compte créé')}</dd></div><div><dt>Groupe</dt><dd>U13 F</dd></div></dl><button class="b p">${i('euro')}Gérer le paiement</button><button class="b">Changer le statut</button><button class="b nu">Archiver l’inscription</button></section><div>${kpiFiche()}${ongletsFiche()}<div class="g g2">${identite()}${licence()}${contact()}${reps()}</div>${cotisation()}</div></div>`)
    if (V() === 'B') return page(`<a class="retour" ${va('liste')}>${i('arrow_back', 's')}Inscriptions</a>`, `<header class="bandeau chrome">${portrait('Maya Fontaine', 'g clair')}<div><h1>Maya Fontaine</h1><p class="faits"><span>Joueuse, 12 ans</span><span>Groupe U13 F</span><span>Compte app créé</span></p><p style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap">${eti('U13 F')}${statut('Partiellement payé')}</p></div><div class="pousse">${act}</div></header>${ongletsFiche()}<div class="g g21"><div class="pile">${cotisation()}<div class="g g2" style="margin:0">${identite()}${licence()}</div></div><div class="pile">${reps()}${contact()}</div></div>`)
    return page(`<a class="retour" ${va('liste')}>${i('arrow_back', 's')}Inscriptions</a><div class="entete" style="align-items:center">${portrait('Maya Fontaine', 'g clair')}<div><h1>Maya Fontaine</h1><p class="sous">${sous}</p></div><div class="actions">${act}</div></div>`, `${kpiFiche()}${ongletsFiche()}<div class="g g21"><div class="pile">${cotisation()}${reps()}</div><div class="pile">${identite()}${licence()}${contact()}</div></div>`, true)
  }

  /* ---------- Formulaire ---------- */
  let nid = 0
  const champ = (l, v = '', c = '', opt = false) => { const id = `c${++nid}`; return `<div class="champ ${c}"><label for="${id}">${l}${opt ? ' <em>(facultatif)</em>' : ''}</label><input id="${id}" value="${v}"></div>` }
  const select = (l, o, c = '') => { const id = `c${++nid}`; return `<div class="champ ${c}"><label for="${id}">${l}</label><select id="${id}">${o.map((x) => `<option>${x}</option>`).join('')}</select></div>` }
  const SECTIONS = [
    ['Identité', () => `${champ('Nom', 'Vidal', 'm')}${champ('Prénom', 'Noah', 'm')}${champ('Date de naissance', '14/06/2014')}${champ('Ville de naissance', 'Nice')}${select('Genre', ['Masculin', 'Féminin'])}`],
    ['Licence', () => `<fieldset class="champ e"><legend style="margin-bottom:6px">Catégories</legend><div class="cases">${['U6', 'U13', 'U13 F', 'Seniors', 'Dirigeant'].map((x) => `<label class="case"><input type="checkbox" class="coche" ${x === 'U13' ? 'checked' : ''}>${x}</label>`).join('')}</div></fieldset>${select('Rôle', ['Joueur', 'Éducateur', 'Dirigeant'], 'm')}${select('Nature de la demande', ['Nouvelle demande', 'Renouvellement', 'Changement de club'], 'm')}`],
    ['Contact', () => `${champ('E-mail', '', 'm', true)}${champ('Téléphone mobile', '', 'm', true)}`],
    ['Adresse', () => `${champ('Adresse', '8 impasse des Oliviers', 'e')}<div class="champ ko"><label for="cp">Code postal</label><input id="cp" value="0600" aria-invalid="true" aria-describedby="cpf"><p class="faute" id="cpf">${i('error', 's')}Le code postal a 5 chiffres : il en manque un.</p></div>${champ('Ville', 'Nice')}${select('Pays', ['France', 'Italie', 'Monaco'])}`],
  ]
  const formulaire = () => {
    nid = 0
    if (comme('A')) { // la Fenêtre d'aujourd'hui, nettoyée, sur la liste
      const fond = `<div inert aria-hidden="true">${(() => { const s = S.e; S.e = 'liste'; const h = liste(); S.e = s; return h })()}</div>`
      return `${fond}<div class="voile"></div><div class="fenetre-hote"><div class="fenetre" role="dialog" aria-modal="true" aria-labelledby="ft"><header><h1 id="ft">Ajouter un licencié</h1><button class="b n nu ic pousse" aria-label="Fermer" data-va="liste">${i('close')}</button></header>${SECTIONS.map(([t, f], k) => `<section><div class="titre"><span class="numero">${k + 1}</span><h2>${t}</h2></div><div class="champs">${f()}</div></section>`).join('')}<footer><button class="b n" data-va="liste">Annuler</button><button class="b p" data-va="fiche">Créer la fiche</button></footer></div></div>`
    }
    const cartes = SECTIONS.map(([t, f], k) => `<section class="carte" id="s${k}"><div class="titre">${V() === 'B' ? `<span class="pastille">${i(['badge', 'id_card', 'call', 'home'][k])}</span>` : `<span class="numero">${k + 1}</span>`}<h2>${t}</h2></div><div class="champs">${f()}</div></section>`).join('')
    const bas = `<div class="barre-bas"><span class="muted pousse" style="margin-right:auto;margin-left:0">1 champ à corriger</span><button class="b n" data-va="liste">Annuler</button><button class="b p" data-va="fiche">Créer la fiche</button></div>`
    const t = entete('Ajouter un licencié', 'Saison 2026-2027. Tous les champs sont obligatoires, sauf mention contraire.', '', true)
    if (V() === 'B') return page(t, `<div class="g g21"><div class="pile">${cartes}${bas}</div><aside class="carte colle"><div style="text-align:center">${portrait('Noah Vidal', 'g')}</div><style>.colle .portrait.g{margin:0 auto 12px}</style><h2 style="font:400 22px/28px var(--display);text-transform:uppercase;text-align:center">Noah Vidal</h2><p style="text-align:center;margin:8px 0 16px">${eti('U13')}</p><dl class="defs"><div><dt>Âge</dt><dd>12 ans</dd></div><div><dt>Rôle</dt><dd>Joueur</dd></div><div><dt>Cotisation U13</dt><dd class="num" style="font-size:18px;font-weight:400">200 €</dd></div></dl></aside></div>`)
    return page(t, `<div class="g" style="grid-template-columns:${innerWidth > 1100 ? '240px minmax(0,1fr)' : 'minmax(0,1fr)'};align-items:start"><nav class="carte colle pas bureau-seul" style="padding:12px" aria-label="Sections du formulaire">${SECTIONS.map(([t], k) => `<a href="#" ${k === 3 ? 'aria-current="step"' : ''}><span class="numero ${k === 2 ? 'vide' : ''}">${k < 2 ? i('check', 's') : k + 1}</span>${t}</a>`).join('')}</nav><div class="pile">${cartes}${bas}</div></div>`, true)
  }

  /* ---------- Icônes ---------- */
  const icones = () => page(entete('Icône d’Inscriptions', 'Le dessin actuel, puis les candidates de Material Symbols Rounded'), `<section class="carte" style="margin-bottom:24px">${titre('Aujourd’hui')}<img src="reference/icone-inscriptions.png" alt="Entrée Inscriptions actuelle : un curseur de saisie entre deux cadres" style="border-radius:4px;display:block"></section><section class="carte">${titre('Candidates')}<ul class="planche-i">${['insert_text', 'variable_insert', 'text_select_start', 'match_word', 'ink_selection', 'input_circle', 'app_registration', 'edit_document', 'assignment_ind', 'assignment_add', 'how_to_reg', 'person_add', 'contact_page', 'lab_profile', 'id_card', 'badge', 'fact_check'].map((n) => `<li>${i(n)}<code>${n}</code><span class="tab">${i(n)}Inscriptions</span></li>`).join('')}</ul></section>`)

  /* ---------- Montage ---------- */
  const R = { accueil, liste, fiche, formulaire, icones }
  const app = document.getElementById('app')
  let ouvert = false
  function rendre(haut = true) {
    const b = document.body, v = THEMES[S.t].vars
    for (const k in v) b.style.setProperty(`--${k}`, v[k])
    b.dataset.v = V()
    b.dataset.finale = F() ? '1' : '0'
    POINTS.forEach(([k], n) => { b.dataset[k] = val(n) })
    b.style.setProperty('--b1', val(0) === 'touche' ? 'var(--accent)' : 'color-mix(in srgb, var(--on-chrome) 45%, var(--chrome))')
    b.dataset.clair = ['vert', 'grenat'].includes(S.t) ? '1' : '0'
    if (S.nu) b.dataset.nu = ''
    b.classList.remove('tiroir')
    app.innerHTML = R[S.e]().replace(/(\d) (?=[€%])/g, '$1\u00a0') + `<div class="points" ${ouvert ? '' : 'hidden'}>${POINTS.map(([, l, o], n) => `<div><span>${n + 1}. ${l}</span>${Object.entries(o).map(([k, t]) => `<button data-p="${n}" data-k="${k}" aria-pressed="${val(n) === k}">${t}</button>`).join('')}</div>`).join('')}<div><span>Les choix restent quand on change d’écran ou de Thème.</span><button data-reset>Revenir à la variante</button></div></div>
    <div class="proto" role="toolbar" aria-label="Prototype"><button data-d="-1" aria-label="Variante précédente">←</button><span class="nom">${S.v}<span class="long"> · ${VARIANTES[S.v]}${Object.keys(S.p).length ? ' *' : ''}</span></span><button data-d="1" aria-label="Variante suivante">→</button><select data-s="e" aria-label="Écran">${Object.entries(ECRANS).map(([k, l]) => `<option value="${k}" ${k === S.e ? 'selected' : ''}>${l}</option>`).join('')}</select><select data-s="t" aria-label="Thème">${Object.entries(THEMES).map(([k, l]) => `<option value="${k}" ${k === S.t ? 'selected' : ''}>${l.name}</option>`).join('')}</select><button data-points aria-expanded="${ouvert}">7 points</button></div>`
    const u = new URLSearchParams({ v: S.v, e: S.e, t: S.t }); for (const n in S.p) u.set('p' + (+n + 1), S.p[n]); if (S.nu) u.set('nu', '')
    try { history.replaceState(null, '', '?' + u) } catch {}
    document.title = `${S.v} · ${ECRANS[S.e]} · prototype`
    if (haut) scrollTo(0, 0)
  }
  const tourner = (d) => { const l = Object.keys(VARIANTES); S.v = l[(l.indexOf(S.v) + d + l.length) % l.length]; S.p = {}; rendre(false) }
  document.addEventListener('click', (ev) => {
    const x = ev.target.closest('a[href="#"],button'); if (!x) { if (document.body.classList.contains('tiroir') && !ev.target.closest('.laterale')) document.body.classList.remove('tiroir'); return }
    if (x.matches('a')) ev.preventDefault()
    const d = x.dataset
    if (d.d) tourner(+d.d)
    else if (d.va) { S.e = d.va; S.filtre = ''; rendre() }
    else if ('filtre' in d) { S.filtre = d.filtre; rendre(false) }
    else if (d.p) { S.p[d.p] = d.k; rendre(false) }
    else if ('reset' in d) { S.p = {}; rendre(false) }
    else if ('points' in d) { ouvert = !ouvert; rendre(false) }
    else if ('burger' in d) document.body.classList.toggle('tiroir')
  })
  document.addEventListener('change', (ev) => { const k = ev.target.dataset.s; if (k) { S[k] = ev.target.value; rendre(k === 'e') } })
  document.addEventListener('keydown', (ev) => { if (ev.target.matches('input,textarea,select,[contenteditable]')) return; if (ev.key === 'ArrowLeft') tourner(-1); if (ev.key === 'ArrowRight') tourner(1); if (ev.key === 'Escape') document.body.classList.remove('tiroir') })
  rendre()
})()
