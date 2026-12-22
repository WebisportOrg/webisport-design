"""Vignettes du tri : une image par procédé, découpée dans les captures."""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
B = Path(__file__).resolve().parent.parent
F = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 20)
def crop(s, box, t="demo-foot", w=1440):
    im = Image.open(B/f"captures/{t}/{s}-{w}.webp").convert("RGB")
    x0, y0, x1, y1 = box
    return im.crop((x0, y0, min(x1, im.width), min(y1, im.height)))
def sheet(name, rows, gap=24):
    lines = []
    for row in rows:
        h = max(i.height for _, i in row) + 36
        w = sum(max(i.width, int(F.getlength(c))) for c, i in row) + gap*(len(row)-1)
        r = Image.new("RGB", (w, h), "white"); d = ImageDraw.Draw(r); x = 0
        for c, i in row:
            d.text((x, 4), c, font=F, fill="#111"); r.paste(i, (x, 34))
            d.rectangle((x, 34, x+i.width-1, 34+i.height-1), outline="#999")
            x += max(i.width, int(F.getlength(c))) + gap
        lines.append(r)
    W = max(r.width for r in lines) + 2*gap; H = sum(r.height for r in lines) + gap*(len(lines)+1)
    o = Image.new("RGB", (W, H), "white"); y = gap
    for r in lines: o.paste(r, (gap, y)); y += r.height + gap
    o.save(B/f"tri/{name}.png", optimize=True)
def half(i, k=.6): return i.resize((int(i.width*k), int(i.height*k)))
sheet("01-couleur-du-club", [[(n, half(crop("home", (0,0,1440,950), t), .5)) for n,t in (("Démo foot","demo-foot"),("Jaune et bleu nuit","jaune-bleu-nuit"),("Vert et blanc","vert-blanc"))]])
sheet("02-teintes", [[("Onglet actif", crop("museum",(270,90,1000,160))),("Étiquettes de Groupe", crop("groups",(900,580,1430,800)))],[("Statuts", crop("trainings",(700,440,1430,640))),("Échéances", crop("home",(290,1060,650,1260)))]])
sheet("03-relief", [[("Relief doux (Cotisations de l'Accueil)", crop("home",(270,550,860,960))),("À plat, filet (Couleurs et Écusson)", crop("club-theme",(270,110,1010,410)))]])
sheet("04-cartes-de-statistiques", [[("Accueil", crop("home",(270,315,1430,535)))],[("Musée", crop("museum",(270,180,1430,345)))],[("Partenaires", crop("partners",(270,385,1430,530)))]])
sheet("05-icones-sur-pastille", [[("Étapes (Musée)", crop("museum",(975,360,1430,840))),("État vide (Buvette)", crop("buvette",(540,130,1160,350))),("Montant clé (Accueil)", crop("home",(290,640,700,740)))]])
sheet("06-aeration", [[("Cotisations : lignes de quatre lignes", half(crop("memberships",(270,540,1440,1000)),.8)),("Entraînements", half(crop("trainings",(270,400,1440,860)),.8))],[("Vides de la Carte « Prochains paiements » (Accueil)", half(crop("home",(850,550,1430,960)),.8)),("Vide sous les filtres (Saisons)", half(crop("seasons",(270,70,1440,430)),.8))]])
sheet("07-graphiques", [[("Parcours (Accueil)", half(crop("home",(270,1390,1430,1775)),.7)),("Anneaux (Accueil)", crop("home",(660,1800,1040,2100)))],[("Aires (Partenaires)", half(crop("partners",(270,535,1040,985)),.8)),("Progression (Projets)", crop("projects",(270,390,960,620)))]])
sheet("08-couleurs-en-decor", [[("Secteurs (Partenaires)", crop("partners",(270,1180,790,1620))),("Bouton vert (Équipements)", crop("equipment",(700,440,1100,840)))],[("Compteurs (Convocations)", crop("convocations",(780,440,1430,640))),("Rubriques (Wikifoot)", crop("wikifoot",(270,300,1100,560)))]])
sheet("09-filtres-et-boutons-gris", [[("Filtrer la liste (Inscriptions)", crop("footclub-members",(270,140,1440,500)))],[("Accès rapides (Accueil)", crop("home",(1050,980,1430,1360))),("Cartes d'e-mail", crop("club-emails",(270,140,1430,560)))]])
sheet("10-typographie", [[("Public Sans (Vuexy)", crop("season-rollover",(270,10,1000,420))),("Fjalla One et DM Sans (Socle)", crop("club-theme",(270,10,1000,420)))]])
sheet("11-390-px", [[(n, half(crop(s,(0,0,390,900),w=390),.9)) for n,s in (("Accueil","home"),("Inscriptions","footclub-members"),("Licenciés","members"),("Partenaires","partners"))]])
