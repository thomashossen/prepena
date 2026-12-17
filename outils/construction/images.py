"""Conversion des images du cours (01_extrait) en WebP pour le site."""
import os, re, json, subprocess, glob, tempfile
from PIL import Image
ICI = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.abspath(os.path.join(ICI, '..', '..'))
LATEX = os.environ.get('PREPENA_LATEX', '/home/claude/src/ena/ENA')
OUT = os.path.join(SITE, 'assets/img/cours')
os.makedirs(OUT, exist_ok=True)
import sys
sys.path.insert(0, ICI)
import figures_tiers, graphes_cours
REDESSINEES = set(figures_tiers.IMAGES_HTML) | set(graphes_cours.IMAGES)  # figures redessinées : image d'origine non publiée
for chemin in json.load(open(os.path.join(ICI, 'travail/images.json'))):
    base = os.path.join(LATEX, chemin)
    cands = [base] if os.path.splitext(base)[1] else glob.glob(base + '.*')
    cands = [c for c in cands if os.path.splitext(c)[1].lower() in ('.png', '.jpg', '.jpeg', '.pdf')]
    if not cands:
        print('introuvable', chemin); continue
    src = sorted(cands, key=lambda c: c.endswith('.pdf'))[0]
    nom = re.sub(r'[^A-Za-z0-9_-]+', '-', os.path.splitext(os.path.basename(chemin))[0])
    if nom in REDESSINEES:
        continue
    dst = os.path.join(OUT, nom + '.webp')
    if src.lower().endswith('.pdf'):
        d = tempfile.mkdtemp()
        subprocess.run(['pdftocairo', '-png', '-r', '170', '-singlefile', src, os.path.join(d, 'p')], check=True)
        src = os.path.join(d, 'p.png')
    im = Image.open(src)
    if im.mode in ('P', 'LA', 'RGBA'):
        fond = Image.new('RGB', im.size, (255, 253, 248))
        im = im.convert('RGBA'); fond.paste(im, mask=im.split()[3]); im = fond
    else:
        im = im.convert('RGB')
    if im.width > 1600:
        im = im.resize((1600, int(im.height * 1600 / im.width)))
    im.save(dst, 'WEBP', quality=86)
    print('ok', nom, im.size)
