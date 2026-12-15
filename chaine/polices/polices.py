"""Le script `polices` (récit 15, ADR 0006 et 0007) : `pnpm polices`.

Part des TTF versionnés dans `assets/polices/` (dépôt google/fonts, commit épinglé dans
`assets/polices/SOURCES.md`) et écrit :

- dans `packages/design/polices/`, pour le web : un woff2 par police (Fjalla One statique, DM Sans
  variable, tous axes gardés), les licences OFL et `manifeste.json` ;
- dans `packages/webisport_design/fonts/`, pour Flutter, qui embarque ses polices (plus de
  `google_fonts`, ADR 0006) : le TTF de Fjalla One et des instances statiques de DM Sans.

Aucune feature n'est retirée : Fjalla One garde `tnum`, qui aligne les chiffres (ADR 0005). Aucun
sous-ensemble. Le manifeste porte les empreintes SHA-256 des sources, de ce script et de chaque
sortie, les features GSUB de chaque sortie et la couverture de chaque police : le test de dérive
le vérifie sans relancer fontTools. On ne relance ce script que si une police source ou ce script
change. fontTools et brotli sont épinglés dans le script `polices` du `package.json`.

Copié de Katalyx (`chaine/polices/polices.py`, v0.2.1), puis adapté : une police statique, et des
instances TTF pour Flutter plutôt que pour l'impression.
"""

import hashlib
import json
import shutil
import sys
from pathlib import Path

import brotli
import fontTools
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

RACINE = Path(__file__).resolve().parents[2]
SOURCES = RACINE / "assets" / "polices"
WEB = RACINE / "packages" / "design" / "polices"
FLUTTER = RACINE / "packages" / "webisport_design" / "fonts"

# Les graisses des instances statiques de DM Sans pour Flutter, et la taille optique figée : à
# arbitrer avec l'échelle typographique (ticket #18). Les apps embarquent aujourd'hui 18 fichiers.
GRAISSES_DM_SANS = [400, 500, 600, 700]
OPSZ_DM_SANS = 14

NOMS_DES_GRAISSES = {400: "Regular", 500: "Medium", 600: "SemiBold", 700: "Bold"}

# (fichier source, slug, famille, licence)
POLICES = [
    ("fjalla-one.ttf", "fjalla-one", "Fjalla One", "OFL-fjalla-one.txt"),
    ("dm-sans.ttf", "dm-sans", "DM Sans", "OFL-dm-sans.txt"),
]


def empreinte(chemin: Path) -> str:
    return hashlib.sha256(chemin.read_bytes()).hexdigest()


def relatif(chemin: Path) -> str:
    return chemin.relative_to(RACINE).as_posix()


def plages(points: list[int]) -> list[str]:
    """Les points de code en plages hexadécimales : `0020-007e`, ou `00a0` seul."""
    resultat: list[str] = []
    debut = precedent = None
    for p in sorted(points):
        if precedent is not None and p == precedent + 1:
            precedent = p
            continue
        if debut is not None:
            resultat.append(f"{debut:04x}" if debut == precedent else f"{debut:04x}-{precedent:04x}")
        debut = precedent = p
    if debut is not None:
        resultat.append(f"{debut:04x}" if debut == precedent else f"{debut:04x}-{precedent:04x}")
    return resultat


def ouvrir(chemin: Path) -> TTFont:
    # Sans horodatage recalculé : la même source donne les mêmes octets.
    return TTFont(chemin, recalcTimestamp=False)


def features(chemin: Path) -> list[str]:
    police = ouvrir(chemin)
    if "GSUB" not in police or police["GSUB"].table.FeatureList is None:
        return []
    return sorted({f.FeatureTag for f in police["GSUB"].table.FeatureList.FeatureRecord})


def nommer(police: TTFont, famille: str, graisse: int) -> None:
    """Les noms d'une instance statique, pour que Flutter et le système la reconnaissent."""
    sous_famille = NOMS_DES_GRAISSES[graisse]
    ribbi = graisse in (400, 700)
    noms = {
        1: famille if ribbi else f"{famille} {sous_famille}",
        2: ("Bold" if graisse == 700 else "Regular") if ribbi else "Regular",
        4: f"{famille} {sous_famille}",
        6: f"{famille.replace(' ', '')}-{sous_famille}",
        16: famille,
        17: sous_famille,
    }
    table = police["name"]
    table.names = [n for n in table.names if n.nameID not in {*noms, 3, 25}]
    for identifiant, valeur in noms.items():
        table.setName(valeur, identifiant, 3, 1, 0x409)
    table.setName(f"{noms[6]};Webisport", 3, 3, 1, 0x409)
    police["OS/2"].usWeightClass = graisse


def main() -> None:
    for dossier in (WEB, FLUTTER):
        if dossier.exists():
            shutil.rmtree(dossier)
        dossier.mkdir(parents=True)
    sorties = []
    couverture: dict[str, list[str]] = {}
    for fichier, slug, famille, licence in POLICES:
        source = SOURCES / fichier
        couverture[slug] = plages(list(ouvrir(source).getBestCmap().keys()))
        variable = "fvar" in ouvrir(source)

        web = ouvrir(source)
        web.flavor = "woff2"
        chemin = WEB / f"{slug}.woff2"
        web.save(chemin)
        wght = {a.axisTag: a for a in web["fvar"].axes}["wght"] if variable else None
        sorties.append({
            "chemin": relatif(chemin),
            "fichier": chemin.name,
            "famille": famille,
            "graisse": f"{int(wght.minValue)} {int(wght.maxValue)}" if wght else "400",
            "format": "woff2",
        })

        if not variable:
            chemin = FLUTTER / f"{slug}.ttf"
            shutil.copyfile(source, chemin)
            sorties.append({
                "chemin": relatif(chemin),
                "fichier": chemin.name,
                "famille": famille,
                "graisse": "400",
                "format": "truetype",
            })
        else:
            for graisse in GRAISSES_DM_SANS:
                statique = instantiateVariableFont(
                    ouvrir(source), {"wght": graisse, "opsz": OPSZ_DM_SANS}, updateFontNames=False
                )
                nommer(statique, famille, graisse)
                chemin = FLUTTER / f"{slug}-{graisse}.ttf"
                statique.save(chemin)
                sorties.append({
                    "chemin": relatif(chemin),
                    "fichier": chemin.name,
                    "famille": famille,
                    "graisse": str(graisse),
                    "format": "truetype",
                })
        shutil.copyfile(SOURCES / licence, WEB / licence)
        shutil.copyfile(SOURCES / licence, FLUTTER / licence)

    for entree in sorties:
        chemin = RACINE / entree["chemin"]
        entree["sha256"] = empreinte(chemin)
        entree["features"] = features(chemin)
    livres = {e["chemin"] for e in sorties}
    autres = sorted(
        relatif(p) for d in (WEB, FLUTTER) for p in d.iterdir() if relatif(p) not in livres
    )
    manifeste = {
        "genere": "Généré par `pnpm polices` (chaine/polices/polices.py) : ne pas modifier à la main.",
        "fontTools": fontTools.version,
        "brotli": brotli.version,
        "recette": empreinte(Path(__file__)),
        "sources": {p.name: empreinte(p) for p in sorted(SOURCES.iterdir()) if p.suffix in {".ttf", ".txt"}},
        "sorties": sorties,
        "autres": {chemin: empreinte(RACINE / chemin) for chemin in autres},
        "couverture": couverture,
    }
    (WEB / "manifeste.json").write_text(json.dumps(manifeste, indent=2, ensure_ascii=False) + "\n")
    for entree in sorties:
        print(f"polices : {entree['chemin']}", file=sys.stderr)


if __name__ == "__main__":
    main()
