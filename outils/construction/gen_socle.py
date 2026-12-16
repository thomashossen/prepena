"""Fabrique des générateurs d'exercices écrits pour le site (16 décembre 2026).

Chaque générateur est décrit par une entrée de GENERATEURS_SITE (titres, réglages) et par un fichier
gen_js/<code>.js qui définit `const GEN = { construire: function (o) { … } }`. La fonction reçoit les
réglages choisis (o.<id>) et renvoie {contexte, tableau, info, questions: [html…], corrige}. Le gabarit
(en-tête, numéro de l'énoncé, export PDF et Word, langue) est repris du générateur cycl6 : le fichier
produit dans generateurs_src/ est ensuite traité par generateurs.copier() comme les autres.
La version anglaise reprend pour l'instant le texte français (traduction du site prévue à la fin)."""
import json, os, re

ICI = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ICI, 'generateurs_src')
JS = os.path.join(ICI, 'gen_js')
VERSION = 'Version du 16 décembre 2026'

# code -> métadonnées ; options : [(id, libellé, [(valeur, libellé), …])]
GENERATEURS_SITE = {
    'int1': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Balance des paiements et position extérieure',
        'carte': 'Comptabilité extérieure d’une économie ouverte',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie')])],
    },
    'int2': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Parités de pouvoir d’achat et de taux d’intérêt',
        'carte': 'Détermination du taux de change',
        'options': [('cadre', 'Cadre', [('auto', 'Aléatoire'), ('ppa', 'PPA et Balassa-Samuelson'), ('pti', 'Parité des taux d’intérêt')])],
    },
    'int3': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Dévaluation, condition de Marshall-Lerner et courbe en J',
        'carte': 'Effets d’une dévaluation sur la balance commerciale',
        'options': [('issue', 'Issue', [('auto', 'Aléatoire'), ('ok', 'Condition vérifiée'), ('ko', 'Condition non vérifiée')])],
    },
    'int4': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Le modèle de Mundell-Fleming',
        'carte': 'Politiques économiques en économie ouverte',
        'options': [('regime', 'Régime de change', [('auto', 'Aléatoire'), ('flex', 'Changes flexibles'), ('fixe', 'Changes fixes')])],
    },
    'int5': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Crise de change de première génération',
        'carte': 'Le modèle de Krugman et Flood-Garber',
        'options': [],
    },
    'int6': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Soutenabilité de la dette extérieure',
        'carte': 'Dynamique de la dette extérieure d’un pays émergent',
        'options': [('monnaie', 'Monnaie de la dette', [('auto', 'Aléatoire'), ('locale', 'Monnaie nationale'), ('devise', 'Devise étrangère')])],
    },
    'com1': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Le modèle ricardien',
        'carte': 'Avantage comparatif, termes de l’échange et gains à l’échange',
        'options': [('cas', 'Équilibre', [('auto', 'Aléatoire'), ('complet', 'Spécialisation complète'), ('grand', 'Un grand pays produit les deux biens')])],
    },
    'com2': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Le modèle d’Heckscher-Ohlin-Samuelson',
        'carte': 'Prix des facteurs, Stolper-Samuelson et Rybczynski à coefficients fixes',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (Heckscher-Ohlin)')])],
    },
    'com3': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Droit de douane et protection effective',
        'carte': 'Surplus, perte sèche, contingent, autolimitation et taux de protection effective',
        'options': [('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (protection effective)')])],
    },
    'com4': {
        'badge': 'ÉCONOMIE INTERNATIONALE', 'titre': 'Union douanière : création et détournement de commerce',
        'carte': 'Le bilan de Viner, la comparaison avec le libre-échange et le prix seuil du partenaire',
        'options': [('cas', 'Bilan', [('auto', 'Aléatoire'), ('favorable', 'Union avantageuse'), ('defavorable', 'Union désavantageuse')]),
                    ('niveau', 'Difficulté', [('auto', 'Aléatoire'), ('1', 'Standard'), ('2', 'Approfondie (prix seuil)')])],
    },
}

SOCLE_JS = r"""
/* ============================================================
   SOCLE COMMUN DES GÉNÉRATEURS DU SITE
   ============================================================ */
const COMMUN = {
    htmlLang: "fr", locale: "fr-FR",
    "k-seed": "Seed de reproductibilité", "k-gen": "Générer",
    "k-welcome": "Configurez les paramètres et cliquez sur Générer pour créer un nouvel exercice.",
    "k-seedbadge": "Seed active :", "k-tag-ex": "Énoncé", "k-tag-sol": "Corrigé", "k-work": "Travail à faire",
    showSol: "Afficher le corrigé", hideSol: "Masquer le corrigé",
    thousands: "\\,", decimal: "{,}"
};
const I18N = { fr: Object.assign({}, COMMUN, META), en: Object.assign({}, COMMUN, META, { htmlLang: "en" }) };
let LANG = 'fr';
function detectLang() {
    try { const q = new URLSearchParams(window.location.search).get('lang'); if (q && I18N[q.toLowerCase()]) return q.toLowerCase(); } catch (e) {}
    const h = (window.location.hash || '').replace('#', '').toLowerCase();
    return I18N[h] ? h : 'fr';
}
function applyLang() {
    const D = I18N[LANG];
    document.documentElement.lang = D.htmlLang;
    document.title = D.title;
    document.querySelectorAll('[data-k]').forEach(function (el) { const k = el.getAttribute('data-k'); if (D[k] !== undefined) el.innerHTML = D[k]; });
    const btn = document.getElementById('toggle-btn');
    if (btn) btn.innerText = document.getElementById('sol-card').classList.contains('visible') ? D.hideSol : D.showSol;
    document.getElementById('flag-fr').classList.toggle('active', LANG === 'fr');
    document.getElementById('flag-en').classList.toggle('active', LANG === 'en');
}
function setLang(lang) {
    if (!I18N[lang] || lang === LANG) return;
    LANG = lang;
    try { const u = new URL(window.location.href); u.searchParams.set('lang', lang); history.replaceState(null, '', u.toString()); } catch (e) {}
    applyLang();
    if (document.getElementById('ex-area').style.display !== 'none') {
        const vis = document.getElementById('sol-card').classList.contains('visible');
        generateExercise(false);
        if (vis) toggleSol();
    }
}
/* --- générateur pseudo-aléatoire (Mulberry32) --- */
let currentSeed = 0;
function seedPRNG(seed) {
    return function () {
        let t = seed += 0x6D2B79F5;
        t = Math.imul(t ^ t >>> 15, t | 1);
        t ^= t + Math.imul(t ^ t >>> 7, t | 61);
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
}
let random = Math.random;
function randInt(a, b) { return Math.floor(random() * (b - a + 1)) + a; }
const rnd = (a, b) => a + random() * (b - a);
const pick = arr => arr[Math.floor(random() * arr.length)];
const arr = (x, d) => { const p = Math.pow(10, d || 0); return Math.round(x * p) / p + 0; };
/* nombres : texM/texN dans les formules (virgule décimale), num/numN dans le texte */
function texM(x, d) {
    if (Math.abs(x) < 0.5 * Math.pow(10, -d)) x = 0;
    const s = x < 0 ? "-" : "", parts = Math.abs(x).toFixed(d).split('.');
    const ent = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, I18N[LANG].thousands);
    return s + ent + (d > 0 ? I18N[LANG].decimal + parts[1] : "");
}
function decs(x, dmax) { dmax = dmax === undefined ? 2 : dmax; for (let d = 0; d < dmax; d++) if (Math.abs(arr(x, d) - x) < 1e-9) return d; return dmax; }
function texN(x, dmax) { return texM(arr(x, dmax === undefined ? 2 : dmax), decs(arr(x, dmax === undefined ? 2 : dmax), dmax)); }
function num(x, d) { if (Math.abs(x) < 0.5 * Math.pow(10, -(d || 0))) x = 0; return x.toLocaleString(I18N[LANG].locale, { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
function numN(x, dmax) { const y = arr(x, dmax === undefined ? 2 : dmax); return num(y, decs(y, dmax)); }
function pc(x, dmax) { return numN(x, dmax) + '\u00a0%'; }
function sgn(x, dmax) { return (x > 0 ? '+' : (x < 0 ? '\u2212' : '')) + numN(Math.abs(x), dmax); }
function texS(x, dmax) { return (x > 0 ? '+' : (x < 0 ? '-' : '')) + texN(Math.abs(x), dmax); }
/* blocs de mise en forme */
function tab(entetes, lignes, legende) {
    let h = '<div class="exam-table-wrap"><table class="exam-table">';
    if (entetes) h += '<tr>' + entetes.map(e => '<th>' + e + '</th>').join('') + '</tr>';
    lignes.forEach(l => { h += '<tr>' + l.map((c, i) => i === 0 ? '<td class="txt-left">' + c + '</td>' : '<td class="amt">' + c + '</td>').join('') + '</tr>'; });
    h += '</table></div>';
    if (legende) h += '<p class="table-caption">' + legende + '</p>';
    return h;
}
function boite(titre, corps) { return '<div class="calc-box"><span class="sol-sub">' + titre + '</span>' + corps + '</div>'; }
function formule(t) { return '<div class="math-formula">\\[' + t + '\\]</div>'; }
function methode(corps) { return '<div class="method-box">' + corps + '</div>'; }
function plusLoin(corps) { return '<div class="persp-box"><span class="sol-sub">Pour aller plus loin</span>' + corps + '</div>'; }
function sousq(items) { return '<ul class="sub-list">' + items.map((t, i) => '<li>' + String.fromCharCode(97 + i) + ') ' + t + '</li>').join('') + '</ul>'; }

function generateExercise(forceNew = false) {
    if (forceNew) document.getElementById('seed-input').value = "";
    const sv = document.getElementById('seed-input').value;
    currentSeed = sv ? parseInt(sv) : Math.floor(Math.random() * 99999999);
    document.getElementById('seed-disp').innerText = currentSeed;
    document.getElementById('seed-input').value = currentSeed;
    random = seedPRNG(currentSeed);
    const o = {};
    document.querySelectorAll('.opt-gen').forEach(function (s) { o[s.id.replace(/^opt-/, '')] = s.value; });
    const R = GEN.construire(o);
    const DIC = I18N[LANG];
    document.getElementById('welcome').style.display = 'none';
    document.getElementById('ex-area').style.display = 'block';
    document.getElementById('sol-card').classList.remove('visible');
    document.getElementById('toggle-btn').innerText = DIC.showSol;
    document.getElementById('toggle-btn').classList.remove('shown');
    document.getElementById('context-text').innerHTML = R.contexte || '';
    document.getElementById('enonce-table-container').innerHTML = R.tableau || '';
    const info = document.getElementById('additional-info');
    info.innerHTML = R.info || ''; info.style.display = R.info ? '' : 'none';
    document.getElementById('events-list').innerHTML = R.questions.map(q => '<li>' + q + '</li>').join('');
    document.getElementById('sol-content').innerHTML = R.corrige;
    if (window.MathJax && typeof MathJax.typesetPromise === 'function') MathJax.typesetPromise().catch(function (e) { console.error('MathJax :', e); });
}
function toggleSol() {
    const c = document.getElementById('sol-card'), b = document.getElementById('toggle-btn');
    const v = c.classList.toggle('visible');
    b.innerText = v ? I18N[LANG].hideSol : I18N[LANG].showSol;
    b.classList.toggle('shown', v);
}
"""


def _esc(t):
    return t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


def fabriquer(code, m):
    gab = open(os.path.join(SRC, 'cycl6.html'), encoding='utf-8').read()
    titre_onglet = m['titre'] + ' · Prép’ENA'
    s = re.sub(r'<title>[^<]*</title>', '<title>' + _esc(titre_onglet) + '</title>', gab, count=1)
    s = s.replace('<div class="header-badge" data-k="k-badge">CROISSANCE ET CYCLES ÉCONOMIQUES</div>',
                  f'<div class="header-badge" data-k="k-badge">{_esc(m["badge"])}</div>', 1)
    s = s.replace('<h1 data-k="k-h1">Courbe de Lorenz et indice de Gini</h1>', f'<h1 data-k="k-h1">{_esc(m["titre"])}</h1>', 1)
    s = s.replace('<p class="subtitle" data-k="k-sub">© Thomas Hossen – Version du 7 mars 2026</p>',
                  f'<p class="subtitle" data-k="k-sub">© Thomas Hossen – {VERSION}</p>', 1)
    a = s.index('    <div class="ctrl-g">\n      <span class="ctrl-lbl" data-k="k-ineq">')
    b = s.index('    <button class="btn-gen"', a)
    opts = ''
    for oid, lab, vals in m['options']:
        opts += (f'    <div class="ctrl-g">\n      <span class="ctrl-lbl">{_esc(lab)}</span>\n'
                 f'      <select class="ctrl-sel opt-gen" id="opt-{oid}">\n'
                 + ''.join(f'        <option value="{v}">{_esc(t)}</option>\n' for v, t in vals)
                 + '      </select>\n    </div>\n')
    s = s[:a] + opts + s[b:]
    for k in ('k-cardtitle', 'k-cardtitle2'):
        s = s.replace(f'data-k="{k}">Mesure de la concentration des revenus</h2>', f'data-k="{k}">{_esc(m["carte"])}</h2>', 1)
    a = s.index('<script>\n/* ============================================================\n   DICTIONNAIRE BILINGUE')
    b = s.index('</script>', a) + len('</script>')
    meta = {'title': titre_onglet, 'k-badge': m['badge'], 'k-h1': m['titre'], 'k-sub': f'© Thomas Hossen – {VERSION}',
            'k-cardtitle': m['carte'], 'k-cardtitle2': m['carte']}
    gen = open(os.path.join(JS, code + '.js'), encoding='utf-8').read()
    script = ('<script>\nconst META = ' + json.dumps(meta, ensure_ascii=False) + ';\n' + SOCLE_JS + '\n' + gen
              + '\n/* Initialisation */\nLANG = detectLang();\napplyLang();\n</script>')
    s = s[:a] + script + s[b:]
    # un énoncé sans tableau ni information complémentaire ne laisse pas de cadre vide
    s = s.replace('<div class="context-block" id="additional-info" style="margin-top:1.5rem;',
                  '<div class="context-block" id="additional-info" style="display:none;margin-top:1.5rem;', 1)
    open(os.path.join(SRC, code + '.html'), 'w', encoding='utf-8').write(s)


def tout():
    for code, m in GENERATEURS_SITE.items():
        if os.path.exists(os.path.join(JS, code + '.js')):
            fabriquer(code, m)
    return [c for c in GENERATEURS_SITE if os.path.exists(os.path.join(JS, c + '.js'))]


if __name__ == '__main__':
    print(tout())
