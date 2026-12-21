"""Écrit planche.html depuis les captures, leurs mesures (audit.json) et les annotations ci-dessous.

Jetable (Question #58). Lancer depuis ce dossier : python3 outils/planche.py
"""
import html
import json
import pathlib

ICI = pathlib.Path(__file__).resolve().parent.parent
THEMES = [
    ("demo-foot", "Démo foot", "chrome #1b32b5, accent #dd3333 : le Thème de la démo en ligne"),
    ("jaune-bleu-nuit", "Jaune et bleu nuit", "chrome #162657, accent #eec21b"),
    ("vert-blanc", "Vert et blanc", "chrome #0e7c3a, accent #f4f4f4 (presque blanc)"),
]
REGLES_SOCLE = "https://github.com/WebisportOrg/webisport-design/blob/main/docs/design-system/socle/regles.md"

# Procédés transversaux : (id, nom, ce qu'on voit, règles enfreintes, indice Git)
PROCEDES = [
    ("chrome-partout", "Couleur du Club en aplat et en texte",
     "Barre latérale en aplat de chrome, Bouton principal au chrome, liens et titres de ligne au chrome, Onglet actif et Étiquettes teintés de chrome. Seul le chrome sert : l'accent n'apparaît dans aucune section Vuexy (aucune variable d'accent dans `assets/dist/css/dashboard/`).",
     ["conforme pour la Barre latérale et le Bouton principal (ADR 0005, Fiche Bouton)", "`manual-role-override` pour les nuances calculées hors du Thème résolu (primary-dark, primary-light, teintes)"],
     "juin 2026 (92d200bb) : la couleur du Club entre d'un coup dans le CSS"),
    ("teintes", "Teintes à 16 % (lavis de couleur)",
     "Fonds translucides sous les Statuts, Étiquettes, Onglets actifs, pastilles d'icônes, Puces de filtre : du chrome à 16 %, et les couleurs d'état Vuexy (vert, orange, cyan, rouge) au même procédé.",
     ["`hardcoded-color` (rgba hors rôles)", "`manual-role-override`"],
     "absent jusqu'en juin ; 43 emplois le 7 juin, 59 aujourd'hui"),
    ("ombres", "Relief doux : ombres floues",
     "Chaque Carte, la Carte « Filtrer la liste », les Boutons pleins et le Bouton flottant « Assistant » portent une ombre floue ; celle de l'Assistant est colorée au chrome.",
     ["`gradient-or-glow`", "`hard-shadow-misused` (aucune surface n'a d'ombre hors Boîte de chiffres)"],
     "1 ombre floue dans le CSS Vuexy de mars, 19 en juin, 40 aujourd'hui"),
    ("cartes-stat", "Cartes de statistiques égales",
     "Rangées de Cartes égales : icône sur pastille, grand chiffre, libellé en capitales espacées, filet bas de 3 px de couleur (Accueil : 6, Musée : 5, Partenaires : 4).",
     ["`card-kit`", "`one-main-information` (six chiffres au même poids)", "ADR 0005 : « une seule bande de Boîtes de chiffres »"],
     "présentes dès l'origine (janvier, `webisport-stat-card`), restylées Vuexy en mars, filet bas dès février"),
    ("pastilles", "Icônes sur pastille teintée",
     "Icône Tabler au centre d'un disque teinté : Cartes de statistiques, états « en cours de développement », étapes, listes du Musée.",
     ["`icon-on-tinted-disc`", "`foreign-icon-family`"],
     "dès l'origine (`webisport-stat-icon`, janvier), teinte du Club en juin"),
    ("aeration", "Aération",
     "Écarts de 24 px entre Cartes, retraits de 24 px dans les Cartes, lignes de Table hautes (une ligne de Cotisations fait quatre lignes de texte), titres de Carte suivis d'un grand vide.",
     ["ADR 0005 : contenu « dense, en listes et tableaux à filets »", "`hardcoded-spacing` quand la valeur sort des crans"],
     "progressif ; rien de daté net"),
    ("rayons", "Rayons variés et pilules",
     "6 px sur les Cartes et Boutons, 9 px sur les champs, 2 px sur les Statuts, pilules sur le Bouton Assistant, les Compteurs, les Puces et les Portraits ; quelques 12 px et plus.",
     ["`hardcoded-radius`", "ADR 0005 : 4 (contrôles), 8 (Cartes), plein (pilules)"],
     "pilules : 8 en mars, 66 aujourd'hui ; rayons ≥ 12 px : 0 en mars, 9 aujourd'hui"),
    ("typo", "Typographie Vuexy",
     "Public Sans partout (la police de Vuexy), titres en casse normale, libellés de groupe et d'en-tête de Table en capitales espacées, montants en Public Sans gras, petits textes de 11 et 12 px. Seule « Couleurs et Écusson » emploie Fjalla One et DM Sans.",
     ["`foreign-font`", "`spaced-capitals`", "`aligned-figures`", "ADR 0005 : corps ≥ 13 px dans le tableau de bord"],
     "Public Sans dès l'origine ; textes < 13 px : 25 en mars, 115 aujourd'hui"),
    ("icones", "Deux familles d'icônes",
     "Tabler dans la navigation et les Boutons (31 icônes dans la seule Coquille), Dashicons de WordPress dans les Tables et les actions.",
     ["`foreign-icon-family`"],
     "dès l'origine"),
    ("etats-vuexy", "Couleurs d'état Vuexy en décor",
     "Vert, orange, cyan, violet et rouge de Vuexy employés pour distinguer (barres du Parcours d'inscription, filets des Cartes de statistiques, Étiquettes de type, rubriques du Wikifoot, Bouton vert « Marquer récupéré »).",
     ["`hardcoded-color`", "Fiche Bouton (« une couleur d'état ne fait pas une action »)", "`meaning-by-color-alone` sur les compteurs de Convocations"],
     "couleurs en dur : 172 en mars, 702 aujourd'hui"),
    ("graphiques", "Graphiques",
     "Anneaux de progression (Répartition des modes de paiement), barres de progression multicolores (Accueil, Projets), graphique en aires à remplissage dégradé (Partenaires).",
     ["`gradient-or-glow` pour le remplissage dégradé", "`hardcoded-color`"],
     "Accueil refait le 4 juin (d75bc3fe) ; graphiques des Partenaires plus tard"),
    ("flottants", "Boutons flottants",
     "Bouton « Assistant » en pilule à ombre colorée, en bas à droite de chaque écran ; à 390 px, le bouton de discussion de Better Messages et son Compteur rouge s'y ajoutent et couvrent le contenu.",
     ["`gradient-or-glow` (ombre colorée)", "Better Messages : extension tierce, hors design system"],
     "Assistant : 25 septembre (7ce0e704)"),
    ("mobile", "Tenue à 390 px",
     "Les Boutons de l'en-tête de page débordent et sont coupés, les Tables débordent à droite, les libellés passent sur trois lignes (« Filtrer / la / liste »), les Cartes de statistiques passent à deux colonnes.",
     ["`text-scaling-blocked` (à vérifier)", "Fiche En-tête de page, Fiche Table"],
     "—"),
]

# Annotations par écran : (slug, titre, [procédés transversaux employés], [observations propres])
ECRANS = [
    ("home", "Tableau de bord (Accueil)",
     ["cartes-stat", "pastilles", "ombres", "teintes", "aeration", "graphiques", "etats-vuexy", "typo"],
     ["Bloc « Points à vérifier » de l'Assistant en tête, à filet gauche orange et étoile ✦.",
      "Six Cartes de statistiques égales : icône sur pastille de six couleurs différentes, grand chiffre, libellé en capitales espacées, filet bas coloré. Aucune n'est l'Information principale.",
      "Carte « Total encaissé » : montant en 32 px gras, icône € sur pastille verte, barre de recouvrement verte.",
      "« Accès rapides » : six Boutons pleins empilés, un au chrome et cinq gris Vuexy.",
      "« Parcours d'inscription » : cinq barres de progression, chacune d'une couleur (chrome, violet, vert, orange).",
      "« Les derniers paiements » : date sur trois lignes, Statut « Payé » vert teinté."]),
    ("authorization", "Rôles et permissions", ["teintes", "typo"],
     ["Table des rôles, Étiquettes de portée « Club » et « Groupe » teintées cyan et orange.",
      "Identifiants techniques en monospace gris sous chaque rôle."]),
    ("buvette", "Buvette", ["pastilles", "ombres"],
     ["Section vide : « Fonctionnalité en cours de développement », icône sur pastille teintée de chrome au centre d'une grande Carte. Elle figure dans la navigation sans fonction (même écran pour Fans et Messagerie)."]),
    ("categories", "Catégories", ["teintes", "rayons", "aeration"],
     ["Table éditée en ligne : chaque cellule est un champ à fond bleuté (205 rayons de 9 px sur l'écran).",
      "Statut « Active » vert teinté sur chaque ligne."]),
    ("club-emails", "E-mails", ["ombres", "etats-vuexy"],
     ["Une Carte à ombre par e-mail, Étiquette « Indispensable », Boutons gris pleins, Interrupteur vert, un Bouton au chrome « Modifier le texte »."]),
    ("club-theme", "Couleurs et Écusson", [],
     ["Seule section déjà migrée vers le Socle Outils (Pilote) : Fjalla One en capitales, DM Sans, Bouton principal au chrome, Avis d'avertissement, rayons 4 et 8.",
      "C'est le repère du rendu « trop plat » : à comparer avec la Coquille Vuexy qui l'entoure.",
      "Les deux pastilles de couleur des champs s'affichent vides sur la capture."]),
    ("competitions", "Compétitions FFF", ["ombres"],
     ["Pile locale sans clé de l'API des matchs : la section montre son état d'erreur, en anglais (« The match data source is not configured on this site. »).",
      "La démo en ligne a la clé : cet écran y est différent."]),
    ("convocations", "Convocations", ["teintes", "etats-vuexy", "chrome-partout"],
     ["Table des Matchs : confirmés, absents et en attente en carrés teintés vert, rouge et orange, sans libellé dans la cellule.",
      "Noms d'équipes en capitales grasses (masqués : ce sont des équipes réelles, données FFF publiques)."]),
    ("equipment", "Équipements", ["teintes", "etats-vuexy", "rayons"],
     ["Bouton plein vert « Marquer récupéré » et Bouton gris « Marquer non récupéré » sur chaque ligne.",
      "Statuts « Partiellement payé » orange et « Payé » vert ; champs à fond bleuté."]),
    ("events", "Événements", ["chrome-partout", "teintes", "etats-vuexy", "icones"],
     ["Titres d'événement en lien gras au chrome.",
      "Étiquettes de type teintées (orange, cyan), icône de récurrence cyan, « 0 / 0 » participants en vert.",
      "Émojis dans les titres : contenu saisi par le Club, pas l'interface."]),
    ("fans", "Fans", ["pastilles", "ombres"], ["Même état « en cours de développement » que Buvette."]),
    ("footclub-members", "Inscriptions", ["teintes", "etats-vuexy", "mobile"],
     ["Neuf filtres sur trois rangées, barre d'actions groupées, Statuts teintés de plusieurs couleurs.",
      "Table très large, qui déborde déjà à 1 440 px."]),
    ("groups", "Groupes", ["chrome-partout", "teintes", "rayons", "pastilles"],
     ["Vignettes de couverture et Écussons dans la Table.",
      "Étiquette de type « Groupe Équipe » teintée de chrome, Compteurs gris en pilule (29 pilules sur l'écran).",
      "Onglet actif sur fond teinté de chrome."]),
    ("members", "Licenciés (Membres)", ["chrome-partout", "rayons", "teintes"],
     ["Portraits photo ronds, noms en lien au chrome.",
      "Colonne Groupes très chargée (noms de groupes avec émojis), Statuts gris « Inconnu »."]),
    ("memberships", "Cotisations", ["aeration", "teintes", "typo"],
     ["Table aérée : une ligne porte quatre lignes de texte (« Paiement / complet / 1/1 échéances / payées »).",
      "Montants en Public Sans gras au point décimal (« 220.00 € »), Statut « Payé » vert teinté."]),
    ("messaging", "Messagerie", ["pastilles", "ombres"], ["Même état « en cours de développement » que Buvette."]),
    ("museum", "Musée du club", ["cartes-stat", "pastilles", "etats-vuexy", "typo"],
     ["Rangée de cinq Cartes de statistiques à icône sur pastille orange, chrome, rouge, cyan et vert, libellés en capitales espacées.",
      "« Comment fonctionne le musée » : liste à icônes sur pastille de chrome."]),
    ("partners", "Club des partenaires", ["cartes-stat", "pastilles", "graphiques", "etats-vuexy"],
     ["Quatre Cartes de statistiques, avec une variation en rouge (« -100 % vs période précédente »).",
      "Graphique en aires à remplissage dégradé violet et vert ; « Top 5 des partenaires » vide."]),
    ("projects", "Projets solidaires", ["graphiques", "etats-vuexy"],
     ["Barres de progression de couleurs différentes dans la Table, vignettes photo, Statut « Actif » vert."]),
    ("publications", "Publications", ["chrome-partout", "teintes"],
     ["Étiquettes de groupe teintées de chrome, empilées en colonne ; Portraits ; miniature de média."]),
    ("reports", "Signalements", [],
     ["Puces de filtre (active au chrome plein, les autres grises) et état vide en une ligne : l'écran le plus sobre."]),
    ("season-rollover", "Changement de saison", ["teintes", "pastilles"],
     ["Avis d'information cyan teinté, numéro d'étape sur pastille de chrome, cases à cocher posées dans des Cartes."]),
    ("seasons", "Saisons", ["etats-vuexy"],
     ["Table courte, Statut « Courante » vert, petits Boutons gris et au chrome dans la colonne Actions."]),
    ("shop", "Boutique", ["teintes", "rayons"],
     ["Vignettes produit, Statuts « Publié » et « En stock » verts, Étiquettes grises en pilule."]),
    ("stages", "Stages", ["chrome-partout"], ["Table simple, titres en lien au chrome."]),
    ("trainings", "Entraînements", ["teintes", "etats-vuexy"],
     ["Barre de sélection avec Bouton rouge teinté « Supprimer la sélection », Statut « Actif » vert."]),
    ("vendors", "Vendors (« Partenaires » dans la navigation)", [], ["Table simple, une seule ligne de données de test ; titre de page en anglais (« Vendors »)."]),
    ("wikifoot", "Wikifoot", ["etats-vuexy", "rayons"],
     ["Vignettes, Étiquettes de rubrique en aplats de couleurs vives différentes (bleu, noir, vert), Statut « Public »."]),
]

COQUILLE = [
    "Barre latérale en aplat de chrome, Portrait de la personne, libellés de groupe en capitales espacées (GÉRER, COMMUNIQUER…), 31 icônes Tabler.",
    "Bouton flottant « Assistant » en pilule, à ombre floue colorée au chrome.",
    "Carte « Filtrer la liste » à ombre floue, champs à fond bleuté (le même sous les trois Thèmes), Boutons secondaires en aplat gris Vuexy.",
    "Titres de page en Public Sans, en casse normale, et non en Fjalla One.",
    "La Barre latérale est fixe : sur les captures pleine page, elle ne couvre que le premier écran.",
]

THEME_CONSTATS = [
    ("Démo foot", "Le bleu fait la Barre latérale, le Bouton principal, les liens et les teintes. Le rouge du Club n'apparaît nulle part."),
    ("Jaune et bleu nuit", "Tout passe au bleu nuit. Le jaune, la Couleur principale du Club, n'apparaît sur aucun écran : le tableau de bord d'un Club jaune n'a pas l'air jaune."),
    ("Vert et blanc", "Le vert du Club se confond avec le vert de succès : Statut « Payé », barre de recouvrement, filet de la Carte « Encaissé », Bouton « Marquer récupéré ». Le blanc n'apparaît pas."),
]


def e(s):
    return html.escape(s, quote=True)


def md_code(s):
    """`code` → <code>."""
    out, parts = [], s.split("`")
    for i, p in enumerate(parts):
        out.append(f"<code>{e(p)}</code>" if i % 2 else e(p))
    return "".join(out)


def mesures(slug):
    a = json.loads((ICI / "captures/demo-foot/audit.json").read_text())[f"{slug}-1440"].get("audit") or {}
    if not a:
        return ""
    rad = ", ".join(f"{k} ×{v}" for k, v in sorted(a["radii"].items(), key=lambda t: -t[1])[:4])
    ic = ", ".join(f"{k} ×{v}" for k, v in a["iconFamilies"].items())
    fam = ", ".join(f"{k} ×{v}" for k, v in sorted(a["families"].items(), key=lambda t: -t[1]))
    rows = [
        ("Ombres floues", a["shadowsBlur"]), ("Dégradés", a["gradients"]), ("Fonds teintés", a["tints"]),
        ("Icônes sur pastille", a["iconDiscs"]), ("Pilules et ronds", a["pills"]), ("Éléments au chrome", a["primaryUse"]),
        ("Textes < 13 px", f'{a["smallText"]} sur {a["textNodes"]}'), ("Capitales espacées", a["uppercaseSpaced"]),
        ("Rayons", rad), ("Icônes", ic), ("Polices", fam),
    ]
    return "<table class='m'>" + "".join(f"<tr><th>{e(k)}</th><td>{e(str(v))}</td></tr>" for k, v in rows) + "</table>"


def build():
    noms = {p[0]: p[1] for p in PROCEDES}
    h = [f"""<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Tableau de bord actuel</title><meta name="claude:search" content="Planche de captures du tableau de bord d'un club sportif, écran par écran, sous trois thèmes de couleurs et à deux largeurs. Chaque écran est annoté des procédés visuels employés (couleur, ombres, cartes, rayons, typographie, icônes) et des règles du design system qu'ils enfreignent."><style>
:root{{--bg:#f6f7f9;--fg:#15191e;--mut:#5b6470;--line:#d9dde3;--card:#fff;--acc:#004aad}}
@media (prefers-color-scheme:dark){{:root:not([data-theme=light]){{--bg:#111418;--fg:#e8eaed;--mut:#9aa3ad;--line:#2b3138;--card:#1a1e23;--acc:#7fb0ff}}}}
body{{margin:0;background:var(--bg);color:var(--fg);font:15px/1.5 system-ui,sans-serif}}
main{{max-width:1400px;margin:auto;padding:24px 16px}}
h1{{font-size:28px;margin:0 0 4px}} h2{{font-size:22px;margin:40px 0 8px;border-top:2px solid var(--fg);padding-top:16px}} h3{{font-size:16px;margin:16px 0 4px}}
p.mut,.mut{{color:var(--mut)}} code{{font-size:13px}} a{{color:var(--acc)}}
table{{border-collapse:collapse;width:100%}} td,th{{border-bottom:1px solid var(--line);padding:6px 8px;text-align:left;vertical-align:top}}
.proc th{{white-space:nowrap}} .shots{{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}} .mob{{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;max-width:640px}}
figure{{margin:0;background:var(--card);border:1px solid var(--line);padding:6px}} figure img{{width:100%;display:block;max-height:520px;object-fit:cover;object-position:top}}
.mob img{{max-height:620px}} figcaption{{font-size:12px;color:var(--mut);margin-top:4px}}
.cols{{display:grid;grid-template-columns:2fr 1fr;gap:24px}} .m th{{font-weight:500;color:var(--mut);width:45%}} .m{{font-size:13px}}
.tag{{display:inline-block;border:1px solid var(--line);padding:0 6px;margin:2px 4px 2px 0;font-size:12px}}
nav.toc{{display:flex;flex-wrap:wrap;gap:4px 12px}} nav.toc a{{font-size:13px;white-space:nowrap}}
@media (max-width:800px){{.shots,.cols{{grid-template-columns:1fr}} .mob{{grid-template-columns:1fr 1fr}}}}
</style></head><body><main>
<h1>Le tableau de bord actuel, écran par écran</h1>
<p class="mut">Planche de la Question <a href="https://github.com/WebisportOrg/webisport-design/issues/58">Capturer le tableau de bord actuel sur une planche</a> (Carte <a href="https://github.com/WebisportOrg/webisport-design/issues/57">remanier la direction visuelle</a>). Plugin 1.2.50 (<code>ed8bcadc</code>, la version de la démo en ligne), sur la pile locale restaurée depuis la Démo foot (snapshot du 13/12/2026), connecté en Camille Dirigeant, compte fictif. Quatre comptes réels et les noms d'équipes réelles sont masqués (█████). Elle relève les procédés et la règle que chacun enfreint ; le tri « wow à garder / dérive à retirer / à rejuger » revient à la Question suivante.</p>
<nav class="toc">""" + "".join(f'<a href="#{s}">{e(t)}</a>' for s, t, *_ in ECRANS) + "</nav>"]

    h.append("<h2>Ce qui change d'un Thème à l'autre</h2><table>")
    for t, c in THEME_CONSTATS:
        h.append(f"<tr><th>{e(t)}</th><td>{e(c)}</td></tr>")
    h.append("</table>")

    h.append("<h2>Les procédés, de tout le tableau de bord</h2><table class='proc'><tr><th>Procédé</th><th>Ce qu'on voit</th><th>Règles enfreintes</th><th>Indice Git</th></tr>")
    for pid, nom, vu, regles, git in PROCEDES:
        h.append(f"<tr id='p-{pid}'><th>{e(nom)}</th><td>{md_code(vu)}</td><td>{'<br>'.join(md_code(r) for r in regles)}</td><td class='mut'>{md_code(git)}</td></tr>")
    h.append(f"</table><p class='mut'>Les identifiants de règle renvoient aux <a href='{REGLES_SOCLE}'>règles du Socle</a>. L'indice Git est un repère pour séparer la dérive, pas un verdict.</p>")

    h.append("<h2>La Coquille, sur chaque écran</h2><ul>" + "".join(f"<li>{e(c)}</li>" for c in COQUILLE) + "</ul>")

    for slug, titre, procs, obs in ECRANS:
        h.append(f"<h2 id='{slug}'>{e(titre)} <span class='mut' style='font-size:14px'>?section={slug}</span></h2><div class='shots'>")
        for tid, tnom, tdesc in THEMES:
            src = f"captures/{tid}/{slug}-1440.webp"
            h.append(f"<figure><a href='{src}'><img loading='lazy' src='{src}' alt='{e(titre)}, 1 440 px, Thème {e(tnom)}'></a><figcaption>1 440 px, {e(tnom)} ({e(tdesc)})</figcaption></figure>")
        h.append("</div><div class='cols'><div>")
        if procs:
            h.append("<p>" + "".join(f"<a class='tag' href='#p-{p}'>{e(noms[p])}</a>" for p in procs) + "</p>")
        h.append("<ul>" + "".join(f"<li>{md_code(o)}</li>" for o in obs) + "</ul>")
        h.append("<h3>À 390 px</h3><div class='mob'>")
        for tid, tnom, _ in THEMES:
            src = f"captures/{tid}/{slug}-390.webp"
            h.append(f"<figure><a href='{src}'><img loading='lazy' src='{src}' alt='{e(titre)}, 390 px, Thème {e(tnom)}'></a><figcaption>390 px, {e(tnom)}</figcaption></figure>")
        h.append("</div></div><div><h3>Mesures, Démo foot à 1 440 px</h3>" + mesures(slug) + "<p class='mut'>Relevées dans la page par <code>outils/capture.mjs</code> ; la Coquille compte dans chaque écran.</p></div></div>")

    h.append("</main></body></html>")
    (ICI / "planche.html").write_text("\n".join(h))


if __name__ == "__main__":
    build()
