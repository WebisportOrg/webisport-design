"""Compare chaque icône Tabler de la navigation à son équivalente Material Symbols Rounded (ou au glyphe métier)."""
import re, subprocess, sys, urllib.request
from pathlib import Path
from urllib.parse import unquote
css, metier, out = Path(sys.argv[1]).read_text(), Path(sys.argv[2]), Path(sys.argv[3])
M = [("Tableau de bord","smart-home","home"),("Saisons","calendar","calendar_today"),("Inscriptions","forms","text_fields_alt"),("Catégories","tags","sell"),
("Cotisations","coin-euro","euro"),("Équipements","shirt-sport","@maillot"),("Boutique","shopping-cart","shopping_cart"),("Buvette","coffee","local_cafe"),
("Publications","news","newspaper"),("Messagerie","mail","mail"),("Groupes","sitemap","account_tree"),("Signalements","flag","flag"),
("Entraînements","traffic-cone","@terrain"),("Convocations","speakerphone","@convocation"),("Stages","play-football","sports_and_outdoors"),("Compétitions","trophy","trophy"),
("Événements","calendar","calendar_month"),("Projets solidaires","heart","favorite"),("Musée","building-bank","museum"),("Wikifoot","book","menu_book"),
("Licenciés","users","group"),("Partenaires","heart-handshake","handshake"),("Fans","star-filled","star"),("Club des partenaires","building","apartment"),("Rôles et permissions","lock-square","lock"),("Changement de saison","calendar-repeat","event_repeat")]
def tab(n):
    m = re.search(r'\.tabler-'+n+r'\s*\{[^"]*"data:image/svg\+xml,([^"]*)"', css)
    return unquote(m[1]) if m else "<b>?</b>"
def mat(n):
    if n[0]=="@": return (metier/f"{n[1:]}.svg").read_text()
    u=f"https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsrounded/{n}/default/24px.svg"
    try: return urllib.request.urlopen(u,timeout=20).read().decode()
    except Exception as e: print("ABSENT",n,e); return "<b>?</b>"
def cell(l,a,b): return f"<div><i>{tab(a)}{mat(b)}</i><p>{l}</p><small>{a} → {'glyphe métier '+b[1:] if b[0]=='@' else b}</small></div>"
out.write_text("<meta charset=utf-8><style>body{margin:24px;font:16px sans-serif;width:1152px}main{display:grid;grid-template-columns:repeat(6,1fr);gap:12px}div{border:1px solid #ccc;padding:12px;border-radius:8px}svg{width:52px;height:52px;margin-right:12px}p{margin:8px 0 2px;font-weight:700}small{color:#555;font-size:11px}</style><p>Tabler aujourd'hui à gauche, Material Symbols Rounded ou glyphe métier à droite</p><main>"+"".join(cell(*m) for m in M)+"</main>")
