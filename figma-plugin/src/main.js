// Eldad Kids – App Builder (plugin local de dezvoltare)
// Rulează în fișierul Figma „Eldad Kids App”. Completează ecranele aplicației
// și le aranjează pe canvas. Fiecare pas e izolat: dacă unul eșuează, restul
// continuă, iar la final apare un raport pe canvas („Plugin report”).

// MODE: 'fix' = aplică doar corecturile v2 (pentru fișierul unde a rulat deja v1).
//       'build' = construiește totul de la zero (prima rulare).
//       'covers' = pune coperțile reale (imaginile din code.js, generate de tools/build.py).
//       'sections' = transformă rândurile în secțiuni Figma (titluri lizibile la orice zoom).
//       'prototype' = legături între ecrane, bare fixe la derulare, puncte de start.
//       'video' = tabul Video cu cele 4 videoclipuri reale + ecranul Player video.
//       'polish' = finisări mici după verificarea video.
//       'kid' = Modul copil: setare, ecranul copilului, poarta pentru părinți, pauza.
//       'kid2' = ecranele de conținut din Modul copil + finisările „polish”.
//       'account' = ecranele din Cont: Siguranță, Înscrierile mele, Notificări, Setări, Editare profil.
//       'playlists' = playlisturi pe momente, temporizator de somn, descărcări.
//       'games' = Jocuri biblice: quiz „Știi povestea?”, ordinea poveștii, memorie, versetul săptămânii, stickere.
//       'episode' = Emisiuni: pagina episodului (lecție, Știai că?, atelier, joc), atelierul pas cu pas, jocul și trimiterea creației.
//       'viewport' = ecranele trec la 390 × 867 (telefoane 20:9, ex. Xiaomi 13T Pro): barele de jos stau la margine; reface cartea.
//       'book' = Mod carte: povestea pagină cu pagină, cu swipe și săgeți, plus butonul „Citește ca o carte”.
//       'a11y' = mărește țintele de atingere la 44 px și reface verificarea finală.
//       'rename' = numele părintelui devine Daniel Bran și cântecul care se redă devine „Ce minunat e Dumnezeu”, în tot fișierul.
//       'audit' = verificare finală: contrast WCAG, ținte de atingere, diacritice, texte vechi. Nu modifică ecranele.
//       'waitlist' = eveniment plin: Eveniment · Plin și Listă de așteptare.
//       'offline' = starea fără internet: Home · offline (banner) și ecranul Fără internet.
//       'small3' = Înscriere, Înscriere confirmată, Resetare parolă, Link trimis, Cont creat, Ieși din cont (polish).
//       'small2' = ecranele din Cont (Setări, Notificări, Siguranță, Editare profil, Înscrierile mele, Descărcările mele), cu rândurile noi.
//       'small1' = Căutare (+ fără rezultate), Favorite · gol, Despre, Comunitate părinți, Contact (polish).
//       'kid3' = Modul copil refăcut (polish): Acasă, Ascultă, Privește, Citește, mai jucăușe.
//       'shop2' = Shop Kids, Evenimente și Eveniment · Detaliu refăcute (polish).
//       'auth2' = Welcome, Onboarding 2–3, Login, Register refăcute (polish) + variantele cu erori.
//       'account2' = Cont refăcut (polish): profil, comunitate, Modul copil, meniuri grupate.
//       'video2' = Video și Player video refăcute (polish); Player video pe temă închisă.
//       'story' = Poveste · Detaliu refăcut (polish): ilustrație pe toată lățimea, foaie de lectură, bară de ascultare.
//       'stories' = Povești refăcut (polish): continuă să citești, povestea zilei, grilă de povești.
//       'music' = Muzică refăcut + ecranul nou Player (pe tot ecranul), cu legăturile spre el.
//       'home2' = aliniază „Home · se încarcă” și „05 Home · CTA după login” la noul Acasă.
//       'home' = ecranul Acasă refăcut (polish): card „Continuă să asculți”, dale, carusele, povestea zilei.
//       'store' = pagina 🚀 Store Pack: iconița, ecranul de pornire, feature graphic, capturi App Store și Google Play.
//       'system' = pagina 🎨 Design System: variabile, stiluri de text, fundații, componente cu stări.
const MODE = 'games';
const PAGE_NAME = '📱 App Screens';
// Înălțimea ecranului: 867 = proporția 20:9 (Android, ex. Xiaomi 13T Pro) la 390 px lățime. Inițial 844 (iPhone).
const VH = 867;
const ID = {
  logo: '13:226', bp: '6:14', bs: '6:16', input: '6:18', tabs: '6:160', song: '3:2', mini: '14:269',
  povesti: '5:13', desene: '8:319', story: '8:408', shop: '8:445', evDetail: '9:409',
  home: '16:231', homeSheet: '8:199', contCreat: '7:187', login: '7:98', register: '7:139', cont: '9:176',
};
const VAR_IDS = {
  ink: 'VariableID:1:3', muted: 'VariableID:1:5', warm: 'VariableID:1:6', paper: 'VariableID:1:7', soft: 'VariableID:1:8',
  pink: 'VariableID:1:9', 'pink-text': 'VariableID:1:10', 'pink-soft': 'VariableID:1:11', cyan: 'VariableID:1:12',
  'cyan-soft': 'VariableID:1:13', yellow: 'VariableID:1:14', 'yellow-soft': 'VariableID:1:15', violet: 'VariableID:1:16',
  'violet-soft': 'VariableID:1:17',
};
const HEX = {
  ink: '#17171d', muted: '#6e6e78', paper: '#ffffff', warm: '#fffdf8', soft: '#f6f4ef', border: '#e4dfd6',
  pink: '#f70a63', 'pink-text': '#c20a4d', 'pink-soft': '#ffd4e4', cyan: '#1fc6dd', 'cyan-soft': '#c9f4f7',
  yellow: '#ffc720', 'yellow-soft': '#ffefae', violet: '#7e61f2', 'violet-soft': '#e1d8ff',
  cyanD: '#0b8da1', yellowD: '#8d6a00', violetD: '#6544cb', success: '#3f9a4a',
};
const TONE = { pink: ['pink-soft', 'pink'], yellow: ['yellow-soft', 'yellowD'], cyan: ['cyan-soft', 'cyanD'], violet: ['violet-soft', 'violetD'] };

const ic = {
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  tv: '<rect x="2" y="7" width="20" height="15" rx="2"/><path d="m17 2-5 5-5-5"/>',
  bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  back: '<path d="m15 18-6-6 6-6"/>', chev: '<path d="m9 18 6-6-6-6"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3"/>', heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>', pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  check: '<path d="M20 6 9 17l-5-5"/>', plus: '<path d="M12 5v14M5 12h14"/>', search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 5L2 7"/>', lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>', wifi: '<path d="M12 20h.01M8.5 16.4a5 5 0 0 1 7 0M5 12.9a10 10 0 0 1 14 0M2 8.8a15 15 0 0 1 20 0"/><path d="m2 2 20 20"/>',
  headph: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
  cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>', star: '<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
  ext: '<path d="M7 17 17 7"/><path d="M7 7h10v10"/>', clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>', text: '<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
  sparkle: '<path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4"/>',
};

let V = {}, BORDER = null, LOGO, BP, BS, IN, SET, SONG, MP;
const K = {};
const report = [];

// ---------- helpers ----------
function hx(h) { return { r: parseInt(h.slice(1, 3), 16) / 255, g: parseInt(h.slice(3, 5), 16) / 255, b: parseInt(h.slice(5, 7), 16) / 255 }; }
function P(k) {
  if (k === 'border' && BORDER) return figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: hx(HEX.border) }, 'color', BORDER);
  if (V[k]) return figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: hx(HEX[k] || '#000000') }, 'color', V[k]);
  return { type: 'SOLID', color: hx(k[0] === '#' ? k : HEX[k]) };
}
function AL(dir) { const f = figma.createFrame(); f.layoutMode = dir; f.primaryAxisSizingMode = 'AUTO'; f.counterAxisSizingMode = 'AUTO'; f.fills = []; f.clipsContent = false; return f; }
function F(name, dir, o = {}) {
  const f = AL(dir); f.name = name; f.fills = o.fill ? [P(o.fill)] : [];
  if (o.r != null) f.cornerRadius = o.r; f.itemSpacing = o.gap || 0;
  f.paddingLeft = f.paddingRight = o.px || 0; f.paddingTop = f.paddingBottom = o.py || 0;
  if (o.align) f.counterAxisAlignItems = o.align; if (o.justify) f.primaryAxisAlignItems = o.justify;
  if (o.stroke) { f.strokes = [P(o.stroke)]; f.strokeWeight = o.sw || 1.5; f.strokeAlign = 'INSIDE'; }
  return f;
}
function T(s, o = {}) {
  const t = figma.createText(); t.fontName = { family: o.f || 'Nunito', style: o.st || 'Regular' }; t.characters = s;
  t.fontSize = o.sz || 14; t.fills = [P(o.c || 'ink')];
  if (o.wrap || o.lines) t.textAutoResize = 'HEIGHT';
  if (o.lines) { t.textTruncation = 'ENDING'; t.maxLines = o.lines; }
  if (o.center) t.textAlignHorizontal = 'CENTER';
  if (o.lh) t.lineHeight = { unit: 'PERCENT', value: o.lh };
  return t;
}
function I(inner, color, size = 24, solid = false) {
  const h = color[0] === '#' ? color : HEX[color];
  const n = figma.createNodeFromSvg(`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${solid ? h : 'none'}" stroke="${h}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`);
  n.resize(size, size); n.name = 'icon'; return n;
}
function add(p, c, fill) { p.appendChild(c); if (fill) c.layoutSizingHorizontal = 'FILL'; return c; }
function grow(p, c) { p.appendChild(c); c.layoutSizingHorizontal = 'FILL'; c.layoutSizingVertical = 'FILL'; return c; }
function box(name, bg, w, r, h) { const f = F(name, 'HORIZONTAL', { fill: bg, r, align: 'CENTER', justify: 'CENTER' }); f.primaryAxisSizingMode = 'FIXED'; f.counterAxisSizingMode = 'FIXED'; f.resize(w, h || w); return f; }
function spacer(p) { const s = F('Spacer', 'VERTICAL'); return grow(p, s); }
function screen(name, x, y, fixed = true) {
  const s = AL('VERTICAL'); s.name = name; s.counterAxisSizingMode = 'FIXED'; s.primaryAxisSizingMode = 'FIXED'; s.resize(390, VH);
  if (fixed) s.clipsContent = true; else s.primaryAxisSizingMode = 'AUTO';
  s.fills = [P('warm')]; s.x = x; s.y = y; s.setPluginData('fixed', fixed ? '1' : '0'); return s;
}
function body(s, gap, fixed = true) {
  const c = F('Content', 'VERTICAL', { gap, px: 20 }); c.paddingTop = 54; c.paddingBottom = 24;
  s.appendChild(c); c.layoutSizingHorizontal = 'FILL'; if (fixed) { c.layoutSizingVertical = 'FILL'; c.clipsContent = true; }
  return c;
}
function propKey(comp, prefix) { return Object.keys(comp.componentPropertyDefinitions).find(k => k.startsWith(prefix)); }
function btnP(p, l) { const i = BP.createInstance(); p.appendChild(i); i.layoutSizingHorizontal = 'FILL'; i.setProperties({ [K.bp]: l }); return i; }
function btnS(p, l) { const i = BS.createInstance(); p.appendChild(i); i.layoutSizingHorizontal = 'FILL'; i.setProperties({ [K.bs]: l }); return i; }
function input(p, l, t, eye = false) { const i = IN.createInstance(); p.appendChild(i); i.layoutSizingHorizontal = 'FILL'; i.setProperties({ [K.iL]: l, [K.iT]: t, [K.iE]: eye }); return i; }
function logo(w) { const i = LOGO.createInstance(); i.resize(w, Math.round(w / 2.12)); return i; }
function tab(s, a) { const v = SET.children.find(c => c.name === 'Active=' + a) || SET.children[0]; if (!v) return; const i = v.createInstance(); s.appendChild(i); i.layoutSizingHorizontal = 'FILL'; }
function mini(s) { const d = F('Mini Player Dock', 'VERTICAL', { px: 20, py: 8 }); s.appendChild(d); d.layoutSizingHorizontal = 'FILL'; const i = MP.createInstance(); d.appendChild(i); i.layoutSizingHorizontal = 'FILL'; }
function iconBtn(k, c = 'ink', name = 'Btn') { const b = box(name, 'paper', 44, 22); b.strokes = [P('border')]; b.strokeWeight = 1.5; b.strokeAlign = 'INSIDE'; b.appendChild(I(ic[k], c, 22)); return b; }
function fixedSpace(w, h) { const s = F('sp', 'HORIZONTAL'); s.primaryAxisSizingMode = 'FIXED'; s.counterAxisSizingMode = 'FIXED'; s.resize(w, h); return s; }
function topBar(p, title, rights = []) {
  const t = F('Top Bar', 'HORIZONTAL', { align: 'CENTER', justify: 'SPACE_BETWEEN' }); add(p, t, true);
  t.appendChild(iconBtn('back', 'ink', 'Înapoi'));
  if (typeof title === 'string') t.appendChild(T(title, { f: 'Baloo 2', st: 'ExtraBold', sz: 20 })); else t.appendChild(title);
  const r = F('Right', 'HORIZONTAL', { gap: 8 }); rights.forEach(n => r.appendChild(n)); if (!rights.length) r.appendChild(fixedSpace(44, 44)); t.appendChild(r);
  return t;
}
function header(p, title, sub, right) {
  const h = F('Header', 'HORIZONTAL', { align: 'CENTER', justify: 'SPACE_BETWEEN' }); add(p, h, true);
  const l = F('Titles', 'VERTICAL'); l.appendChild(T(sub, { st: 'Bold', sz: 13, c: 'muted' })); l.appendChild(T(title, { f: 'Baloo 2', st: 'ExtraBold', sz: 30 })); h.appendChild(l);
  h.appendChild(right || iconBtn('search', 'ink', 'Caută'));
}
function sec(p, t, link) { const r = F('Section · ' + t, 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(p, r, true); r.appendChild(T(t, { f: 'Baloo 2', st: 'Bold', sz: 21 })); if (link) r.appendChild(T(link, { st: 'ExtraBold', sz: 14, c: 'pink-text' })); return r; }
function chips(p, arr, active = 0) {
  const c = F('Filters', 'HORIZONTAL', { gap: 8 }); add(p, c, true); c.clipsContent = true;
  arr.forEach((l, i) => { const on = i === active; const x = F('Chip', 'HORIZONTAL', { fill: on ? 'ink' : 'paper', r: 18, px: 14, py: 8, stroke: on ? null : 'border', sw: 1 }); x.appendChild(T(l, { st: 'Bold', sz: 13, c: on ? 'paper' : 'ink' })); c.appendChild(x); });
  return c;
}
function carousel(p, name) { const c = F(name, 'HORIZONTAL', { gap: 12 }); add(p, c, true); c.clipsContent = true; return c; }
function divider(r) { r.strokes = [P('soft')]; r.strokeAlign = 'INSIDE'; r.strokeTopWeight = 0; r.strokeLeftWeight = 0; r.strokeRightWeight = 0; r.strokeBottomWeight = 1; }
function listRow(p, o) {
  // o: {title, meta, desc, tone, icon, thumbW, thumbH, last}
  const r = F(o.name || 'Row', 'HORIZONTAL', { fill: 'paper', r: 18, px: 10, py: 10, gap: 12, align: 'CENTER' }); add(p, r, true);
  const [bg, fg] = TONE[o.tone]; const th = box('Cover', bg, o.thumbW || 56, 14, o.thumbH || o.thumbW || 56); th.appendChild(I(ic[o.icon], fg, o.iconSize || 24, o.icon === 'play')); r.appendChild(th);
  const tx = F('Info', 'VERTICAL', { gap: 3 }); add(r, tx, true);
  add(tx, T(o.title, { st: 'ExtraBold', sz: 15, lines: 2 }), true);
  if (o.desc) add(tx, T(o.desc, { st: 'SemiBold', sz: 12, c: 'muted', lines: 2, lh: 135 }), true);
  add(tx, T(o.meta, { st: 'Bold', sz: 12, c: o.metaColor || 'muted' }), true);
  r.appendChild(I(ic.chev, 'muted', 20));
  return r;
}
function bottomBar(s, name = 'Action Bar') {
  const b = F(name, 'VERTICAL', { fill: 'paper', px: 20, py: 12, gap: 10 }); b.paddingBottom = 30;
  b.strokes = [P('border')]; b.strokeAlign = 'INSIDE'; b.strokeTopWeight = 1; b.strokeBottomWeight = 0; b.strokeLeftWeight = 0; b.strokeRightWeight = 0;
  s.appendChild(b); b.layoutSizingHorizontal = 'FILL'; return b;
}
function checkRow(p, label, on, error) {
  const r = F('Checkbox', 'HORIZONTAL', { gap: 12, align: 'CENTER' }); add(p, r, true);
  const c = box('Box', on ? 'pink' : 'paper', 24, 7); if (!on) { c.strokes = [P(error ? 'pink-text' : 'border')]; c.strokeWeight = error ? 2 : 1.5; c.strokeAlign = 'INSIDE'; } else c.appendChild(I(ic.check, 'paper', 16));
  r.appendChild(c); add(r, T(label, { st: 'SemiBold', sz: 14, wrap: true }), true); return r;
}
function errorText(msg) { const r = F('Error', 'HORIZONTAL', { gap: 6, align: 'CENTER' }); r.appendChild(I(ic.alert, 'pink-text', 14)); r.appendChild(T(msg, { st: 'Bold', sz: 12, c: 'pink-text' })); return r; }
function markFieldError(inst) { const f = inst.findOne(n => n.name === 'Field'); if (f) { f.strokes = [P('pink-text')]; f.strokeWeight = 2; } }
function successCircle(size = 76) { const b = box('Success', HEX.success, size, size / 2); b.appendChild(I(ic.check, 'paper', size * 0.52)); return b; }
function titleBlock(p, a, b, center) { const g = F('Title', 'VERTICAL', { gap: 6 }); add(p, g, true); add(g, T(a, { f: 'Baloo 2', st: 'ExtraBold', sz: 28, wrap: true, lh: 110, center }), true); if (b) add(g, T(b, { st: 'SemiBold', sz: 15, c: 'muted', wrap: true, lh: 145, center }), true); return g; }
async function replace(id, build) { const old = await figma.getNodeByIdAsync(id); const x = old ? old.x : 0, y = old ? old.y : 0; const res = build(x, y); if (old) old.remove(); return res; }

async function step(name, fn) {
  try { await fn(); report.push('OK · ' + name); }
  catch (e) { report.push('EROARE · ' + name + ' — ' + String(e && e.message ? e.message : e).slice(0, 160)); }
}

// ---------- 1. Contrast ----------
async function fixContrast() {
  // Buton principal: text 19 px ExtraBold = „text mare” WCAG → alb pe roz trece AA (≥3:1)
  const t = BP.findOne(n => n.type === 'TEXT'); t.fontSize = 19;
  // Tab activ: eticheta în pink-text (4.6:1 pe pink-soft)
  for (const v of SET.children) for (const tabNode of v.children) {
    if (tabNode.fills && tabNode.fills.length) tabNode.findAll(n => n.type === 'TEXT').forEach(x => { x.fills = [P('pink-text')]; });
  }
  // Text roz-deschis pe roz → alb
  for (const id of [ID.home, ID.homeSheet]) {
    const s = await figma.getNodeByIdAsync(id); if (!s) continue;
    s.findAll(n => n.type === 'TEXT' && (n.characters === 'Continuă să asculți' || n.characters === '1:09 din 2:52')).forEach(x => { x.fills = [P('paper')]; });
  }
  // Cerc de succes mai închis (≥3:1 pentru bifa albă)
  const cc = await figma.getNodeByIdAsync(ID.contCreat); if (cc) { const s = cc.findOne(n => n.name === 'Success'); if (s) s.fills = [P(HEX.success)]; }
}

// ---------- 2. Banner comunitate cu buton de închidere ----------
async function homeBannerClose() {
  for (const id of [ID.home, ID.homeSheet]) {
    const s = await figma.getNodeByIdAsync(id); if (!s) continue;
    const b = s.findOne(n => n.name === 'Community Banner'); if (!b || b.findOne(n => n.name === 'Închide banner')) continue;
    const x = box('Închide banner', 'paper', 24, 12); x.appendChild(I(ic.x, 'muted', 14)); b.appendChild(x);
    x.layoutPositioning = 'ABSOLUTE'; x.x = b.width - 30; x.y = 6;
  }
}

// ---------- 3. Pagini lungi ----------
const STORIES = [
  ['David și uriașul Goliat', 'Curaj', '7–8 min', '6–10 ani', 'violet', '1 Samuel 17', 'David era doar un tânăr păstor, dar a ales să se încreadă în Dumnezeu atunci când toți ceilalți se temeau de Goliat.'],
  ['Daniel în groapa cu lei', 'Credincioșie', '7 min', '6–10 ani', 'yellow', 'Daniel 6', 'Daniel a continuat să se roage lui Dumnezeu chiar atunci când o lege nedreaptă încerca să-l oprească.'],
  ['Isus potolește furtuna', 'Încredere', '5–6 min', '4–8 ani', 'cyan', 'Marcu 4:35–41', 'Ucenicii s-au speriat când o furtună puternică a lovit barca, dar au descoperit că Isus era cu ei.'],
  ['Samuel Îl ascultă pe Dumnezeu', 'Ascultare', '5–6 min', '4–8 ani', 'pink', '1 Samuel 3:1–10', 'Samuel era încă un copil atunci când Dumnezeu l-a chemat, iar el a învățat să răspundă.'],
  ['Isus hrănește mulțimea', 'Generozitate', '6–7 min', '5–9 ani', 'yellow', 'Ioan 6:1–13', 'Un băiat a oferit puținul pe care îl avea, iar Isus l-a folosit pentru a hrăni o mulțime întreagă.'],
  ['Zacheu și întâlnirea cu Isus', 'Schimbare', '6 min', '5–9 ani', 'violet', 'Luca 19:1–10', 'Zacheu voia doar să-L vadă pe Isus, dar întâlnirea cu El i-a schimbat felul de a trăi.'],
];
const SHOWS = [
  ['Clubul Curajului', 'Aventură & joc', '6–12 ani', '15–20 min', 'violet', 'Provocări, jocuri și lecții despre curaj și prietenie.'],
  ['Biblia pentru mine', 'Biblia pe înțelesul copiilor', '5–11 ani', '10–15 min', 'yellow', 'Biblia explicată simplu, vizual și fără cuvinte complicate.'],
  ['Cântăm împreună', 'Muzică', '3–12 ani', '12–18 min', 'cyan', 'Cântece, mișcare și momente interactive pentru cei mici.'],
  ['Întrebări mari pentru oameni mici', 'Pentru familie', '7+ ani', '15 min', 'pink', 'Răspunsuri simple la întrebările mari pe care le au copiii.'],
  ['Misiunea de azi', 'Aventură & joc', '8–13 ani', '20 min', 'violet', 'O misiune nouă, o provocare și o lecție de caracter.'],
  ['Familia mea', 'Pentru familie', '5+ ani', '12–16 min', 'cyan', 'Relații, emoții și viață de familie explicate cu grijă.'],
];
const PRODUCTS = [
  ['Heidi – Johanna Spyri', '25,00 lei', '30,00 lei', true, 'pink'],
  ['De-aș avea un nas verde – Povestiri creștine pentru copii', '45,00 lei', null, true, 'cyan'],
  ['Darul tău prețios', '45,00 lei', null, true, 'yellow'],
  ['Cel mai bun dintre toți – Max Lucado', '45,00 lei', null, true, 'violet'],
  ['Ești al meu', '45,00 lei', null, true, 'cyan'],
  ['Ești prețios', '45,00 lei', null, true, 'pink'],
  ['Fă următorul pas – Elisabeth Elliot', '30,00 lei', null, false, 'yellow'],
  ['Prințul predicatorilor – Charles Spurgeon', '30,00 lei', null, true, 'violet'],
];

function buildPovesti(x, y) {
  const s = screen('Povești', x, y, false); const c = body(s, 20, false);
  header(c, 'Povești', '6 povești biblice');
  chips(c, ['Toate', 'Curaj', 'Încredere', 'Ascultare', 'Generozitate']);
  // continuă să citești
  const cr = F('Continue Reading', 'HORIZONTAL', { fill: 'paper', r: 20, px: 12, py: 12, gap: 12, align: 'CENTER' }); add(c, cr, true);
  const cv = box('Cover', 'cyan-soft', 52, 14); cv.appendChild(I(ic.book, 'cyanD', 24)); cr.appendChild(cv);
  const ct = F('Text', 'VERTICAL', { gap: 6 }); add(cr, ct, true);
  ct.appendChild(T('Continuă să citești', { st: 'Bold', sz: 12, c: 'muted' })); ct.appendChild(T('Isus potolește furtuna', { st: 'ExtraBold', sz: 15 }));
  const tr = figma.createFrame(); tr.name = 'Progress 60%'; tr.resize(200, 5); tr.cornerRadius = 3; tr.fills = [P('soft')]; const f = figma.createRectangle(); f.resize(120, 5); f.fills = [P('cyan')]; tr.appendChild(f); ct.appendChild(tr); tr.layoutSizingHorizontal = 'FILL';
  cr.appendChild(I(ic.chev, 'muted', 20));
  // povestea zilei
  sec(c, 'Povestea zilei');
  const fe = F('Featured Story', 'VERTICAL', { fill: 'violet-soft', r: 28, px: 20, py: 18, gap: 10 }); add(c, fe, true);
  const art = box('Art', 'paper', 310, 22, 120); add(fe, art, true); art.appendChild(I(ic.book, 'violetD', 56));
  const tags = F('Tags', 'HORIZONTAL', { gap: 6 }); fe.appendChild(tags);
  ['Curaj', '7–8 min', '6–10 ani'].forEach(t => { const g = F('Tag', 'HORIZONTAL', { fill: 'paper', r: 10, px: 8, py: 4 }); g.appendChild(T(t, { st: 'ExtraBold', sz: 12 })); tags.appendChild(g); });
  add(fe, T('David și uriașul Goliat', { f: 'Baloo 2', st: 'ExtraBold', sz: 24, wrap: true, lh: 105 }), true);
  add(fe, T(STORIES[0][6], { st: 'SemiBold', sz: 14, wrap: true, lh: 145 }), true);
  const btn = F('Button', 'HORIZONTAL', { fill: 'violetD', r: 22, px: 18, py: 11, gap: 8, align: 'CENTER' }); btn.appendChild(I(ic.book, 'paper', 16)); btn.appendChild(T('Citește povestea', { st: 'ExtraBold', sz: 15, c: 'paper' })); fe.appendChild(btn);
  // toate
  sec(c, 'Toate poveștile', '6');
  const list = F('Stories', 'VERTICAL', { gap: 10 }); add(c, list, true);
  STORIES.forEach(st => listRow(list, { name: 'Story Row', title: st[0], desc: st[6], meta: `${st[1]} · ${st[2]} · ${st[3]}`, tone: st[4], icon: 'book', thumbW: 64 }));
  // părinți
  const note = F('Parent Note', 'HORIZONTAL', { fill: 'cyan-soft', r: 18, px: 14, py: 12, gap: 10 }); add(c, note, true);
  note.appendChild(I(ic.shield, 'cyanD', 20)); add(note, T('Pentru părinți: fiecare poveste are referința biblică și întrebări de discuție la final.', { st: 'SemiBold', sz: 13, wrap: true, lh: 140 }), true);
  mini(s); tab(s, 'Povești'); return s;
}

function buildDesene(x, y) {
  const s = screen('Desene', x, y, false); const c = body(s, 20, false);
  header(c, 'Desene', 'Serii pentru copii');
  chips(c, ['Toate', 'Biblia', 'Muzică', 'Aventură', 'Familie']);
  const fe = F('Featured Show', 'VERTICAL', { fill: 'violet', r: 26 }); add(c, fe, true); fe.clipsContent = true;
  const th = box('Thumb', 'violet-soft', 350, 0, 170); add(fe, th, true); const pc = box('Play', 'paper', 64, 32); pc.appendChild(I(ic.play, 'violetD', 26, true)); th.appendChild(pc);
  const fi = F('Info', 'VERTICAL', { px: 18, py: 16, gap: 6 }); add(fe, fi, true);
  const bd = F('Badge', 'HORIZONTAL', { fill: 'yellow', r: 10, px: 8, py: 3 }); bd.appendChild(T('Recomandat · Aventură & joc', { st: 'ExtraBold', sz: 11 })); fi.appendChild(bd);
  fi.appendChild(T('Clubul Curajului', { f: 'Baloo 2', st: 'ExtraBold', sz: 24, c: 'paper' }));
  add(fi, T(SHOWS[0][5], { st: 'SemiBold', sz: 14, c: 'violet-soft', wrap: true }), true);
  fi.appendChild(T('6–12 ani · 15–20 min / episod', { st: 'ExtraBold', sz: 12, c: 'paper' }));
  sec(c, 'Pe vârste');
  const ages = F('Age Filters', 'HORIZONTAL', { gap: 10 }); add(c, ages, true);
  [['3–5 ani', 'pink-soft'], ['6–9 ani', 'yellow-soft'], ['10+ ani', 'cyan-soft']].forEach(([a, bg]) => { const t = F('Age', 'VERTICAL', { fill: bg, r: 18, px: 12, py: 14, align: 'CENTER' }); add(ages, t, true); t.appendChild(T(a, { f: 'Baloo 2', st: 'ExtraBold', sz: 17 })); });
  sec(c, 'Toate seriile', '6');
  const list = F('Shows', 'VERTICAL', { gap: 10 }); add(c, list, true);
  SHOWS.forEach(sh => listRow(list, { name: 'Show Row', title: sh[0], desc: sh[5], meta: `${sh[2]} · ${sh[3]}`, tone: sh[4], icon: 'play', thumbW: 96, thumbH: 72, iconSize: 22 }));
  const note = F('Parent Note', 'HORIZONTAL', { fill: 'cyan-soft', r: 18, px: 14, py: 12, gap: 10 }); add(c, note, true);
  note.appendChild(I(ic.shield, 'cyanD', 20)); add(note, T('Vârsta recomandată și durata apar înainte de fiecare episod, ca să alegi ușor.', { st: 'SemiBold', sz: 13, wrap: true, lh: 140 }), true);
  mini(s); tab(s, 'Desene'); return s;
}

function buildStory(x, y) {
  const s = screen('Poveste · Detaliu', x, y, false); const c = body(s, 18, false);
  const aa = iconBtn('text', 'ink', 'Mărime text'); const fav = iconBtn('heart', 'pink', 'Favorit');
  topBar(c, 'Poveste', [aa, fav]);
  const art = box('Story Art', 'violet-soft', 350, 28, 190); add(c, art, true); art.appendChild(I(ic.book, 'violetD', 80));
  const meta = F('Meta', 'HORIZONTAL', { gap: 8 }); add(c, meta, true);
  [['Curaj', 'violet-soft'], ['7–8 min', 'soft'], ['6–10 ani', 'soft']].forEach(([t, bg]) => { const m = F('Tag', 'HORIZONTAL', { fill: bg, r: 12, px: 10, py: 5 }); m.appendChild(T(t, { st: 'ExtraBold', sz: 12 })); meta.appendChild(m); });
  const tb = F('Title', 'VERTICAL', { gap: 4 }); add(c, tb, true); add(tb, T('David și uriașul Goliat', { f: 'Baloo 2', st: 'ExtraBold', sz: 30, wrap: true, lh: 105 }), true); tb.appendChild(T('1 Samuel 17', { st: 'ExtraBold', sz: 14, c: 'pink-text' }));
  const paras = [
    'Cu mult timp în urmă, poporul Israel era pregătit de luptă împotriva filistenilor. Cele două armate stăteau pe dealuri opuse, iar între ele era o vale. În fiecare zi, din tabăra filistenilor ieșea un războinic uriaș pe nume Goliat.',
    'Goliat era foarte înalt, purta o armură grea și îi provoca pe israeliți să trimită un singur om care să lupte cu el. Când îl auzeau, soldații se temeau și nimeni nu voia să înainteze.',
    'Într-o zi, David a venit în tabără ca să le aducă mâncare fraților săi mai mari. David nu era soldat. Era un tânăr păstor care avea grijă de oile tatălui său. Când l-a auzit pe Goliat batjocorind poporul lui Dumnezeu, David s-a întrebat de ce toți se temeau atât de tare.',
    'David și-a amintit cum Dumnezeu îl ajutase să-și apere turma atunci când veniseră animale sălbatice. El știa că nu era cel mai puternic dintre oameni, dar avea încredere în Dumnezeu.',
    'Regele Saul i-a oferit armura lui, însă era prea grea pentru David. Așa că David a mers spre vale cu ceea ce știa să folosească: praștia lui și câteva pietre netede.',
    'Goliat a râs când l-a văzut. Dar David i-a spus că nu vine bazându-se pe sabie sau suliță, ci în Numele Domnului. A pus o piatră în praștie, a rotit-o și a aruncat-o. Piatra l-a lovit pe Goliat, iar uriașul a căzut.',
    'În acea zi, toți au văzut că Dumnezeu poate lucra și prin cineva pe care ceilalți îl consideră prea mic sau prea slab. David nu a câștigat pentru că era cel mai mare, ci pentru că a ales să se încreadă în Dumnezeu.',
  ];
  const txt = F('Story Text', 'VERTICAL', { gap: 14 }); add(c, txt, true);
  paras.forEach(p => add(txt, T(p, { sz: 17, wrap: true, lh: 155 }), true));
  const mor = F('Moral', 'VERTICAL', { fill: 'yellow-soft', r: 20, px: 16, py: 16, gap: 6 }); add(c, mor, true);
  const mh = F('Head', 'HORIZONTAL', { gap: 8, align: 'CENTER' }); mh.appendChild(I(ic.star, 'yellowD', 18, true)); mh.appendChild(T('Ce învățăm', { st: 'ExtraBold', sz: 14 })); mor.appendChild(mh);
  add(mor, T('Curajul adevărat nu vine din cât de puternici suntem noi, ci din încrederea că Dumnezeu este mai mare decât lucrurile care ne sperie.', { st: 'SemiBold', sz: 15, wrap: true, lh: 150 }), true);
  sec(c, 'Hai să vorbim');
  const qs = F('Discussion', 'VERTICAL', { fill: 'paper', r: 20, px: 4, py: 4 }); add(c, qs, true);
  ['De ce se temeau soldații de Goliat?', 'În ce și-a pus David încrederea?', 'Ce lucru pare foarte mare sau greu pentru tine și ai putea să-I ceri lui Dumnezeu curaj?'].forEach((q, i, a) => {
    const r = F('Question', 'HORIZONTAL', { px: 12, py: 12, gap: 12 }); add(qs, r, true); if (i < a.length - 1) divider(r);
    const n = box('Nr', 'violet-soft', 28, 14); n.appendChild(T(String(i + 1), { st: 'ExtraBold', sz: 13, c: 'violetD' })); r.appendChild(n);
    add(r, T(q, { st: 'Bold', sz: 15, wrap: true, lh: 140 }), true);
  });
  sec(c, 'Alte povești', 'Toate');
  const car = carousel(c, 'More Stories');
  STORIES.slice(1, 4).forEach(st => { const card = F('Story Card', 'VERTICAL', { gap: 8 }); car.appendChild(card); const cv = box('Cover', TONE[st[4]][0], 150, 20, 110); cv.appendChild(I(ic.book, TONE[st[4]][1], 36)); card.appendChild(cv); const t = T(st[0], { st: 'ExtraBold', sz: 14, lines: 2 }); t.resize(150, 20); t.textAutoResize = 'HEIGHT'; card.appendChild(t); card.appendChild(T(`${st[1]} · ${st[2]}`, { st: 'SemiBold', sz: 12, c: 'muted' })); });
  const bar = bottomBar(s, 'Audio Bar'); bar.layoutMode = 'HORIZONTAL'; bar.layoutSizingHorizontal = 'FILL'; bar.counterAxisAlignItems = 'CENTER'; bar.itemSpacing = 12;
  const lb = box('Listen', 'pink', 52, 26); lb.appendChild(I(ic.headph, 'paper', 24)); bar.appendChild(lb);
  const bt = F('Text', 'VERTICAL'); add(bar, bt, true); bt.appendChild(T('Ascultă povestea', { st: 'ExtraBold', sz: 15 })); bt.appendChild(T('Citită cu voce · 7 min', { st: 'SemiBold', sz: 12, c: 'muted' }));
  const q = F('Q', 'HORIZONTAL', { fill: 'soft', r: 16, px: 12, py: 8 }); q.appendChild(T('3 întrebări', { st: 'ExtraBold', sz: 12 })); bar.appendChild(q);
  return s;
}

function productCard(row, p) {
  const [name, price, old, inStock, tone] = p;
  const card = F('Product Card', 'VERTICAL', { fill: 'paper', r: 22, px: 10, py: 10, gap: 8 }); add(row, card, true);
  if (!inStock) card.name = 'Product Card · Stoc epuizat';
  const cv = box('Cover', TONE[tone][0], 150, 16, 110); add(card, cv, true); cv.appendChild(I(ic.book, TONE[tone][1], 38));
  if (!inStock) cv.opacity = 0.5;
  if (old) { const b = F('Sale', 'HORIZONTAL', { fill: 'pink', r: 8, px: 6, py: 3 }); b.appendChild(T('-17%', { st: 'ExtraBold', sz: 11, c: 'paper' })); cv.appendChild(b); b.layoutPositioning = 'ABSOLUTE'; b.x = 8; b.y = 8; }
  const nm = T(name, { st: 'Bold', sz: 14, lh: 125 }); nm.textAutoResize = 'NONE'; nm.textTruncation = 'ENDING'; nm.maxLines = 2; card.appendChild(nm); nm.resize(150, 36); nm.layoutSizingHorizontal = 'FILL';
  const pr = F('Price Row', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(card, pr, true);
  const pc = F('Price', 'VERTICAL'); pr.appendChild(pc);
  if (inStock) { pc.appendChild(T(price, { f: 'Baloo 2', st: 'ExtraBold', sz: 17, c: 'pink-text' })); if (old) { const o = T(old, { st: 'SemiBold', sz: 12, c: 'muted' }); o.textDecoration = 'STRIKETHROUGH'; pc.appendChild(o); } }
  else { pc.appendChild(T(price, { f: 'Baloo 2', st: 'ExtraBold', sz: 17, c: 'muted' })); pc.appendChild(T('Stoc epuizat', { st: 'ExtraBold', sz: 12, c: 'pink-text' })); }
  const ab = box('Add', inStock ? 'pink' : 'soft', 36, 18); ab.appendChild(I(ic.plus, inStock ? 'paper' : 'muted', 18)); pr.appendChild(ab);
}

function buildShop(x, y) {
  const s = screen('Shop Kids', x, y, false); const c = body(s, 18, false);
  const cart = iconBtn('cart', 'pink', 'Coș');
  topBar(c, 'Shop Kids', [cart]);
  const intro = F('Intro', 'HORIZONTAL', { fill: 'pink-soft', r: 20, px: 14, py: 14, gap: 12, align: 'CENTER' }); add(c, intro, true);
  const ib = box('i', 'paper', 40, 14); ib.appendChild(I(ic.book, 'pink-text', 20)); intro.appendChild(ib);
  const it = F('t', 'VERTICAL', { gap: 2 }); add(intro, it, true); it.appendChild(T('Cărți pentru copii', { f: 'Baloo 2', st: 'ExtraBold', sz: 17 })); add(it, T('Selecție din Eldad Shop · livrare prin eldadshop.ro', { st: 'SemiBold', sz: 12, c: 'muted', wrap: true }), true);
  chips(c, ['Toate', 'Reduceri', 'Povești', 'Biografii']);
  const g = F('Grid', 'VERTICAL', { gap: 12 }); add(c, g, true);
  for (let r = 0; r < PRODUCTS.length / 2; r++) { const row = F('Row', 'HORIZONTAL', { gap: 12 }); add(g, row, true); productCard(row, PRODUCTS[r * 2]); productCard(row, PRODUCTS[r * 2 + 1]); }
  const note = F('Note', 'HORIZONTAL', { fill: 'soft', r: 16, px: 14, py: 12, gap: 10, align: 'CENTER' }); add(c, note, true); note.appendChild(I(ic.lock, 'muted', 16)); add(note, T('„+” deschide produsul pe eldadshop.ro. Plata și livrarea se fac acolo.', { st: 'SemiBold', sz: 12, c: 'muted', wrap: true, lh: 140 }), true);
  btnS(c, 'Vezi tot magazinul');
  return s;
}

function buildEventDetail(x, y) {
  const s = screen('Eveniment · Detaliu', x, y, false); const c = body(s, 18, false);
  topBar(c, 'Eveniment', [iconBtn('heart', 'pink', 'Salvează')]);
  const art = box('Event Art', 'yellow-soft', 350, 28, 170); add(c, art, true); art.appendChild(I(ic.star, 'yellowD', 72));
  const st = F('Status', 'HORIZONTAL', { gap: 8 }); c.appendChild(st);
  const a = F('Open', 'HORIZONTAL', { fill: 'pink-soft', r: 10, px: 10, py: 4 }); a.appendChild(T('Înscrieri deschise', { st: 'ExtraBold', sz: 12, c: 'pink-text' })); st.appendChild(a);
  const b = F('Type', 'HORIZONTAL', { fill: 'soft', r: 10, px: 10, py: 4 }); b.appendChild(T('Eveniment copii', { st: 'ExtraBold', sz: 12 })); st.appendChild(b);
  add(c, T('Zi de bucurie Eldad Kids', { f: 'Baloo 2', st: 'ExtraBold', sz: 30, wrap: true, lh: 105 }), true);
  add(c, T('O zi cu jocuri, muzică, povești și activități prin care cei mici descoperă credința într-un mod cald și memorabil.', { st: 'SemiBold', sz: 15, c: 'muted', wrap: true, lh: 150 }), true);
  const facts = F('Facts', 'VERTICAL', { fill: 'paper', r: 22, py: 4 }); add(c, facts, true);
  [['cal', '24 octombrie 2026 · 11:00'], ['pin', 'Centrul Eldad, Câmpulung Moldovenesc'], ['users', '4–12 ani'], ['star', '18 din 80 de locuri disponibile']].forEach(([k, t], i, arr) => {
    const r = F('Fact', 'HORIZONTAL', { px: 14, py: 11, gap: 12, align: 'CENTER' }); add(facts, r, true); if (i < arr.length - 1) divider(r);
    const bx = box('i', 'soft', 34, 11); bx.appendChild(I(ic[k], 'ink', 17)); r.appendChild(bx); add(r, T(t, { st: 'Bold', sz: 14, wrap: true }), true);
  });
  // locuri: bară
  const seats = F('Seats', 'VERTICAL', { gap: 6 }); add(c, seats, true);
  const sb = figma.createFrame(); sb.name = 'Seats Bar'; sb.resize(350, 8); sb.cornerRadius = 4; sb.fills = [P('soft')]; const sf = figma.createRectangle(); sf.resize(271, 8); sf.cornerRadius = 4; sf.fills = [P('yellow')]; sb.appendChild(sf); seats.appendChild(sb); sb.layoutSizingHorizontal = 'FILL';
  seats.appendChild(T('62 de copii înscriși · se umple repede', { st: 'Bold', sz: 12, c: 'muted' }));
  sec(c, 'Ce vor face copiii');
  const hl = F('Highlights', 'VERTICAL', { gap: 10 }); add(c, hl, true);
  ['Jocuri și activități de grup', 'Povești biblice explicate pe înțelesul copiilor', 'Muzică și momente interactive'].forEach(h => { const r = F('Highlight', 'HORIZONTAL', { gap: 10, align: 'CENTER' }); add(hl, r, true); const bx = box('ok', 'yellow-soft', 26, 13); bx.appendChild(I(ic.check, 'yellowD', 15)); r.appendChild(bx); add(r, T(h, { st: 'SemiBold', sz: 15, wrap: true }), true); });
  sec(c, 'Program');
  const pg = F('Schedule', 'VERTICAL', { fill: 'paper', r: 22, px: 14, py: 6 }); add(c, pg, true);
  [['11:00', 'Primire & jocuri', 'Intrare, acomodare și activități scurte de grup.'], ['12:00', 'Povestea zilei', 'Moment biblic explicat într-un limbaj potrivit copiilor.'], ['13:00', 'Muzică & activități', 'Cântece, jocuri și atelier creativ.']].forEach(([h, t, d], i, arr) => {
    const r = F('Slot', 'HORIZONTAL', { py: 10, gap: 12 }); add(pg, r, true); if (i < arr.length - 1) divider(r);
    const hb = F('Time', 'HORIZONTAL', { fill: 'yellow-soft', r: 10, px: 8, py: 4 }); hb.appendChild(T(h, { st: 'ExtraBold', sz: 12 })); r.appendChild(hb);
    const tx = F('t', 'VERTICAL', { gap: 2 }); add(r, tx, true); tx.appendChild(T(t, { st: 'ExtraBold', sz: 15 })); add(tx, T(d, { st: 'SemiBold', sz: 13, c: 'muted', wrap: true }), true);
  });
  const pn = F('Parent Note', 'HORIZONTAL', { fill: 'cyan-soft', r: 18, px: 14, py: 12, gap: 10 }); add(c, pn, true); pn.appendChild(I(ic.shield, 'cyanD', 20));
  add(pn, T('Participarea copilului se face prin părinte sau tutore. Detaliile finale despre program și preluare vor fi comunicate înainte de eveniment.', { st: 'SemiBold', sz: 13, wrap: true, lh: 145 }), true);
  const bar = bottomBar(s); btnP(bar, 'Înscrie copilul');
  return s;
}

// ---------- 4. Ecrane noi ----------
const NEW_X = 480, NEW_Y = 5200; let newIdx = 0;
function nextPos() { const p = [NEW_X + newIdx * 470, NEW_Y]; newIdx++; return p; }

function onboarding(name, idx, title, sub, bubbles) {
  const [x, y] = nextPos(); const w = screen(name, x, y); w.paddingLeft = w.paddingRight = 20; w.paddingTop = 58; w.paddingBottom = 34; w.counterAxisAlignItems = 'CENTER'; w.itemSpacing = 18;
  const top = F('Top', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(w, top, true); top.appendChild(iconBtn('back', 'ink', 'Înapoi')); top.appendChild(T('Explorează fără cont', { st: 'ExtraBold', sz: 14, c: 'pink-text' }));
  spacer(w); w.appendChild(logo(180));
  const art = F('Illustration', 'HORIZONTAL', { gap: 14, align: 'CENTER', justify: 'CENTER' }); w.appendChild(art);
  bubbles.forEach(([t, k, s, rot]) => { const b = box('Bubble ' + k, TONE[t][0], s, s / 3); b.appendChild(I(ic[k], TONE[t][1], s * 0.45)); b.rotation = rot; art.appendChild(b); });
  const cp = F('Copy', 'VERTICAL', { gap: 8 }); add(w, cp, true);
  add(cp, T(title, { f: 'Baloo 2', st: 'ExtraBold', sz: 30, wrap: true, center: true, lh: 105 }), true);
  add(cp, T(sub, { st: 'SemiBold', sz: 16, c: 'muted', wrap: true, center: true, lh: 140 }), true);
  const dots = F('Pager', 'HORIZONTAL', { gap: 6, align: 'CENTER' }); [0, 1, 2].forEach(i => { const r = figma.createRectangle(); r.resize(i === idx ? 24 : 8, 8); r.cornerRadius = 4; r.fills = [P(i === idx ? 'pink' : 'border')]; dots.appendChild(r); }); w.appendChild(dots);
  spacer(w);
  const ac = F('Actions', 'VERTICAL', { gap: 12 }); add(w, ac, true);
  btnP(ac, idx === 2 ? 'Creează cont de părinte' : 'Mai departe'); btnS(ac, 'Am deja cont');
}

function errorBanner(msg) { const b = F('Error Banner', 'HORIZONTAL', { fill: 'pink-soft', r: 16, px: 14, py: 12, gap: 10, align: 'CENTER' }); b.appendChild(I(ic.alert, 'pink-text', 20)); const t = T(msg, { st: 'Bold', sz: 14, c: 'pink-text', wrap: true }); b.appendChild(t); t.layoutSizingHorizontal = 'FILL'; return b; }

async function loginError() {
  const src = await figma.getNodeByIdAsync(ID.login); const s = src.clone(); s.name = 'Login · eroare'; const [x, y] = nextPos(); s.x = x; s.y = y;
  const form = s.findOne(n => n.name === 'Form'); const idx = s.children.indexOf(form);
  const b = errorBanner('Email sau parolă greșită. Mai încearcă o dată.'); s.insertChild(idx, b); b.layoutSizingHorizontal = 'FILL';
  const inputs = form.findAll(n => n.type === 'INSTANCE' && n.name === 'Input Field');
  inputs.forEach(markFieldError); if (inputs[1]) form.insertChild(form.children.indexOf(inputs[1]) + 1, errorText('Verifică parola și încearcă din nou.'));
}
async function registerErrors() {
  const src = await figma.getNodeByIdAsync(ID.register); const s = src.clone(); s.name = 'Register · erori'; const [x, y] = nextPos(); s.x = x; s.y = y;
  const form = s.findOne(n => n.name === 'Form');
  const inputs = form.findAll(n => n.type === 'INSTANCE' && n.name === 'Input Field');
  if (inputs[1]) { inputs[1].setProperties({ [K.iT]: 'daniel@exemplu' }); markFieldError(inputs[1]); form.insertChild(form.children.indexOf(inputs[1]) + 1, errorText('Adresa de email nu pare corectă.')); }
  if (inputs[2]) { inputs[2].setProperties({ [K.iT]: '••••' }); markFieldError(inputs[2]); form.insertChild(form.children.indexOf(inputs[2]) + 1, errorText('Parola are nevoie de cel puțin 8 caractere.')); }
  const cons = s.findOne(n => n.name === 'Consents'); const first = cons && cons.children[0];
  if (first) { const bx = first.findOne(n => n.name === 'Box'); bx.children.forEach(ch => ch.remove()); bx.fills = [P('paper')]; bx.strokes = [P('pink-text')]; bx.strokeWeight = 2; bx.strokeAlign = 'INSIDE'; cons.insertChild(1, errorText('Confirmă că ești părinte sau tutore ca să continui.')); }
}
function forgotPassword() {
  const [x, y] = nextPos(); const s = screen('Resetare parolă', x, y); s.paddingLeft = s.paddingRight = 20; s.paddingTop = 58; s.paddingBottom = 34; s.itemSpacing = 24;
  const tb = F('Top Bar', 'HORIZONTAL', { align: 'CENTER', justify: 'SPACE_BETWEEN' }); add(s, tb, true); tb.appendChild(iconBtn('back', 'ink', 'Înapoi')); tb.appendChild(logo(102)); tb.appendChild(fixedSpace(44, 44));
  const ib = box('Icon', 'pink-soft', 64, 22); ib.appendChild(I(ic.lock, 'pink-text', 30)); s.appendChild(ib);
  titleBlock(s, 'Ai uitat parola?', 'Scrie emailul contului de părinte și îți trimitem un link ca să alegi o parolă nouă.');
  const f = F('Form', 'VERTICAL', { gap: 12 }); add(s, f, true); input(f, 'Email', 'nume@exemplu.ro');
  spacer(s); btnP(s, 'Trimite linkul');
  const r = F('Bottom', 'HORIZONTAL', { justify: 'CENTER' }); add(s, r, true); r.appendChild(T('Mi-am amintit · Înapoi la login', { st: 'ExtraBold', sz: 15, c: 'pink-text' }));
}
function linkSent() {
  const [x, y] = nextPos(); const s = screen('Link trimis', x, y); s.paddingLeft = s.paddingRight = 20; s.paddingTop = 58; s.paddingBottom = 34; s.itemSpacing = 20; s.counterAxisAlignItems = 'CENTER';
  spacer(s); const ib = box('Icon', 'cyan-soft', 96, 48); ib.appendChild(I(ic.mail, 'cyanD', 44)); s.appendChild(ib);
  titleBlock(s, 'Verifică emailul', 'Ți-am trimis un link la daniel@exemplu.ro. Deschide-l de pe acest telefon ca să alegi o parolă nouă.', true);
  const tip = F('Tip', 'HORIZONTAL', { fill: 'soft', r: 16, px: 14, py: 12, gap: 10, align: 'CENTER' }); add(s, tip, true); tip.appendChild(I(ic.alert, 'muted', 18)); add(tip, T('Nu îl găsești? Verifică și folderul Spam.', { st: 'SemiBold', sz: 13, c: 'muted', wrap: true }), true);
  spacer(s); const a = F('Actions', 'VERTICAL', { gap: 12 }); add(s, a, true); btnP(a, 'Deschide aplicația de email'); btnS(a, 'Retrimite linkul (0:45)');
}
function homeLoading() {
  const [x, y] = nextPos(); const s = screen('Home · se încarcă', x, y); const c = body(s, 22);
  const sk = (p, w, h, r = 12, fill) => { const b = figma.createRectangle(); b.name = 'Skeleton'; b.resize(w, h); b.cornerRadius = r; b.fills = [P('soft')]; p.appendChild(b); if (fill) b.layoutSizingHorizontal = 'FILL'; return b; };
  const top = F('Top Bar', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(c, top, true); top.appendChild(logo(96)); const tr = F('r', 'HORIZONTAL', { gap: 10 }); sk(tr, 44, 44, 22); sk(tr, 44, 44, 22); top.appendChild(tr);
  const g = F('Greeting', 'VERTICAL', { gap: 8 }); add(c, g, true); sk(g, 120, 14, 7); sk(g, 220, 28, 10);
  sk(c, 350, 52, 18, true); sk(c, 350, 120, 26, true); sk(c, 350, 76, 22, true);
  const grid = F('Grid', 'VERTICAL', { gap: 12 }); add(c, grid, true);
  for (let r = 0; r < 2; r++) { const row = F('Row', 'HORIZONTAL', { gap: 12 }); add(grid, row, true); sk(row, 169, 112, 22, true); sk(row, 169, 112, 22, true); }
  const note = T('Schelet de încărcare: blocurile au efect „shimmer” de 1,2 s.', { st: 'SemiBold', sz: 12, c: 'muted' }); add(c, note);
  tab(s, 'Acasă');
}
function searchScreen() {
  const [x, y] = nextPos(); const s = screen('Căutare', x, y); const c = body(s, 18);
  const row = F('Search Row', 'HORIZONTAL', { gap: 12, align: 'CENTER' }); add(c, row, true);
  const f = F('Search Field', 'HORIZONTAL', { fill: 'paper', r: 18, px: 14, py: 13, gap: 10, align: 'CENTER', stroke: 'pink', sw: 2 }); add(row, f, true);
  f.appendChild(I(ic.search, 'ink', 20)); add(f, T('Goliat', { st: 'Bold', sz: 15 }), true); const cl = box('Clear', 'soft', 24, 12); cl.appendChild(I(ic.x, 'muted', 14)); f.appendChild(cl);
  row.appendChild(T('Anulează', { st: 'ExtraBold', sz: 15, c: 'pink-text' }));
  chips(c, ['Toate', 'Povești', 'Muzică', 'Desene', 'Shop']);
  sec(c, 'Povești · 1');
  listRow(c, { title: 'David și uriașul Goliat', meta: 'Curaj · 7–8 min · 6–10 ani', tone: 'violet', icon: 'book' });
  sec(c, 'Muzică · 0');
  const em = F('Empty', 'HORIZONTAL', { fill: 'soft', r: 16, px: 14, py: 12, gap: 10, align: 'CENTER' }); add(c, em, true); em.appendChild(I(ic.music, 'muted', 18)); add(em, T('Niciun cântec nu se potrivește cu „Goliat”.', { st: 'SemiBold', sz: 13, c: 'muted', wrap: true }), true);
  sec(c, 'Căutări recente', 'Șterge');
  const rc = F('Recent', 'HORIZONTAL', { gap: 8 }); add(c, rc, true); ['Alo, Alo', 'Zacheu', 'Clubul Curajului'].forEach(t => { const x2 = F('Chip', 'HORIZONTAL', { fill: 'paper', r: 18, px: 12, py: 8, gap: 6, align: 'CENTER', stroke: 'border', sw: 1 }); x2.appendChild(I(ic.clock, 'muted', 14)); x2.appendChild(T(t, { st: 'Bold', sz: 13 })); rc.appendChild(x2); });
  tab(s, 'Acasă');
}
function shopError() {
  const [x, y] = nextPos(); const s = screen('Shop · eroare', x, y); const c = body(s, 20);
  topBar(c, 'Shop Kids', [iconBtn('cart', 'pink', 'Coș')]); spacer(c);
  const ib = box('Icon', 'soft', 96, 48); ib.appendChild(I(ic.wifi, 'muted', 44)); c.appendChild(ib); c.counterAxisAlignItems = 'CENTER';
  titleBlock(c, 'Nu am putut încărca produsele', 'Verifică conexiunea la internet sau deschide magazinul direct în browser.', true);
  spacer(c); const a = F('Actions', 'VERTICAL', { gap: 12 }); add(c, a, true); btnP(a, 'Reîncearcă'); btnS(a, 'Deschide eldadshop.ro');
}
async function logoutDialog() {
  const src = await figma.getNodeByIdAsync(ID.cont); const s = src.clone(); s.name = 'Cont · Ieși din cont'; const [x, y] = nextPos(); s.x = x; s.y = y;
  const scrim = figma.createRectangle(); scrim.name = 'Scrim'; s.appendChild(scrim); scrim.layoutPositioning = 'ABSOLUTE'; scrim.resize(390, VH); scrim.x = 0; scrim.y = 0; scrim.fills = [{ type: 'SOLID', color: hx(HEX.ink), opacity: 0.55 }];
  const d = F('Dialog', 'VERTICAL', { fill: 'paper', r: 28, px: 22, py: 24, gap: 14, align: 'CENTER' }); s.appendChild(d); d.layoutPositioning = 'ABSOLUTE'; d.counterAxisSizingMode = 'FIXED'; d.resize(330, 100); d.primaryAxisSizingMode = 'AUTO';
  const ib = box('Icon', 'pink-soft', 56, 28); ib.appendChild(I(ic.lock, 'pink-text', 26)); d.appendChild(ib);
  add(d, T('Ieși din cont?', { f: 'Baloo 2', st: 'ExtraBold', sz: 24, center: true, wrap: true }), true);
  add(d, T('Favoritele și înscrierile rămân salvate. Poți reveni oricând cu emailul și parola.', { st: 'SemiBold', sz: 14, c: 'muted', center: true, wrap: true, lh: 145 }), true);
  const a = F('Actions', 'VERTICAL', { gap: 10 }); add(d, a, true);
  const danger = F('Danger Button', 'HORIZONTAL', { fill: 'pink-soft', r: 26, align: 'CENTER', justify: 'CENTER' }); danger.primaryAxisSizingMode = 'FIXED'; danger.counterAxisSizingMode = 'FIXED'; danger.resize(286, 52); add(a, danger, true); danger.appendChild(T('Ieși din cont', { st: 'ExtraBold', sz: 16, c: 'pink-text' }));
  btnS(a, 'Anulează');
  d.x = 30; d.y = (VH - d.height) / 2;
}
function favorites() {
  const [x, y] = nextPos(); const s = screen('Favorite · gol', x, y); const c = body(s, 20);
  topBar(c, 'Favorite');
  const seg = F('Segmented', 'HORIZONTAL', { fill: 'soft', r: 16, px: 4, py: 4, gap: 4 }); add(c, seg, true);
  ['Toate', 'Cântece', 'Povești', 'Desene'].forEach((l, i) => { const t = F('Seg', 'HORIZONTAL', { fill: i ? null : 'paper', r: 12, py: 9, align: 'CENTER', justify: 'CENTER' }); add(seg, t, true); t.appendChild(T(l, { st: i ? 'Bold' : 'ExtraBold', sz: 13, c: i ? 'muted' : 'ink' })); });
  spacer(c); c.counterAxisAlignItems = 'CENTER';
  const ib = box('Icon', 'pink-soft', 104, 52); ib.appendChild(I(ic.heart, 'pink', 48)); c.appendChild(ib);
  titleBlock(c, 'Încă nu ai favorite', 'Atinge ♥ la un cântec, o poveste sau un desen ca să-l găsești rapid aici.', true);
  const a = F('Actions', 'VERTICAL', { gap: 10 }); add(c, a, true); btnP(a, 'Explorează muzica');
  spacer(c); tab(s, 'Cont');
}
function enrollConfirmed() {
  const [x, y] = nextPos(); const s = screen('Înscriere confirmată', x, y); s.paddingLeft = s.paddingRight = 20; s.paddingTop = 58; s.paddingBottom = 34; s.itemSpacing = 18; s.counterAxisAlignItems = 'CENTER';
  spacer(s); s.appendChild(successCircle(80));
  titleBlock(s, 'Te așteptăm pe 24 octombrie!', 'Am primit înscrierea lui Andrei. Detaliile finale despre program și preluare vor fi comunicate înainte de eveniment.', true);
  const sum = F('Summary', 'VERTICAL', { fill: 'paper', r: 22, py: 4 }); add(s, sum, true);
  [['cal', 'Sâmbătă, 24 oct · 11:00'], ['pin', 'Centrul Eldad, Câmpulung Moldovenesc'], ['user', 'Andrei Bran · 7 ani']].forEach(([k, t], i, arr) => { const r = F('Fact', 'HORIZONTAL', { px: 14, py: 10, gap: 12, align: 'CENTER' }); add(sum, r, true); if (i < arr.length - 1) divider(r); const bx = box('i', 'soft', 32, 10); bx.appendChild(I(ic[k], 'ink', 16)); r.appendChild(bx); add(r, T(t, { st: 'Bold', sz: 14, wrap: true }), true); });
  const cm = F('Community Hint', 'HORIZONTAL', { fill: 'violet-soft', r: 18, px: 14, py: 12, gap: 10, align: 'CENTER' }); add(s, cm, true); cm.appendChild(I(ic.users, 'violetD', 20)); add(cm, T('Anunțurile despre eveniment apar și în grupul WhatsApp al părinților.', { st: 'SemiBold', sz: 13, wrap: true, lh: 140 }), true); cm.appendChild(I(ic.chev, 'violetD', 18));
  spacer(s); const a = F('Actions', 'VERTICAL', { gap: 12 }); add(s, a, true); btnS(a, 'Adaugă în calendar'); btnP(a, 'Gata');
}
function aboutScreen() {
  const [x, y] = nextPos(); const s = screen('Despre', x, y, false); const c = body(s, 20, false);
  topBar(c, 'Despre'); c.counterAxisAlignItems = 'CENTER';
  c.appendChild(logo(220));
  const tg = F('Tagline', 'HORIZONTAL', { fill: 'pink-soft', r: 14, px: 12, py: 6 }); tg.appendChild(T('Credință · Bucurie · Aventură', { st: 'ExtraBold', sz: 13, c: 'pink-text' })); c.appendChild(tg);
  add(c, T('Conținut creștin pentru copii și familie, organizat într-o experiență digitală simplă și clară.', { f: 'Baloo 2', st: 'Bold', sz: 22, wrap: true, center: true, lh: 115 }), true);
  [['Credință pe înțelesul copiilor', 'Povești biblice, muzică și episoade prezentate într-un limbaj simplu, potrivit vârstei.', 'yellow', 'book'], ['Experiență pentru familie', 'Părintele poate înțelege rapid ce urmează să vadă sau să asculte copilul.', 'cyan', 'users'], ['Siguranță înainte de complexitate', 'Fără conturi publice, chat sau mecanici sociale pentru copii. Acțiunile importante rămân în zona adultului.', 'violet', 'shield']].forEach(([t, d, tone, k]) => {
    const card = F('Pillar', 'HORIZONTAL', { fill: TONE[tone][0], r: 22, px: 16, py: 16, gap: 14 }); add(c, card, true);
    const bx = box('i', 'paper', 44, 14); bx.appendChild(I(ic[k], TONE[tone][1], 22)); card.appendChild(bx);
    const tx = F('t', 'VERTICAL', { gap: 4 }); add(card, tx, true); add(tx, T(t, { f: 'Baloo 2', st: 'ExtraBold', sz: 18, wrap: true }), true); add(tx, T(d, { st: 'SemiBold', sz: 13, wrap: true, lh: 145 }), true);
  });
  const dk = F('Parents Card', 'VERTICAL', { fill: 'ink', r: 24, px: 20, py: 20, gap: 8 }); add(c, dk, true);
  dk.appendChild(T('FAMILIA RĂMÂNE ÎN CENTRU', { st: 'ExtraBold', sz: 11, c: 'pink-soft' }));
  add(dk, T('Copilul explorează. Părintele păstrează controlul.', { f: 'Baloo 2', st: 'ExtraBold', sz: 22, c: 'paper', wrap: true, lh: 110 }), true);
  sec(c, 'Patru lumi, aceeași identitate.');
  const g = F('Worlds', 'VERTICAL', { gap: 10 }); add(c, g, true);
  [[['Muzică', 'cyan', 'music'], ['Povești', 'yellow', 'book']], [['Desene', 'violet', 'tv'], ['Emisiuni', 'pink', 'play']]].forEach(row => { const r = F('Row', 'HORIZONTAL', { gap: 10 }); add(g, r, true); row.forEach(([l, tone, k]) => { const t = F('World', 'HORIZONTAL', { fill: TONE[tone][0], r: 18, px: 14, py: 14, gap: 10, align: 'CENTER' }); add(r, t, true); t.appendChild(I(ic[k], TONE[tone][1], 20, k === 'play')); t.appendChild(T(l, { f: 'Baloo 2', st: 'Bold', sz: 17 })); }); });
  btnS(c, 'Scrie-ne'); add(c, T('Eldad Kids · versiunea aplicației 1.0', { st: 'SemiBold', sz: 12, c: 'muted', center: true }), true);
}

// ---------- 5. Aranjare pe canvas ----------
const ROWS = [
  ['1 · CONT & COMUNITATE', ['01 Welcome', 'Onboarding 2 · Povești', 'Onboarding 3 · Comunitate', '02 Login', 'Login · eroare', 'Resetare parolă', 'Link trimis', '03 Register', 'Register · erori', '04 Cont creat · CTA Comunitate', '05 Home · CTA după login']],
  ['2 · EXPLORARE', ['Home', 'Home · se încarcă', 'Căutare', 'Muzică', 'Video', 'Player video', 'Povești', 'Poveste · Detaliu', 'Shop Kids', 'Shop · eroare']],
  ['3 · CONT, PĂRINȚI & EVENIMENTE', ['Cont', 'Cont · Ieși din cont', 'Favorite · gol', 'Comunitate părinți', 'Evenimente', 'Eveniment · Detaliu', 'Eveniment · Înscriere', 'Înscriere confirmată', 'Contact', 'Despre']],
];
function arrange() {
  const page = figma.currentPage;
  page.children.filter(n => n.type === 'TEXT' && (/^\d · /.test(n.characters) || n.characters === 'COMPONENTE')).forEach(n => n.remove());
  const frames = page.children.filter(n => n.type === 'FRAME');
  const byName = {}; frames.forEach(f => { (byName[f.name] = byName[f.name] || []).push(f); });
  let y = 0;
  for (const [label, names] of ROWS) {
    const lab = T(label, { f: 'Baloo 2', st: 'ExtraBold', sz: 32 }); lab.x = 480; lab.y = y - 90; page.appendChild(lab);
    let x = 480, maxH = 844;
    for (const n of names) { const list = byName[n]; if (!list) continue; const f = list.shift(); f.x = x; f.y = y; x += 470; maxH = Math.max(maxH, f.height); }
    y += maxH + 320;
  }
  // componente deasupra
  const comps = page.children.filter(n => n.type === 'COMPONENT' || n.type === 'COMPONENT_SET');
  let cx = 480; const cy = -1100;
  comps.forEach(cn => { cn.x = cx; cn.y = cy; cx += cn.width + 80; });
  const cl = T('COMPONENTE', { f: 'Baloo 2', st: 'ExtraBold', sz: 32 }); cl.x = 480; cl.y = cy - 90; page.appendChild(cl);
}


// ---------- Corecturi după prima rulare (v2) ----------
function screensOnPage() { const out = []; for (const n of figma.currentPage.children) { if (n.type === 'SECTION') out.push(...n.children); else out.push(n); } return out; }
async function loadFontsOf(t) { for (const seg of t.getStyledTextSegments(['fontName'])) await figma.loadFontAsync(seg.fontName); }
function frameByName(name) { return screensOnPage().find(n => n.type === 'FRAME' && n.name === name); }
async function fixAudioBar() {
  const s = frameByName('Poveste · Detaliu'); if (!s) throw new Error('nu găsesc „Poveste · Detaliu”');
  const bar = s.findOne(n => n.name === 'Audio Bar'); if (!bar) throw new Error('nu găsesc „Audio Bar”');
  bar.layoutMode = 'HORIZONTAL'; bar.layoutSizingHorizontal = 'FILL'; bar.counterAxisAlignItems = 'CENTER'; bar.itemSpacing = 12;
  const t = bar.findOne(n => n.name === 'Text' && n.parent === bar); if (t) t.layoutSizingHorizontal = 'FILL';
}
async function fixComponentsLabel() {
  const l = figma.currentPage.children.find(n => n.type === 'TEXT' && n.characters === 'COMPONENTE'); if (!l) return;
  const comps = figma.currentPage.children.filter(n => n.type === 'COMPONENT' || n.type === 'COMPONENT_SET');
  const top = Math.min(...comps.map(c => c.y)); l.y = top - 130;
}
async function fixFavoritesCopy() {
  const s = frameByName('Favorite · gol'); if (!s) return;
  const t = s.findOne(n => n.type === 'TEXT' && n.characters.indexOf('♥') >= 0); if (!t) return;
  await loadFontsOf(t); t.characters = 'Atinge inimioara de la un cântec, o poveste sau un desen ca să-l găsești rapid aici.';
}
async function fixOnboardingLogos() {
  for (const name of ['Onboarding 2 · Povești', 'Onboarding 3 · Comunitate']) {
    const s = frameByName(name); if (!s) continue;
    const lg = s.findOne(n => n.type === 'INSTANCE' && n.name === 'Brand/Logo'); if (lg) lg.resize(260, Math.round(260 / 2.12));
  }
}
async function fixGreeting() {
  for (const name of ['Home', '05 Home · CTA după login']) {
    const s = frameByName(name); if (!s) continue;
    for (const t of s.findAll(n => n.type === 'TEXT' && (n.characters === 'Salut, Maria! 👋' || n.characters === 'Salut, Maria!' || n.characters === 'Bună dimineața'))) {
      await loadFontsOf(t);
      if (t.characters === 'Bună dimineața') t.characters = 'Bună dimineața,';
      else t.characters = 'Daniel 👋';
    }
  }
}


// ---------- Coperți reale (v3) ----------
// Imaginile vin din code.js (ASSETS / ASSET_TITLES), generate de tools/build.py.
function norm(t) { return t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim(); }
async function applyCovers() {
  if (typeof ASSETS === 'undefined') throw new Error('lipsesc imaginile – rulează tools/build.py');
  const exact = {}, prefix = [];
  for (const [title, a] of Object.entries(ASSET_TITLES)) { if (title.startsWith('shop:')) prefix.push([norm(title.slice(5)), a]); else exact[norm(title)] = a; }
  const match = container => {
    for (const t of container.findAll(n => n.type === 'TEXT')) {
      const c = norm(t.characters); if (exact[c]) return exact[c];
      for (const [p, a] of prefix) if (c.startsWith(p)) return a;
    }
    return null;
  };
  const cache = {};
  const imageFor = key => cache[key] || (cache[key] = figma.createImage(figma.base64Decode(ASSETS[key])));
  const NAMES = ['Cover', 'Art', 'Thumb', 'Story Art', 'Event Art', 'Cover Art'];
  let applied = 0;
  for (const root of screensOnPage().filter(n => n.type === 'FRAME' || n.type === 'COMPONENT')) {
    for (const tgt of root.findAll(n => n.type === 'FRAME' && NAMES.indexOf(n.name) >= 0)) {
      const a = match(tgt.parent) || (tgt.parent.parent && tgt.parent.parent.type !== 'SECTION' && tgt.parent.parent.type !== 'PAGE' ? match(tgt.parent.parent) : null); if (!a || !ASSETS[a.key]) continue;
      const img = imageFor(a.key);
      const base = a.mode === 'FIT' ? tgt.fills.filter(f => f.type !== 'IMAGE') : [];
      tgt.fills = base.concat([{ type: 'IMAGE', imageHash: img.hash, scaleMode: a.mode }]);
      tgt.children.filter(c => c.name === 'icon').forEach(c => { c.visible = false; });
      applied++;
    }
  }
  if (!applied) throw new Error('nu am găsit nicio copertă de înlocuit');
  report.push('   ' + applied + ' coperți înlocuite');
}

async function fixRowLabels() {
  const page = figma.currentPage;
  const frames = page.children.filter(n => n.type === 'FRAME' && n.name !== 'Plugin report');
  const labels = page.children.filter(n => n.type === 'TEXT' && /^\d · /.test(n.characters));
  for (const l of labels) {
    // ecranele rândului: încep sub etichetă, în primii ~400 px
    const row = frames.filter(f => f.y > l.y - 200 && f.y < l.y + 400);
    if (!row.length) continue;
    l.y = Math.min(...row.map(f => f.y)) - 170;
  }
}

// Rândurile devin secțiuni Figma: numele lor rămân lizibile la orice zoom.
async function makeSections() {
  const page = figma.currentPage;
  const groups = ROWS.map(([label, names]) => [label, n => n.type === 'FRAME' && names.indexOf(n.name) >= 0]);
  groups.unshift(['Componente', n => n.type === 'COMPONENT' || n.type === 'COMPONENT_SET']);
  const PAD = 80, TOP = 160;
  let made = 0;
  for (const [label, test] of groups) {
    if (page.children.some(n => n.type === 'SECTION' && n.name === label)) continue; // deja făcut
    const items = page.children.filter(test); if (!items.length) continue;
    const minX = Math.min(...items.map(n => n.x)), minY = Math.min(...items.map(n => n.y));
    const maxX = Math.max(...items.map(n => n.x + n.width)), maxY = Math.max(...items.map(n => n.y + n.height));
    const sec = figma.createSection(); sec.name = label;
    sec.x = minX - PAD; sec.y = minY - TOP; sec.resizeWithoutConstraints(maxX - minX + PAD * 2, maxY - minY + TOP + PAD);
    sec.fills = [{ type: 'SOLID', color: hx('#f3f1ec') }];
    for (const n of items) { const ax = n.x, ay = n.y; sec.appendChild(n); n.x = ax - sec.x; n.y = ay - sec.y; }
    made++;
  }
  // vechile titluri text nu mai sunt necesare
  page.children.filter(n => n.type === 'TEXT' && (/^\d · /.test(n.characters) || n.characters === 'COMPONENTE')).forEach(n => n.remove());
  report.push('   ' + made + ' secțiuni create');
}

// ---------- Prototip (v4) ----------
const SHOP_URL = 'https://eldadshop.ro';
const WHATSAPP_URL = 'https://chat.whatsapp.com/'; // TODO: linkul real de invitație
const protoMissing = [];
const protoErrors = [];
let protoLinks = 0;
// Tranziții ca într-o aplicație de telefon:
// - ecranele principale (tab-uri) și ferestrele peste ecran: estompare scurtă;
// - ecranele deschise din alt ecran: „push” din dreapta. „Înapoi” face automat drumul invers.
const TAB_ROOTS = ['Home', 'Muzică', 'Desene', 'Video', 'Povești', 'Cont'];
const OVERLAYS = ['05 Home · CTA după login', 'Cont · Ieși din cont', 'Modul copil · Acasă', 'Modul copil · Pentru părinți', 'Modul copil · Pauză', 'Modul copil · Ascultă', 'Modul copil · Privește', 'Modul copil · Citește', 'Playlist · Temporizator'];
function transitionFor(dest) {
  if (dest.name === 'Player') return { type: 'MOVE_IN', direction: 'TOP', matchLayers: false, easing: { type: 'EASE_OUT' }, duration: 0.35 };
  if (TAB_ROOTS.indexOf(dest.name) >= 0 || OVERLAYS.indexOf(dest.name) >= 0) return { type: 'DISSOLVE', easing: { type: 'EASE_OUT' }, duration: 0.2 };
  return { type: 'PUSH', direction: 'LEFT', matchLayers: false, easing: { type: 'EASE_IN_AND_OUT' }, duration: 0.3 };
}
function navTo(dest) { return { type: 'NODE', destinationId: dest.id, navigation: 'NAVIGATE', transition: transitionFor(dest), preserveScrollPosition: false }; }
async function react(node, action) { await node.setReactionsAsync([{ trigger: { type: 'ON_CLICK' }, actions: [action] }]); protoLinks++; }
// găsește elementul apăsabil după textul lui (urcă până la buton / instanță / card)
function clickableByText(screen, text, exact = true) {
  const t = screen.findOne(n => n.type === 'TEXT' && (exact ? n.characters === text : n.characters.indexOf(text) >= 0));
  if (!t) return null;
  for (let n = t; n && n !== screen; n = n.parent) {
    if (n.type === 'INSTANCE' || /Button|CTA|Read|Danger|Chip|Login Link|Forgot|Bottom/.test(n.name)) return n;
  }
  return t;
}
async function link(screenName, finder, target) {
  const s = frameByName(screenName); if (!s) { protoMissing.push(screenName); return; }
  const nodes = typeof finder === 'string' ? [clickableByText(s, finder)] : finder(s);
  const action = target === 'BACK' ? { type: 'BACK' } : target.startsWith('http') ? { type: 'URL', url: target } : (frameByName(target) ? navTo(frameByName(target)) : null);
  if (!action) { protoMissing.push('→ ' + target); return; }
  if (action.type === 'NODE' && action.destinationId === s.id) return; // un ecran nu se leagă de el însuși
  for (const n of nodes.filter(Boolean)) {
    try { await react(n, action); }
    catch (e) { protoErrors.push(screenName + ' / ' + n.name + ' → ' + target + ': ' + String(e && e.message || e).slice(0, 90)); }
  }
  if (!nodes.filter(Boolean).length) protoMissing.push(screenName + ': ' + (typeof finder === 'string' ? finder : 'element'));
}
const byName = name => s => s.findAll(n => n.name === name);

async function buildPrototype() {
  // tab bar + mini player: legături în componentele principale → merg în toate ecranele
  const TAB_DEST = { 'Acasă': 'Home', 'Muzică': 'Muzică', 'Desene': 'Desene', 'Video': 'Video', 'Povești': 'Povești', 'Cont': 'Cont' };
  for (const v of SET.children) for (const t of v.children) {
    const label = t.name.replace('Tab ', ''); const d = frameByName(TAB_DEST[label]);
    if (d) try { await t.setReactionsAsync([{ trigger: { type: 'ON_CLICK' }, actions: [{ type: 'NODE', destinationId: d.id, navigation: 'NAVIGATE', transition: null, preserveScrollPosition: false }] }]); protoLinks++; } catch (e) { protoErrors.push('Tab ' + label + ': ' + String(e && e.message || e).slice(0, 90)); }
  }
  const mus = frameByName('Player') || frameByName('Muzică'); if (mus) try { await react(MP, navTo(mus)); } catch (e) { protoErrors.push('Mini Player: ' + String(e && e.message || e).slice(0, 90)); }
  // „Înapoi” peste tot
  for (const s of screensOnPage().filter(n => n.type === 'FRAME')) {
    const backs = s.findAll(n => n.name === 'Înapoi' || n.name === 'Back' || (n.parent && n.parent.name === 'Top Bar' && n.parent.children[0] === n && n.name === 'Btn'));
    for (const b of backs) try { await react(b, { type: 'BACK' }); } catch (e) { protoErrors.push(s.name + ' / Înapoi: ' + String(e && e.message || e).slice(0, 90)); }
  }
  // Cont & comunitate
  await link('01 Welcome', 'Creează cont de părinte', '03 Register');
  await link('01 Welcome', 'Am deja cont', '02 Login');
  await link('01 Welcome', 'Explorează fără cont', 'Home');
  await link('01 Welcome', byName('Pager'), 'Onboarding 2 · Povești');
  await link('Onboarding 2 · Povești', 'Mai departe', 'Onboarding 3 · Comunitate');
  await link('Onboarding 2 · Povești', 'Am deja cont', '02 Login');
  await link('Onboarding 2 · Povești', 'Explorează fără cont', 'Home');
  await link('Onboarding 3 · Comunitate', 'Creează cont de părinte', '03 Register');
  await link('Onboarding 3 · Comunitate', 'Am deja cont', '02 Login');
  await link('Onboarding 3 · Comunitate', 'Explorează fără cont', 'Home');
  await link('02 Login', 'Intră în cont', '05 Home · CTA după login');
  await link('02 Login', 'Continuă cu Google', '05 Home · CTA după login');
  await link('02 Login', 'Continuă cu Apple', '05 Home · CTA după login');
  await link('03 Register', 'Continuă cu Google', '04 Cont creat · CTA Comunitate');
  await link('03 Register', 'Continuă cu Apple', '04 Cont creat · CTA Comunitate');
  await link('02 Login', 'Ai uitat parola?', 'Resetare parolă');
  await link('02 Login', 'Nu ai cont? Creează unul', '03 Register');
  await link('Login · eroare', 'Intră în cont', '05 Home · CTA după login');
  await link('Login · eroare', 'Ai uitat parola?', 'Resetare parolă');
  await link('Resetare parolă', 'Trimite linkul', 'Link trimis');
  await link('Resetare parolă', 'Mi-am amintit · Înapoi la login', '02 Login');
  await link('Link trimis', 'Deschide aplicația de email', '02 Login');
  await link('03 Register', 'Creează contul', '04 Cont creat · CTA Comunitate');
  await link('03 Register', 'Ai deja cont? Intră', '02 Login');
  await link('Register · erori', 'Creează contul', '04 Cont creat · CTA Comunitate');
  await link('04 Cont creat · CTA Comunitate', 'Intră în grupul WhatsApp', 'Comunitate părinți');
  await link('04 Cont creat · CTA Comunitate', 'Mai târziu · mergi la aplicație', 'Home');
  await link('05 Home · CTA după login', 'Intră în grupul WhatsApp', 'Comunitate părinți');
  await link('05 Home · CTA după login', 'Nu acum', 'Home');
  await link('05 Home · CTA după login', byName('Scrim'), 'Home');
  // Explorare
  for (const h of ['Home']) {
    await link(h, byName('Search'), 'Căutare');
    await link(h, byName('Continue Listening'), frameByName('Player') ? 'Player' : 'Muzică');
    await link(h, byName('Community Banner'), 'Comunitate părinți');
    await link(h, byName('Tile Muzică'), 'Muzică');
    await link(h, byName('Tile Povești'), 'Povești');
    await link(h, byName('Tile Video'), 'Video');
    await link(h, byName('Tile Shop Kids'), 'Shop Kids');
    await link(h, byName('Song Card'), frameByName('Player') ? 'Player' : 'Muzică');
    await link(h, byName('Story of the Day'), 'Poveste · Detaliu');
    await link(h, byName('Video Card'), 'Player video');
    await link(h, byName('Event Row'), 'Eveniment · Detaliu');
    await link(h, byName('Product Mini'), 'Shop Kids');
    await link(h, byName('Avatar'), 'Cont');
  }
  await link('Căutare', 'Anulează', 'BACK');
  await link('Căutare', s => s.findAll(n => n.name === 'Row').slice(0, 1), 'Poveste · Detaliu');
  await link('Căutare', s => s.findAll(n => n.name === 'Row').slice(1, 2), 'Player video');
  await link('Căutare', s => s.findAll(n => n.name === 'Row').slice(2, 3), frameByName('Player') ? 'Player' : 'Muzică');
  await link('Căutare · fără rezultate', 'Anulează', 'BACK');
  await link('Contact', 'Trimite mesajul', 'BACK');
  await link('Contact', byName('FAQ Hint'), 'Despre');
  await link('Povești', byName('Caută'), 'Căutare');
  await link('Povești', byName('Story Row'), 'Poveste · Detaliu');
  await link('Povești', byName('Continue Reading'), 'Poveste · Detaliu');
  await link('Povești', 'Citește povestea', 'Poveste · Detaliu');
  await link('Povești', byName('Featured Story'), 'Poveste · Detaliu');
  await link('Povești', byName('Listen Button'), 'Poveste · Detaliu');
  await link('Video', byName('Caută'), 'Căutare');
  await link('Video', byName('Video Feature'), 'Player video');
  await link('Video', byName('Video Card'), 'Player video');
  await link('Video', byName('Watch'), 'Player video');
  await link('Player video', byName('Next Row'), 'Player video');
  await link('Video', byName('YouTube Card'), YT_CHANNEL);
  await link('Player video', byName('YouTube Pill'), YT_CHANNEL);
  await link('Player video', byName('Story Link'), 'Povești');
  await link('Muzică', byName('Search'), 'Căutare');
  await link('Poveste · Detaliu', byName('Story Card'), 'Poveste · Detaliu');
  await link('Shop Kids', byName('Add'), SHOP_URL);
  await link('Shop Kids', byName('Coș'), SHOP_URL + '/cos');
  await link('Shop Kids', 'Vezi tot magazinul', SHOP_URL);
  await link('Shop · eroare', 'Reîncearcă', 'Shop Kids');
  await link('Shop · eroare', 'Deschide eldadshop.ro', SHOP_URL);
  // Cont, părinți, evenimente
  await link('Cont', byName('Community Banner'), 'Comunitate părinți');
  await link('Cont', byName('Row Favorite'), 'Favorite · gol');
  await link('Cont', byName('Row Înscrierile mele'), frameByName('Înscrierile mele') ? 'Înscrierile mele' : 'Evenimente');
  await link('Cont', byName('Row Shop Kids'), 'Shop Kids');
  await link('Cont', byName('Row Evenimente & tabere'), 'Evenimente');
  await link('Cont', byName('Row Despre Eldad Kids'), 'Despre');
  await link('Cont', byName('Row Contact'), 'Contact');
  await link('Cont', byName('Row Ieși din cont'), 'Cont · Ieși din cont');
  await link('Cont · Ieși din cont', byName('Danger Button'), '01 Welcome');
  await link('Cont · Ieși din cont', 'Anulează', 'Cont');
  await link('Cont · Ieși din cont', byName('Scrim'), 'Cont');
  await link('Favorite · gol', 'Explorează muzica', 'Muzică');
  await link('Comunitate părinți', byName('CTA'), WHATSAPP_URL);
  await link('Evenimente', byName('Event Card'), 'Eveniment · Detaliu');
  await link('Evenimente', byName('Enroll'), 'Eveniment · Înscriere');
  await link('Shop Kids', byName('Featured Product'), SHOP_URL);
  await link('Eveniment · Detaliu', 'Înscrie copilul', 'Eveniment · Înscriere');
  await link('Eveniment · Înscriere', 'Trimite înscrierea', 'Înscriere confirmată');
  await link('Înscriere confirmată', 'Gata', frameByName('Înscrierile mele') ? 'Înscrierile mele' : 'Evenimente');
  await link('Link trimis', 'Ai greșit emailul? Schimbă-l', 'Resetare parolă');
  await link('Înscriere confirmată', byName('Community Hint'), 'Comunitate părinți');
  await link('Despre', 'Scrie-ne', 'Contact');
  // Playlisturi și descărcări
  if (frameByName('Playlist · La culcare')) {
    await link('Home', byName('Playlist Card La culcare'), 'Playlist · La culcare');
    await link('Muzică', byName('Playlist Card La culcare'), 'Playlist · La culcare');
    await link('Playlist · La culcare', byName('Sleep Timer'), 'Playlist · Temporizator');
    await link('Playlist · La culcare', byName('Download'), 'Descărcările mele');
    await link('Playlist · La culcare', byName('Download Card'), 'Descărcările mele');
    await link('Playlist · La culcare', byName('Play All'), frameByName('Player') ? 'Player' : 'Muzică');
    await link('Playlist · Temporizator', s => s.findAll(n => n.name.indexOf('Timer ') === 0 || n.name === 'Scrim'), 'BACK');
    await link('Cont', byName('Row Descărcările mele'), 'Descărcările mele');
  }
  // Player pe tot ecranul
  if (frameByName('Player')) {
    await link('Muzică', s => s.findAll(n => n.type === 'INSTANCE' && n.parent && n.parent.name === 'Songs'), 'Player');
    await link('Muzică', byName('Play All'), 'Player');
    await link('Muzică', byName('Shuffle'), 'Player');
    await link('Player', byName('Queue'), 'BACK');
    await link('Player', byName('Up Next'), 'BACK');
  }
  // Eveniment plin
  if (frameByName('Listă de așteptare')) {
    await link('Eveniment · Plin', 'Intră pe listă', 'Listă de așteptare');
    await link('Listă de așteptare', 'Gata', frameByName('Înscrierile mele') ? 'Înscrierile mele' : 'Evenimente');
    await link('Listă de așteptare', 'Vezi alte evenimente', 'Evenimente');
  }
  // Fără internet
  if (frameByName('Fără internet')) {
    await link('Home · offline', byName('Offline Banner'), 'Descărcările mele');
    await link('Fără internet', 'Reîncearcă', 'Video');
    await link('Fără internet', 'Mergi la Descărcări', 'Descărcările mele');
    await link('Fără internet', byName('Offline Row'), frameByName('Player') ? 'Player' : 'Muzică');
  }
  // Ecranele din Cont
  if (frameByName('Setări')) {
    await link('Cont', byName('Row Siguranță & confidențialitate'), 'Siguranță & confidențialitate');
    await link('Cont', byName('Row Setări'), 'Setări');
    await link('Cont', byName('Gear'), 'Setări');
    await link('Cont', byName('Profile'), 'Editare profil');
    await link('Home', byName('Notificări'), 'Notificări');
    await link('Siguranță & confidențialitate', byName('Setting Modul copil'), 'Modul copil · Setare');
    await link('Înscrierile mele', byName('Enrollment Card'), 'Eveniment · Detaliu');
    await link('Înscrierile mele', 'Vezi alte evenimente', 'Evenimente');
    await link('Notificări', byName('Notif Eveniment'), 'Eveniment · Detaliu');
    await link('Notificări', byName('Notif Video'), 'Player video');
    await link('Notificări', byName('Notif Shop'), 'Shop Kids');
    await link('Notificări', byName('Notif Comunitate'), 'Comunitate părinți');
    await link('Notificări', byName('Notif Settings'), 'Setări');
    await link('Editare profil', 'Salvează modificările', 'BACK');
  }
  // Modul copil
  if (frameByName('Modul copil · Acasă')) {
    await link('Cont', byName('Row Modul copil'), 'Modul copil · Setare');
    await link('Modul copil · Setare', 'Pornește modul copil', 'Modul copil · Acasă');
    await link('Modul copil · Acasă', byName('Parent Lock'), 'Modul copil · Pentru părinți');
    await link('Modul copil · Acasă', byName('Time Left'), 'Modul copil · Pauză');
    await link('Modul copil · Pentru părinți', byName('Answer 12'), 'Cont');
    await link('Modul copil · Pentru părinți', 'Înapoi la modul copil', 'Modul copil · Acasă');
    await link('Modul copil · Pauză', byName('Parent Extend'), 'Modul copil · Pentru părinți');
    const KS = ['Modul copil · Acasă', 'Modul copil · Ascultă', 'Modul copil · Privește', 'Modul copil · Citește']; // Video copil: ecran complet, fără bară și timp
    const KT = { 'Acasă': 'Modul copil · Acasă', 'Ascultă': 'Modul copil · Ascultă', 'Privește': 'Modul copil · Privește', 'Citește': 'Modul copil · Citește' };
    for (const k of KS) {
      if (!frameByName(k)) continue;
      for (const t in KT) await link(k, byName('Kid Tab ' + t), KT[t]);
      await link(k, byName('Parent Lock'), 'Modul copil · Pentru părinți');
      await link(k, byName('Time Left'), 'Modul copil · Pauză');
    }
    await link('Modul copil · Acasă', byName('Kid Tile Ascultă'), 'Modul copil · Ascultă');
    await link('Modul copil · Acasă', byName('Kid Tile Privește'), 'Modul copil · Privește');
    await link('Modul copil · Acasă', byName('Kid Tile Citește'), 'Modul copil · Citește');
    await link('Modul copil · Acasă', byName('Kid Recent Song'), 'Modul copil · Ascultă');
    await link('Modul copil · Acasă', byName('Kid Recent Video'), 'Modul copil · Video');
    await link('Modul copil · Privește', byName('Kid Video Card'), 'Modul copil · Video');
    await link('Modul copil · Video', byName('Parent Lock'), 'Modul copil · Pentru părinți');
  }
  // punctele de start
  const w = frameByName('01 Welcome'), h = frameByName('Home');
  const starts = []; if (w) starts.push({ nodeId: w.id, name: 'Eldad Kids · de la început' }); if (h) starts.push({ nodeId: h.id, name: 'Eldad Kids · Acasă' }); const ep = frameByName('Episod · Detaliu'); if (ep) starts.push({ nodeId: ep.id, name: 'Eldad Kids · Episod (emisiuni)' });
  if (frameByName(bookName(1))) await linkBookMode();
  await linkEpisode();
  await linkGames();
  if (frameByName(turnName(0, 0))) await linkPageTurns();
  figma.currentPage.flowStartingPoints = starts;
  report.push('   ' + protoLinks + ' legături, ' + starts.length + ' puncte de start');
  if (protoMissing.length) report.push('   negăsite: ' + protoMissing.slice(0, 6).join('; ').slice(0, 160));
  protoErrors.slice(0, 8).forEach(e => report.push('   ! ' + e));
  if (protoErrors.length > 8) report.push('   ! … încă ' + (protoErrors.length - 8) + ' erori');
}

// Barele de jos rămân fixe când pagina lungă se derulează
async function fixedBars() {
  let n = 0;
  for (const s of screensOnPage().filter(f => f.type === 'FRAME' && f.layoutMode === 'VERTICAL')) {
    s.overflowDirection = 'VERTICAL';
    if (s.height <= VH || s.numberOfFixedChildren > 0) continue;
    const kids = s.children; const fixed = [];
    for (let i = kids.length - 1; i >= 0; i--) {
      const k = kids[i];
      const isBar = k.type === 'INSTANCE' || ['Mini Player Dock', 'Audio Bar', 'Audio Dock', 'Action Bar', 'Kid Tab Bar'].indexOf(k.name) >= 0;
      if (!isBar) break; fixed.unshift(k);
    }
    if (!fixed.length) continue;
    const total = fixed.reduce((a, k) => a + k.height, 0);
    const content = s.children.find(k => k.name === 'Content'); if (content) content.paddingBottom = (content.paddingBottom || 0) + total;
    let y = VH - total;
    for (const k of fixed) { const h = k.height; k.layoutPositioning = 'ABSOLUTE'; k.x = 0; k.y = y; k.resize(390, h); y += h; }
    s.numberOfFixedChildren = fixed.length; n++;
  }
  report.push('   ' + n + ' pagini lungi cu bare fixe');
}

// Spațiu mai mare între secțiuni, ca etichetele să nu stea pe secțiunea de deasupra
async function spaceSections() {
  const secs = figma.currentPage.children.filter(n => n.type === 'SECTION').sort((a, b) => a.y - b.y);
  for (let i = 1; i < secs.length; i++) { const prev = secs[i - 1]; const min = prev.y + prev.height + 320; if (secs[i].y < min) secs[i].y = min; }
}

// Ecranul „Home” apărea decolorat: găsește și repară opacitatea / straturile care îl acoperă.
async function repairHomeOpacity() {
  const found = [];
  for (const name of ['Home']) {
    const s = frameByName(name); if (!s) { found.push(name + ': negăsit'); continue; }
    if (s.opacity < 1) { found.push(name + ' opacitate ' + s.opacity); s.opacity = 1; }
    for (const n of s.findAll(() => true)) {
      if ('opacity' in n && n.opacity < 1 && n.name !== 'Cover') { found.push(n.name + ' opacitate ' + Math.round(n.opacity * 100) + '%'); n.opacity = 1; }
      if (n.name === 'Scrim') { found.push('Scrim șters'); n.remove(); }
    }
    for (const k of s.children) if (k.type !== 'INSTANCE' && k.name !== 'Content' && k.name !== 'Mini Player Dock') found.push('strat în plus: ' + k.name + ' (' + k.type + ')');
    if ('placeholder' in s && s.placeholder) { s.placeholder = false; found.push('placeholder oprit'); }
    for (const n of s.findAll(n => 'placeholder' in n && n.placeholder)) { n.placeholder = false; found.push('placeholder oprit pe ' + n.name); }
  }
  report.push('   ' + (found.length ? found.slice(0, 6).join('; ').slice(0, 160) : 'nicio opacitate găsită pe Home'));
}

// ---------- Video (v5): conținutul real de pe site (site/src/data/songs.ts) ----------
const YT_CHANNEL = 'https://www.youtube.com/@EldadKids';
const VIDEOS = [
  ['Samuel', 'Cântec animat', '22 octombrie 2026', 'animat'],
  ['Daniel în Babilon', 'Cântec animat', '9 octombrie 2026', 'animat'],
  ['Cu toată inima', 'Videoclip oficial', '13 august 2026', 'echipa'],
  ['Sunt doar un copil', 'Videoclip oficial', '17 iulie 2026', 'echipa'],
];
function shortDate(d) { const p = d.split(' '); return p[0] + ' ' + p[1].slice(0, 3) + ' ' + p[2]; }
function videoThumb(w, h, r, playSize) {
  const th = box('Thumb', 'violet-soft', w, r, h);
  const pl = box('Play', 'paper', playSize, playSize / 2); pl.appendChild(I(ic.play, 'pink', Math.round(playSize * 0.42), true)); th.appendChild(pl);
  return th;
}
function videoCard(parent, v, w = 169, h = 95) {
  const card = F('Video Card', 'VERTICAL', { gap: 8 }); add(parent, card, true);
  const th = videoThumb(w, h, 16, 36); add(card, th, true);
  add(card, T(v[0], { st: 'ExtraBold', sz: 15, lines: 2 }), true);
  card.appendChild(T(v[1] + ' · ' + shortDate(v[2]), { st: 'SemiBold', sz: 12, c: 'muted' }));
  return card;
}
function buildVideo() {
  const s = screen('Video', 0, 0, false); const c = body(s, 20, false);
  header(c, 'Video', 'Cântece animate și clipuri', iconBtn('search', 'ink', 'Caută'));
  chips(c, ['Toate', 'Cântece animate', 'Cu echipa Eldad Kids']);
  const fe = F('Video Feature', 'VERTICAL', { fill: 'ink', r: 26 }); add(c, fe, true); fe.clipsContent = true;
  const th = videoThumb(350, 197, 0, 64); add(fe, th, true);
  const fi = F('Info', 'VERTICAL', { px: 18, py: 16, gap: 6 }); add(fe, fi, true);
  const bd = F('Badge', 'HORIZONTAL', { fill: 'yellow', r: 10, px: 8, py: 3 }); bd.appendChild(T('NOU · Cântec animat', { st: 'ExtraBold', sz: 11 })); fi.appendChild(bd);
  fi.appendChild(T('Samuel', { f: 'Baloo 2', st: 'ExtraBold', sz: 26, c: 'paper' }));
  add(fi, T('Povestea lui Samuel, cântată și animată pe înțelesul copiilor.', { st: 'SemiBold', sz: 14, c: 'border', wrap: true, lh: 140 }), true);
  fi.appendChild(T('Publicat pe 22 octombrie 2026', { st: 'Bold', sz: 12, c: 'border' }));
  for (const [title, kind] of [['Cântece animate', 'animat'], ['Cu echipa Eldad Kids', 'echipa']]) {
    sec(c, title, String(VIDEOS.filter(v => v[3] === kind).length));
    const row = F('Videos · ' + kind, 'HORIZONTAL', { gap: 12 }); add(c, row, true);
    VIDEOS.filter(v => v[3] === kind).forEach(v => videoCard(row, v));
  }
  const yt = F('YouTube Card', 'HORIZONTAL', { fill: 'pink-soft', r: 20, px: 14, py: 14, gap: 12, align: 'CENTER' }); add(c, yt, true);
  const yb = box('i', 'paper', 44, 14); yb.appendChild(I(ic.play, 'pink', 20, true)); yt.appendChild(yb);
  const yx = F('t', 'VERTICAL', { gap: 2 }); add(yt, yx, true); yx.appendChild(T('Toate videoclipurile pe YouTube', { st: 'ExtraBold', sz: 15 })); add(yx, T('@EldadKids · videoclipurile noi apar pe canal', { st: 'SemiBold', sz: 12, c: 'muted', wrap: true }), true);
  yt.appendChild(I(ic.ext, 'pink-text', 20));
  const note = F('Parent Note', 'HORIZONTAL', { fill: 'cyan-soft', r: 18, px: 14, py: 12, gap: 10 }); add(c, note, true);
  note.appendChild(I(ic.shield, 'cyanD', 20)); add(note, T('Videoclipurile se văd aici, în aplicație. Linkurile marcate cu săgeată deschid YouTube, în afara aplicației.', { st: 'SemiBold', sz: 13, wrap: true, lh: 140 }), true);
  mini(s); tab(s, 'Video'); return s;
}
function buildPlayer() {
  const s = screen('Player video', 0, 0, false); const c = body(s, 18, false);
  topBar(c, 'Video', [iconBtn('heart', 'pink', 'Favorit')]);
  const pv = F('Video Player', 'VERTICAL', { fill: 'ink', r: 22 }); add(c, pv, true); pv.clipsContent = true;
  const th = videoThumb(350, 197, 0, 64); add(pv, th, true);
  th.children[0].children[0].remove(); th.children[0].appendChild(I('<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>', 'pink', 26, true)); // pauză
  const ctl = F('Controls', 'VERTICAL', { px: 14, py: 12, gap: 10 }); add(pv, ctl, true);
  const tr = figma.createFrame(); tr.name = 'Progress'; tr.resize(322, 5); tr.cornerRadius = 3; tr.fills = [{ type: 'SOLID', color: hx('#3a3a44') }]; const fl = figma.createRectangle(); fl.resize(110, 5); fl.fills = [P('pink')]; tr.appendChild(fl); ctl.appendChild(tr); tr.layoutSizingHorizontal = 'FILL';
  const row = F('Buttons', 'HORIZONTAL', { gap: 18, align: 'CENTER' }); add(ctl, row, true);
  row.appendChild(I(ic.play, 'paper', 18, true)); row.appendChild(I('<polygon points="5 4 15 12 5 20 5 4"/><path d="M19 5v14"/>', 'paper', 18, true));
  const sp = F('sp', 'HORIZONTAL'); add(row, sp, true);
  row.appendChild(I('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>', 'paper', 18));
  const tb = F('Title', 'VERTICAL', { gap: 8 }); add(c, tb, true);
  const tags = F('Tags', 'HORIZONTAL', { gap: 6 }); tb.appendChild(tags);
  [['Cântec animat', 'yellow-soft'], ['22 oct 2026', 'soft']].forEach(([t, bg]) => { const g = F('Tag', 'HORIZONTAL', { fill: bg, r: 10, px: 8, py: 4 }); g.appendChild(T(t, { st: 'ExtraBold', sz: 12 })); tags.appendChild(g); });
  tb.appendChild(T('Samuel', { f: 'Baloo 2', st: 'ExtraBold', sz: 30 }));
  add(tb, T('Cântec animat Eldad Kids despre Samuel, copilul care a învățat să asculte glasul lui Dumnezeu.', { st: 'SemiBold', sz: 15, c: 'muted', wrap: true, lh: 145 }), true);
  const acts = F('Actions', 'HORIZONTAL', { gap: 10 }); add(c, acts, true);
  const fav = F('Favorite Pill', 'HORIZONTAL', { fill: 'pink-soft', r: 20, px: 14, py: 10, gap: 8, align: 'CENTER' }); fav.appendChild(I(ic.heart, 'pink', 16)); fav.appendChild(T('Favorit', { st: 'ExtraBold', sz: 14, c: 'pink-text' })); acts.appendChild(fav);
  const ytp = F('YouTube Pill', 'HORIZONTAL', { fill: 'paper', r: 20, px: 14, py: 10, gap: 8, align: 'CENTER', stroke: 'border' }); ytp.appendChild(T('Pe YouTube', { st: 'ExtraBold', sz: 14 })); ytp.appendChild(I(ic.ext, 'ink', 16)); acts.appendChild(ytp);
  const sl = F('Story Link', 'HORIZONTAL', { fill: 'paper', r: 18, px: 10, py: 10, gap: 12, align: 'CENTER' }); add(c, sl, true);
  const cv = box('Cover', 'pink-soft', 56, 14); cv.appendChild(I(ic.book, 'pink', 24)); sl.appendChild(cv);
  const st = F('t', 'VERTICAL', { gap: 2 }); add(sl, st, true); st.appendChild(T('Citește și povestea', { st: 'Bold', sz: 12, c: 'muted' })); add(st, T('Samuel Îl ascultă pe Dumnezeu', { st: 'ExtraBold', sz: 15, wrap: true }), true);
  sl.appendChild(I(ic.chev, 'muted', 20));
  sec(c, 'Urmează');
  const list = F('Up Next', 'VERTICAL', { gap: 10 }); add(c, list, true);
  VIDEOS.slice(1).forEach(v => {
    const r = F('Next Row', 'HORIZONTAL', { fill: 'paper', r: 18, px: 10, py: 10, gap: 12, align: 'CENTER' }); add(list, r, true);
    r.appendChild(videoThumb(120, 68, 12, 28));
    const tx = F('Info', 'VERTICAL', { gap: 3 }); add(r, tx, true); add(tx, T(v[0], { st: 'ExtraBold', sz: 15, lines: 2 }), true); tx.appendChild(T(v[1] + ' · ' + shortDate(v[2]), { st: 'SemiBold', sz: 12, c: 'muted' }));
  });
  return s;
}
async function renameTabToVideo() {
  await figma.loadFontAsync({ family: 'Nunito', style: 'Bold' }); await figma.loadFontAsync({ family: 'Nunito', style: 'ExtraBold' });
  let n = 0;
  for (const v of SET.children) {
    if (v.name === 'Active=Desene') v.name = 'Active=Video';
    const t = v.children.find(k => k.name === 'Tab Desene'); if (!t) continue;
    t.name = 'Tab Video'; const tx = t.findOne(k => k.type === 'TEXT'); if (tx) { await loadFontsOf(tx); tx.characters = 'Video'; } n++;
  }
  report.push('   tab redenumit în ' + n + ' variante');
}
function placeInSection(ref, node, beside) {
  const sec = ref.parent; const x = beside ? Math.max(...sec.children.map(k => k.x + k.width)) + 80 : ref.x;
  sec.appendChild(node); node.x = x; node.y = ref.y;
  if (sec.type === 'SECTION') { const w = Math.max(sec.width, node.x + node.width + 80), h = Math.max(sec.height, node.y + node.height + 80); sec.resizeWithoutConstraints(w, h); }
}
async function buildVideoScreens() {
  const old = frameByName('Desene'), existing = frameByName('Video');
  if (existing) { report.push('   ecranul Video există deja'); }
  else {
    if (!old) throw new Error('nu găsesc ecranul „Desene”');
    const v = buildVideo(); placeInSection(old, v, false); old.remove();
  }
  if (!frameByName('Player video')) { const ref = frameByName('Video'); const p = buildPlayer(); placeInSection(ref, p, true); }
}
async function updateHomeForVideo() {
  const h = frameByName('Home'); if (!h) throw new Error('nu găsesc Home');
  for (const t of h.findAll(n => n.type === 'TEXT' && ['Desene', '6 serii pe vârste', 'Desene pentru tine'].indexOf(n.characters) >= 0)) {
    await loadFontsOf(t); t.characters = t.characters === 'Desene' ? 'Video' : t.characters === '6 serii pe vârste' ? '4 videoclipuri' : 'Video pentru tine';
  }
  const tile = h.findOne(n => n.name === 'Tile Desene'); if (tile) tile.name = 'Tile Video';
  const car = h.findOne(n => n.name === 'Shows Carousel');
  if (car && !car.findOne(n => n.name === 'Video Card')) { car.children.slice().forEach(k => k.remove()); car.name = 'Videos Carousel'; VIDEOS.slice(0, 3).forEach(v => { const card = videoCard(car, v, 220, 124); card.layoutSizingHorizontal = 'FIXED'; card.resize(220, card.height); }); }
}

// ---------- Finisări (v6) ----------
async function fixPlayerPauseIcon() {
  const p = frameByName('Player video'); if (!p) throw new Error('nu găsesc „Player video”');
  const row = p.findOne(n => n.name === 'Buttons'); if (!row) throw new Error('nu găsesc butoanele playerului');
  if (row.findOne(n => n.name === 'icon-pause')) return;
  const first = row.children[0]; const pause = I('<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>', 'paper', 18, true); pause.name = 'icon-pause';
  row.insertChild(0, pause); if (first) first.remove();
}
async function fixArrowGlyph() {
  let n = 0;
  for (const s of screensOnPage().filter(f => f.type === 'FRAME')) for (const t of s.findAll(k => k.type === 'TEXT' && k.characters.indexOf('marcate cu ↗') >= 0)) {
    await loadFontsOf(t); t.characters = t.characters.replace('marcate cu ↗', 'marcate cu săgeată'); n++;
  }
  report.push('   ' + n + ' texte corectate');
}

// ---------- Modul copil (v7) ----------
const KID = { setup: 'Modul copil · Setare', home: 'Modul copil · Acasă', gate: 'Modul copil · Pentru părinți', pause: 'Modul copil · Pauză' };
const icK = {
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01M15 9h.01"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  pause: '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
};
function toggle(on) {
  const t = F('Toggle', 'HORIZONTAL', { fill: on ? HEX.success : 'border', r: 14, px: 3, py: 3, justify: on ? 'MAX' : 'MIN' });
  t.primaryAxisSizingMode = 'FIXED'; t.resize(48, 28); const k = figma.createEllipse(); k.resize(22, 22); k.fills = [P('paper')]; t.appendChild(k); return t;
}
function radioRow(p, title, sub, on) {
  const r = F('Option', 'HORIZONTAL', { fill: 'paper', r: 18, px: 14, py: 14, gap: 12, align: 'CENTER', stroke: on ? 'pink' : 'border', sw: on ? 2 : 1.5 }); add(p, r, true);
  const dot = box('Radio', 'paper', 24, 12); dot.strokes = [P(on ? 'pink' : 'border')]; dot.strokeWeight = 2; dot.strokeAlign = 'INSIDE'; if (on) { const d = figma.createEllipse(); d.resize(12, 12); d.fills = [P('pink')]; dot.appendChild(d); } r.appendChild(dot);
  const tx = F('t', 'VERTICAL', { gap: 2 }); add(r, tx, true); tx.appendChild(T(title, { st: 'ExtraBold', sz: 15 })); add(tx, T(sub, { st: 'SemiBold', sz: 12, c: 'muted', wrap: true }), true);
}
function buildKidSetup() {
  const s = screen(KID.setup, 0, 0, false); const c = body(s, 18, false);
  topBar(c, 'Modul copil');
  const hero = F('Hero', 'HORIZONTAL', { fill: 'yellow-soft', r: 24, px: 16, py: 16, gap: 14, align: 'CENTER' }); add(c, hero, true);
  const hi = box('Icon', 'paper', 56, 18); hi.appendChild(I(icK.smile, 'yellowD', 30)); hero.appendChild(hi);
  const ht = F('t', 'VERTICAL', { gap: 4 }); add(hero, ht, true); add(ht, T('Un spațiu doar pentru copil', { f: 'Baloo 2', st: 'ExtraBold', sz: 19, wrap: true }), true);
  add(ht, T('Copilul vede doar Muzică, Video și Povești. Fără Shop, linkuri externe sau setări.', { st: 'SemiBold', sz: 13, wrap: true, lh: 140 }), true);
  sec(c, 'Ce vede copilul');
  const list = F('Content Toggles', 'VERTICAL', { fill: 'paper', r: 20, py: 4 }); add(c, list, true);
  [['music', 'Muzică', 'cyan-soft', 'cyanD', true, null], ['play', 'Video', 'violet-soft', 'violetD', true, null], ['book', 'Povești', 'yellow-soft', 'yellowD', true, null], ['bag', 'Shop Kids', 'soft', 'muted', false, 'Mereu ascuns în modul copil'], ['ext', 'Linkuri spre YouTube', 'soft', 'muted', false, 'Copilul nu poate ieși din aplicație']].forEach(([k, l, bg, fg, on, sub], i, arr) => {
    const r = F('Toggle Row ' + l, 'HORIZONTAL', { px: 14, py: 11, gap: 12, align: 'CENTER' }); add(list, r, true); if (i < arr.length - 1) divider(r);
    const b = box('i', bg, 36, 12); b.appendChild(I(ic[k], fg, 18, k === 'play')); r.appendChild(b);
    const tx = F('t', 'VERTICAL', { gap: 1 }); add(r, tx, true); tx.appendChild(T(l, { st: 'ExtraBold', sz: 15 })); if (sub) add(tx, T(sub, { st: 'SemiBold', sz: 12, c: 'muted', wrap: true }), true);
    r.appendChild(toggle(on));
  });
  sec(c, 'Timp de ecran pe zi');
  const tc = F('Time Chips', 'HORIZONTAL', { gap: 8 }); add(c, tc, true); tc.layoutWrap = 'WRAP'; tc.counterAxisSpacing = 8;
  ['15 min', '30 min', '45 min', '1 oră', 'Fără limită'].forEach((l, i) => { const on = i === 1; const x = F('Chip', 'HORIZONTAL', { fill: on ? 'pink-soft' : 'paper', r: 18, px: 14, py: 9, stroke: on ? 'pink' : 'border', sw: on ? 2 : 1 }); x.appendChild(T(l, { st: 'ExtraBold', sz: 14, c: on ? 'pink-text' : 'ink' })); tc.appendChild(x); });
  add(c, T('La final apare un ecran de pauză, blând, nu o oprire bruscă.', { st: 'SemiBold', sz: 13, c: 'muted', wrap: true }), true);
  sec(c, 'Cum ieși din modul copil');
  const opts = F('Exit Options', 'VERTICAL', { gap: 10 }); add(c, opts, true);
  radioRow(opts, 'Întrebare pentru adult', 'Un calcul simplu, ușor pentru părinte, greu pentru cei mici.', true);
  radioRow(opts, 'Ține apăsat 3 secunde', 'Pe lacătul din colțul ecranului.', false);
  const bar = bottomBar(s); btnP(bar, 'Pornește modul copil');
  return s;
}
function buildKidHome() {
  const s = screen(KID.home, 0, 0); s.fills = [P('warm')]; const c = body(s, 18);
  const top = F('Top', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(c, top, true);
  const time = F('Time Left', 'HORIZONTAL', { fill: 'yellow-soft', r: 20, px: 12, py: 8, gap: 6, align: 'CENTER' }); time.appendChild(I(ic.clock, 'yellowD', 16)); time.appendChild(T('Mai ai 18 minute', { st: 'ExtraBold', sz: 13 })); top.appendChild(time);
  const lock = F('Parent Lock', 'HORIZONTAL', { fill: 'paper', r: 20, px: 12, py: 8, gap: 6, align: 'CENTER', stroke: 'border' }); lock.appendChild(I(ic.lock, 'muted', 16)); lock.appendChild(T('Părinte', { st: 'Bold', sz: 13, c: 'muted' })); top.appendChild(lock);
  const g = F('Greeting', 'VERTICAL'); add(c, g, true); g.appendChild(T('Salut! 👋', { f: 'Baloo 2', st: 'ExtraBold', sz: 36 })); g.appendChild(T('Ce facem azi?', { f: 'Baloo 2', st: 'Bold', sz: 22, c: 'muted' }));
  [['Ascultă', 'Cântece Eldad Kids', 'cyan-soft', 'cyanD', 'music'], ['Privește', 'Cântece animate și clipuri', 'violet-soft', 'violetD', 'play'], ['Citește', 'Povești din Biblie', 'yellow-soft', 'yellowD', 'book']].forEach(([l, sub, bg, fg, k]) => {
    const t = F('Kid Tile ' + l, 'HORIZONTAL', { fill: bg, r: 28, px: 18, py: 18, gap: 16, align: 'CENTER' }); add(c, t, true);
    const b = box('Icon', 'paper', 68, 24); b.appendChild(I(ic[k], fg, 34, k === 'play')); t.appendChild(b);
    const tx = F('t', 'VERTICAL'); add(t, tx, true); tx.appendChild(T(l, { f: 'Baloo 2', st: 'ExtraBold', sz: 28 })); tx.appendChild(T(sub, { st: 'Bold', sz: 14, c: 'muted' }));
  });
  sec(c, 'Continuă');
  const row = F('Recent', 'HORIZONTAL', { gap: 12 }); add(c, row, true);
  const a = F('Kid Recent Song', 'VERTICAL', { fill: 'paper', r: 22, px: 10, py: 10, gap: 8 }); add(row, a, true); const ac = box('Cover', 'pink-soft', 150, 16, 96); add(a, ac, true); ac.appendChild(I(ic.music, 'pink', 32)); a.appendChild(T('Alo, Alo', { st: 'ExtraBold', sz: 15 }));
  const v = F('Kid Recent Video', 'VERTICAL', { fill: 'paper', r: 22, px: 10, py: 10, gap: 8 }); add(row, v, true); const vt = box('Thumb', 'violet-soft', 150, 16, 96); add(v, vt, true); const pl = box('Play', 'paper', 32, 16); pl.appendChild(I(ic.play, 'pink', 14, true)); vt.appendChild(pl); v.appendChild(T('Samuel', { st: 'ExtraBold', sz: 15 }));
  return s;
}
function buildKidGate() {
  const s = screen(KID.gate, 0, 0); s.fills = [P('warm')]; s.paddingLeft = s.paddingRight = 20; s.paddingTop = 58; s.paddingBottom = 34; s.itemSpacing = 18; s.counterAxisAlignItems = 'CENTER';
  spacer(s);
  const ib = box('Icon', 'pink-soft', 72, 36); ib.appendChild(I(ic.lock, 'pink-text', 34)); s.appendChild(ib);
  titleBlock(s, 'Doar pentru părinți', 'Ca să ieși din modul copil, alege răspunsul corect:', true);
  const q = F('Question', 'HORIZONTAL', { fill: 'paper', r: 24, px: 24, py: 16, justify: 'CENTER' }); add(s, q, true); q.appendChild(T('7 + 5 = ?', { f: 'Baloo 2', st: 'ExtraBold', sz: 40 }));
  const grid = F('Answers', 'VERTICAL', { gap: 12 }); add(s, grid, true);
  [['10', '12'], ['13', '15']].forEach(pair => { const r = F('Row', 'HORIZONTAL', { gap: 12 }); add(grid, r, true); pair.forEach(n => { const b = F('Answer ' + n, 'HORIZONTAL', { fill: 'paper', r: 20, py: 18, align: 'CENTER', justify: 'CENTER', stroke: 'border' }); add(r, b, true); b.appendChild(T(n, { f: 'Baloo 2', st: 'ExtraBold', sz: 28 })); }); });
  add(s, T('sau ține apăsat lacătul 3 secunde', { st: 'SemiBold', sz: 13, c: 'muted', center: true }), true);
  spacer(s); btnS(s, 'Înapoi la modul copil');
  return s;
}
function buildKidPause() {
  const s = screen(KID.pause, 0, 0); s.fills = [P('violet-soft')]; s.paddingLeft = s.paddingRight = 24; s.paddingTop = 58; s.paddingBottom = 34; s.itemSpacing = 18; s.counterAxisAlignItems = 'CENTER';
  spacer(s);
  const art = F('Art', 'HORIZONTAL', { gap: 10, align: 'CENTER' }); s.appendChild(art);
  art.appendChild(I(ic.star, 'yellow', 28, true)); const mb = box('Moon', 'paper', 120, 60); mb.appendChild(I(icK.moon, 'violetD', 60)); art.appendChild(mb); art.appendChild(I(ic.star, 'yellow', 22, true));
  titleBlock(s, 'E timpul pentru o pauză!', 'Azi ai ascultat și te-ai uitat 30 de minute. Ce-ar fi să-i povestești cuiva ce ai învățat?', true);
  const tip = F('Tip', 'HORIZONTAL', { fill: 'paper', r: 18, px: 14, py: 12, gap: 10, align: 'CENTER' }); add(s, tip, true); tip.appendChild(I(ic.heart, 'pink', 18)); add(tip, T('Ne vedem mâine, cu cântece noi!', { st: 'ExtraBold', sz: 14, wrap: true }), true);
  spacer(s);
  const p = F('Parent Extend', 'HORIZONTAL', { fill: 'paper', r: 22, px: 16, py: 14, gap: 8, align: 'CENTER', justify: 'CENTER', stroke: 'border' }); add(s, p, true); p.appendChild(I(ic.lock, 'muted', 16)); p.appendChild(T('Părinte: mai adaugă 10 minute', { st: 'ExtraBold', sz: 14 }));
  return s;
}
async function buildKidScreens() {
  if (frameByName(KID.home)) { report.push('   ecranele Modului copil există deja'); return; }
  const secs = figma.currentPage.children.filter(n => n.type === 'SECTION');
  const bottom = Math.max(...secs.map(n => n.y + n.height));
  const frames = [buildKidSetup(), buildKidHome(), buildKidGate(), buildKidPause()];
  const sec = figma.createSection(); sec.name = '4 · MODUL COPIL'; sec.x = 360; sec.y = bottom + 320; sec.fills = [{ type: 'SOLID', color: hx('#f3f1ec') }];
  let x = 80, h = 0; for (const f of frames) { sec.appendChild(f); f.x = x; f.y = 160; x += 470; h = Math.max(h, f.height); }
  sec.resizeWithoutConstraints(x + 0, h + 240);
  report.push('   4 ecrane noi în secțiunea „4 · MODUL COPIL”');
}
async function addKidRowToCont() {
  const c = frameByName('Cont'); if (!c) throw new Error('nu găsesc „Cont”');
  const menu = c.findOne(n => n.name === 'Menu'); if (!menu) throw new Error('nu găsesc meniul din Cont');
  if (menu.findOne(n => n.name === 'Row Modul copil')) return;
  const r = F('Row Modul copil', 'HORIZONTAL', { px: 14, py: 6, gap: 12, align: 'CENTER' }); menu.insertChild(0, r); r.layoutSizingHorizontal = 'FILL'; divider(r);
  const b = box('i', 'yellow-soft', 34, 11); b.appendChild(I(icK.smile, 'yellowD', 18)); r.appendChild(b);
  add(r, T('Modul copil', { st: 'Bold', sz: 15 }), true);
  const nb = F('Badge', 'HORIZONTAL', { fill: 'pink-soft', r: 8, px: 6, py: 2 }); nb.appendChild(T('NOU', { st: 'ExtraBold', sz: 11, c: 'pink-text' })); r.appendChild(nb);
  r.appendChild(I(ic.chev, 'muted', 18));
  // Contul devine pagină care se derulează (rândul nou nu mai încape în 844 px); tab bar-ul rămâne fix.
  const content = c.children.find(k => k.name === 'Content');
  if (content) { content.layoutSizingVertical = 'HUG'; c.primaryAxisSizingMode = 'AUTO'; }
}

// ---------- Modul copil · ecranele de conținut (v8) ----------
const KID2 = { listen: 'Modul copil · Ascultă', watch: 'Modul copil · Privește', read: 'Modul copil · Citește', video: 'Modul copil · Video' };
const KID_TABS = [['Acasă', 'home', 'pink-soft', 'pink'], ['Ascultă', 'music', 'cyan-soft', 'cyanD'], ['Privește', 'play', 'violet-soft', 'violetD'], ['Citește', 'book', 'yellow-soft', 'yellowD']];
const homeIcon = '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>';
function kidTabBar(active) {
  const bar = F('Kid Tab Bar', 'HORIZONTAL', { fill: 'paper', px: 12, py: 10, justify: 'SPACE_BETWEEN', align: 'CENTER' }); bar.paddingBottom = 28;
  bar.strokes = [P('border')]; bar.strokeAlign = 'INSIDE'; bar.strokeTopWeight = 1; bar.strokeBottomWeight = 0; bar.strokeLeftWeight = 0; bar.strokeRightWeight = 0;
  for (const [l, k, bg, fg] of KID_TABS) {
    const on = l === active; const it = F('Kid Tab ' + l, 'VERTICAL', { gap: 4, align: 'CENTER', px: 12, py: 8, r: 20, fill: on ? bg : null });
    it.appendChild(I(k === 'home' ? homeIcon : ic[k], on ? fg : 'muted', 30, k === 'play' && on)); it.appendChild(T(l, { st: on ? 'ExtraBold' : 'Bold', sz: 14, c: on ? 'ink' : 'muted' })); bar.appendChild(it);
  }
  return bar;
}
function kidTop(c, title, sub) {
  const top = F('Top', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(c, top, true);
  const time = F('Time Left', 'HORIZONTAL', { fill: 'yellow-soft', r: 20, px: 12, py: 8, gap: 6, align: 'CENTER' }); time.appendChild(I(ic.clock, 'yellowD', 16)); time.appendChild(T('Mai ai 18 minute', { st: 'ExtraBold', sz: 13 })); top.appendChild(time);
  const lock = F('Parent Lock', 'HORIZONTAL', { fill: 'paper', r: 20, px: 12, py: 8, gap: 6, align: 'CENTER', stroke: 'border' }); lock.appendChild(I(ic.lock, 'muted', 16)); lock.appendChild(T('Părinte', { st: 'Bold', sz: 13, c: 'muted' })); top.appendChild(lock);
  const g = F('Title', 'VERTICAL'); add(c, g, true); g.appendChild(T(title, { f: 'Baloo 2', st: 'ExtraBold', sz: 36 })); if (sub) g.appendChild(T(sub, { f: 'Baloo 2', st: 'Bold', sz: 20, c: 'muted' }));
}
function kidGrid(c, items, makeCard) {
  const g = F('Grid', 'VERTICAL', { gap: 14 }); add(c, g, true);
  for (let i = 0; i < items.length; i += 2) { const row = F('Row', 'HORIZONTAL', { gap: 14 }); add(g, row, true); items.slice(i, i + 2).forEach(it => makeCard(row, it)); }
}
const KID_SONGS = [['Laudă', 'yellow'], ['Mare și Sfânt', 'violet'], ['În fiecare zi', 'cyan'], ['Dorința mea', 'pink'], ['Lupta de la Gabaon', 'yellow'], ['Învață de la Iov', 'cyan']];
function buildKidListen() {
  const s = screen(KID2.listen, 0, 0, false); const c = body(s, 20, false); kidTop(c, 'Ascultă', 'Cântece Eldad Kids');
  const np = F('Kid Now Playing', 'VERTICAL', { fill: 'pink', r: 30, px: 18, py: 18, gap: 14, align: 'CENTER' }); add(c, np, true);
  const cv = box('Cover', 'paper', 170, 26); cv.appendChild(I(ic.music, 'pink', 60)); np.appendChild(cv);
  np.appendChild(T('Alo, Alo', { f: 'Baloo 2', st: 'ExtraBold', sz: 30, c: 'paper' }));
  const ctr = F('Controls', 'HORIZONTAL', { gap: 28, align: 'CENTER' }); np.appendChild(ctr);
  const prev = box('Prev', 'paper', 56, 28); prev.opacity = 0.9; prev.appendChild(I('<polygon points="19 20 9 12 19 4 19 20"/><path d="M5 19V5"/>', 'pink', 24, true)); ctr.appendChild(prev);
  const pp = box('Play/Pause', 'paper', 84, 42); pp.appendChild(I(icK.pause, 'pink', 36, true)); ctr.appendChild(pp);
  const nx = box('Next', 'paper', 56, 28); nx.opacity = 0.9; nx.appendChild(I('<polygon points="5 4 15 12 5 20 5 4"/><path d="M19 5v14"/>', 'pink', 24, true)); ctr.appendChild(nx);
  sec(c, 'Alege un cântec');
  kidGrid(c, KID_SONGS, (row, [t, tone]) => {
    const card = F('Kid Song', 'VERTICAL', { fill: 'paper', r: 24, px: 10, py: 10, gap: 8 }); add(row, card, true);
    const cv2 = box('Cover', TONE[tone][0], 148, 18, 148); add(card, cv2, true); cv2.appendChild(I(ic.music, TONE[tone][1], 44));
    add(card, T(t, { st: 'ExtraBold', sz: 16, lines: 2 }), true);
  });
  s.appendChild(kidTabBar('Ascultă')); s.children[s.children.length - 1].layoutSizingHorizontal = 'FILL';
  return s;
}
function buildKidWatch() {
  const s = screen(KID2.watch, 0, 0, false); const c = body(s, 20, false); kidTop(c, 'Privește', 'Cântece animate și clipuri');
  VIDEOS.forEach(v => {
    const card = F('Kid Video Card', 'VERTICAL', { fill: 'paper', r: 26, px: 10, py: 10, gap: 10 }); add(c, card, true);
    const th = videoThumb(330, 186, 20, 72); add(card, th, true);
    const tx = F('t', 'HORIZONTAL', { px: 6, gap: 8, align: 'CENTER' }); add(card, tx, true); add(tx, T(v[0], { f: 'Baloo 2', st: 'ExtraBold', sz: 22, wrap: true }), true);
    const tag = F('Tag', 'HORIZONTAL', { fill: v[3] === 'animat' ? 'yellow-soft' : 'cyan-soft', r: 10, px: 8, py: 4 }); tag.appendChild(T(v[3] === 'animat' ? 'Animat' : 'Cu echipa', { st: 'ExtraBold', sz: 12 })); tx.appendChild(tag);
  });
  s.appendChild(kidTabBar('Privește')); s.children[s.children.length - 1].layoutSizingHorizontal = 'FILL';
  return s;
}
function buildKidRead() {
  const s = screen(KID2.read, 0, 0, false); const c = body(s, 20, false); kidTop(c, 'Citește', 'Povești din Biblie');
  kidGrid(c, STORIES, (row, st) => {
    const card = F('Kid Story', 'VERTICAL', { fill: 'paper', r: 24, px: 10, py: 10, gap: 8 }); add(row, card, true);
    const cv = box('Cover', TONE[st[4]][0], 148, 18, 120); add(card, cv, true); cv.appendChild(I(ic.book, TONE[st[4]][1], 40));
    add(card, T(st[0], { st: 'ExtraBold', sz: 16, lines: 3 }), true);
    const m = F('Meta', 'HORIZONTAL', { gap: 4, align: 'CENTER' }); m.appendChild(I(ic.headph, 'muted', 14)); m.appendChild(T(st[2], { st: 'Bold', sz: 12, c: 'muted' })); card.appendChild(m);
  });
  s.appendChild(kidTabBar('Citește')); s.children[s.children.length - 1].layoutSizingHorizontal = 'FILL';
  return s;
}
function buildKidVideo() {
  const s = screen(KID2.video, 0, 0); s.fills = [P('ink')]; const c = body(s, 18);
  const top = F('Top', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(c, top, true);
  const back = box('Înapoi', 'paper', 52, 26); back.appendChild(I(ic.back, 'ink', 26)); top.appendChild(back);
  const lock = F('Parent Lock', 'HORIZONTAL', { fill: 'paper', r: 20, px: 12, py: 8, gap: 6, align: 'CENTER' }); lock.appendChild(I(ic.lock, 'muted', 16)); lock.appendChild(T('Părinte', { st: 'Bold', sz: 13, c: 'muted' })); top.appendChild(lock);
  const v = F('Kid Player', 'VERTICAL', { gap: 0 }); add(c, v, true);
  const th = videoThumb(350, 197, 24, 84); add(v, th, true); th.children[0].children[0].remove(); th.children[0].appendChild(I(icK.pause, 'pink', 36, true));
  add(c, T('Samuel', { f: 'Baloo 2', st: 'ExtraBold', sz: 34, c: 'paper' }), true);
  const tr = figma.createFrame(); tr.name = 'Progress'; tr.resize(350, 10); tr.cornerRadius = 5; tr.fills = [{ type: 'SOLID', color: hx('#3a3a44') }]; const fl = figma.createRectangle(); fl.resize(120, 10); fl.cornerRadius = 5; fl.fills = [P('pink')]; tr.appendChild(fl); c.appendChild(tr); tr.layoutSizingHorizontal = 'FILL';
  const ctr = F('Controls', 'HORIZONTAL', { gap: 34, align: 'CENTER', justify: 'CENTER' }); add(c, ctr, true);
  const pv = box('Prev', '#2a2a33', 64, 32); pv.appendChild(I('<polygon points="19 20 9 12 19 4 19 20"/><path d="M5 19V5"/>', 'paper', 26, true)); ctr.appendChild(pv);
  const pp = box('Play/Pause', 'pink', 92, 46); pp.appendChild(I(icK.pause, 'paper', 40, true)); ctr.appendChild(pp);
  const nx = box('Next', '#2a2a33', 64, 32); nx.appendChild(I('<polygon points="5 4 15 12 5 20 5 4"/><path d="M19 5v14"/>', 'paper', 26, true)); ctr.appendChild(nx);
  spacer(c);
  const up = F('Up Next', 'HORIZONTAL', { fill: '#2a2a33', r: 22, px: 10, py: 10, gap: 12, align: 'CENTER' }); add(c, up, true);
  up.appendChild(videoThumb(120, 68, 14, 28)); const ut = F('t', 'VERTICAL', { gap: 2 }); add(up, ut, true); ut.appendChild(T('Urmează', { st: 'Bold', sz: 12, c: 'border' })); ut.appendChild(T('Daniel în Babilon', { st: 'ExtraBold', sz: 17, c: 'paper' }));
  return s;
}
async function buildKidContent() {
  const ref = frameByName(KID.pause); if (!ref) throw new Error('rulează întâi modul „kid”');
  let made = 0;
  for (const [name, fn] of [[KID2.listen, buildKidListen], [KID2.watch, buildKidWatch], [KID2.read, buildKidRead], [KID2.video, buildKidVideo]]) {
    if (frameByName(name)) continue; const s = fn(); placeInSection(ref, s, true); made++;
  }
  // bara de jos și pe ecranul principal al copilului
  const home = frameByName(KID.home);
  if (home && !home.findOne(n => n.name === 'Kid Tab Bar')) {
    const content = home.children.find(k => k.name === 'Content'); if (content) { content.layoutSizingVertical = 'HUG'; home.primaryAxisSizingMode = 'AUTO'; }
    const b = kidTabBar('Acasă'); home.appendChild(b); b.layoutSizingHorizontal = 'FILL';
  }
  report.push('   ' + made + ' ecrane noi pentru copil');
}

// ---------- Ecranele din Cont (v9) ----------
const ACC = { safety: 'Siguranță & confidențialitate', enroll: 'Înscrierile mele', notif: 'Notificări', settings: 'Setări', profile: 'Editare profil' };
const icA = {
  gear: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8"/>',
  trash: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  wifi: '<path d="M12 20h.01M8.5 16.4a5 5 0 0 1 7 0M5 12.9a10 10 0 0 1 14 0M2 8.8a15 15 0 0 1 20 0"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  history: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5M12 7v5l4 2"/>',
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01M15 9h.01"/>',
};
function iconOf(k) { return icA[k] || ic[k] || (k === 'info' ? ic.alert : ic.chev); }
function setRow(p, k, label, opts = {}) {
  // opts: { sub, right: 'on'|'off'|'chev'|'ext'|string, bg, fg, danger, name, last }
  const r = F(opts.name || 'Setting ' + label, 'HORIZONTAL', { px: 10, py: 12, gap: 12, align: 'CENTER' }); add(p, r, true); if (!opts.last) divider(r);
  const b = box('i', opts.bg || 'soft', 36, 12); b.appendChild(I(iconOf(k), opts.fg || 'ink', 18)); r.appendChild(b);
  const tx = F('t', 'VERTICAL', { gap: 2 }); add(r, tx, true); tx.appendChild(T(label, { st: opts.danger ? 'ExtraBold' : 'Bold', sz: 15, c: opts.danger ? 'pink-text' : 'ink' })); if (opts.sub) add(tx, T(opts.sub, { st: 'SemiBold', sz: 12, c: 'muted', wrap: true, lh: 135 }), true);
  const rt = opts.right || 'chev';
  if (rt === 'on' || rt === 'off') r.appendChild(toggle(rt === 'on'));
  else if (rt === 'chev') r.appendChild(I(ic.chev, 'muted', 18));
  else if (rt === 'ext') r.appendChild(I(ic.ext, 'muted', 18));
  else if (rt !== 'none') { const v = F('Value', 'HORIZONTAL', { gap: 4, align: 'CENTER' }); v.appendChild(T(rt, { st: 'SemiBold', sz: 14, c: 'muted' })); v.appendChild(I(ic.chev, 'muted', 16)); r.appendChild(v); }
  return r;
}
function group(c, title, rows) {
  const wrap = F('Section · ' + (title || 'fără titlu'), 'VERTICAL', { gap: 8 }); add(c, wrap, true);
  if (title) wrap.appendChild(T(title.toUpperCase(), { st: 'ExtraBold', sz: 12, c: 'muted' }));
  const g = F('Group · ' + (title || 'fără titlu'), 'VERTICAL', { fill: 'paper', r: 22, px: 6, py: 4 }); add(wrap, g, true);
  rows.forEach((row, i) => setRow(g, row[0], row[1], Object.assign({}, row[2] || {}, { last: i === rows.length - 1 })));
  return g;
}
function buildSafety() {
  const s = screen(ACC.safety, 0, 0, false); const c = body(s, 18, false); topBar(c, 'Siguranță');
  const hero = F('Hero', 'HORIZONTAL', { fill: 'cyan-soft', r: 24, px: 16, py: 16, gap: 14, align: 'CENTER' }); add(c, hero, true);
  const hb = box('Icon', 'paper', 52, 18); hb.appendChild(I(ic.shield, 'cyanD', 28)); hero.appendChild(hb);
  const ht = F('t', 'VERTICAL', { gap: 4 }); add(hero, ht, true); add(ht, T('Tu decizi ce vede copilul', { f: 'Baloo 2', st: 'ExtraBold', sz: 20, wrap: true }), true);
  add(ht, T('Copiii nu au cont, profil public sau chat. Tu alegi ce văd și cât timp.', { st: 'SemiBold', sz: 13, wrap: true, lh: 140 }), true);
  group(c, 'Controlul părintelui', [
    ['smile', 'Modul copil', { sub: 'Ce vede copilul, timp de ecran, ieșire protejată', bg: 'yellow-soft', fg: 'yellowD', name: 'Setting Modul copil' }],
    ['ext', 'Confirmare la linkuri externe', { sub: 'Întreabă înainte să deschidă YouTube, WhatsApp sau magazinul', right: 'on' }],
    ['history', 'Istoric pe acest telefon', { sub: 'Pentru „Continuă să asculți” și „Continuă să citești”', right: 'on' }],
  ]);
  group(c, 'Datele tale', [
    ['doc', 'Ce date salvăm', { sub: 'Nume, email, favorite și înscrierile la evenimente' }],
    ['download', 'Descarcă datele mele'],
    ['shield', 'Politica de confidențialitate', { right: 'ext' }],
    ['doc', 'Termeni și condiții', { right: 'ext' }],
  ]);
  const note = F('Note', 'HORIZONTAL', { fill: 'soft', r: 16, px: 14, py: 12, gap: 10 }); add(c, note, true); note.appendChild(I(ic.users, 'muted', 18));
  add(note, T('Pentru copii nu cerem cont. La înscrieri, părintele completează doar numele și vârsta copilului.', { st: 'SemiBold', sz: 13, c: 'muted', wrap: true, lh: 140 }), true);
  group(c, null, [['trash', 'Șterge contul', { danger: true, bg: 'pink-soft', fg: 'pink-text', sub: 'Favoritele și înscrierile se șterg definitiv', right: 'none', name: 'Setting Șterge contul' }]]);
  return s;
}
function buildEnrollments() {
  const s = screen(ACC.enroll, 0, 0); const c = body(s, 18); topBar(c, 'Înscrierile mele');
  const seg = F('Segmented', 'HORIZONTAL', { fill: 'soft', r: 16, px: 4, py: 4, gap: 4 }); add(c, seg, true);
  ['Viitoare · 1', 'Trecute'].forEach((l, i) => { const t = F('Seg', 'HORIZONTAL', { fill: i ? null : 'paper', r: 12, py: 10, align: 'CENTER', justify: 'CENTER' }); add(seg, t, true); t.appendChild(T(l, { st: i ? 'Bold' : 'ExtraBold', sz: 14, c: i ? 'muted' : 'ink' })); });
  const card = F('Enrollment Card', 'VERTICAL', { fill: 'paper', r: 22, px: 14, py: 14, gap: 12 }); add(c, card, true);
  const top = F('Top', 'HORIZONTAL', { gap: 12 }); add(card, top, true);
  const dt = F('Date', 'VERTICAL', { fill: 'yellow-soft', r: 16, align: 'CENTER', justify: 'CENTER' }); dt.primaryAxisSizingMode = 'FIXED'; dt.counterAxisSizingMode = 'FIXED'; dt.resize(60, 64); dt.appendChild(T('24', { f: 'Baloo 2', st: 'ExtraBold', sz: 24, c: 'yellowD' })); dt.appendChild(T('OCT', { st: 'ExtraBold', sz: 11, c: 'yellowD' })); top.appendChild(dt);
  const tx = F('Info', 'VERTICAL', { gap: 4 }); add(top, tx, true); add(tx, T('Zi de bucurie Eldad Kids', { f: 'Baloo 2', st: 'ExtraBold', sz: 19, wrap: true }), true); add(tx, T('Sâm. 11:00 · Centrul Eldad, Câmpulung Moldovenesc', { st: 'SemiBold', sz: 13, c: 'muted', wrap: true }), true);
  const ch = F('Child', 'HORIZONTAL', { fill: 'soft', r: 14, px: 12, py: 10, gap: 10, align: 'CENTER' }); add(card, ch, true); ch.appendChild(I(ic.user, 'ink', 18)); add(ch, T('Andrei Bran · 7 ani', { st: 'Bold', sz: 14 }), true);
  const st = F('Status', 'HORIZONTAL', { fill: '#dff3e1', r: 10, px: 8, py: 4, gap: 4, align: 'CENTER' }); st.appendChild(I(ic.check, HEX.success, 12)); st.appendChild(T('Confirmată', { st: 'ExtraBold', sz: 12, c: HEX.success })); ch.appendChild(st);
  const acts = F('Actions', 'HORIZONTAL', { gap: 10 }); add(card, acts, true);
  const cal = F('Calendar', 'HORIZONTAL', { fill: 'paper', r: 18, px: 12, py: 9, gap: 6, align: 'CENTER', stroke: 'border' }); cal.appendChild(I(ic.cal, 'ink', 16)); cal.appendChild(T('Adaugă în calendar', { st: 'ExtraBold', sz: 13 })); acts.appendChild(cal);
  const cn = F('Cancel', 'HORIZONTAL', { r: 18, px: 8, py: 9, align: 'CENTER' }); cn.appendChild(T('Anulează înscrierea', { st: 'ExtraBold', sz: 13, c: 'pink-text' })); acts.appendChild(cn);
  const info = F('Info Note', 'HORIZONTAL', { fill: 'cyan-soft', r: 18, px: 14, py: 12, gap: 10 }); add(c, info, true); info.appendChild(I(ic.shield, 'cyanD', 20));
  add(info, T('Detaliile finale despre program și preluare vor fi comunicate înainte de eveniment.', { st: 'SemiBold', sz: 13, wrap: true, lh: 140 }), true);
  spacer(c); btnS(c, 'Vezi alte evenimente');
  tab(s, 'Cont'); return s;
}
function buildNotifications() {
  const s = screen(ACC.notif, 0, 0); const c = body(s, 14);
  const tb = topBar(c, 'Notificări'); const right = tb.children[2]; right.children.slice().forEach(k => k.remove()); right.appendChild(T('Citite toate', { st: 'ExtraBold', sz: 13, c: 'pink-text' }));
  const item = (p, k, bg, fg, title, sub, time, unread, name) => {
    const r = F(name, 'HORIZONTAL', { fill: unread ? 'paper' : null, r: 18, px: 12, py: 12, gap: 12 }); add(p, r, true);
    const b = box('i', bg, 42, 14); b.appendChild(I(iconOf(k), fg, 20, k === 'play')); r.appendChild(b);
    const tx = F('t', 'VERTICAL', { gap: 3 }); add(r, tx, true); add(tx, T(title, { st: unread ? 'ExtraBold' : 'Bold', sz: 15, wrap: true, lh: 125 }), true); add(tx, T(sub, { st: 'SemiBold', sz: 13, c: 'muted', wrap: true, lh: 135 }), true); tx.appendChild(T(time, { st: 'Bold', sz: 11, c: 'muted' }));
    if (unread) { const d = figma.createEllipse(); d.resize(10, 10); d.fills = [P('pink')]; r.appendChild(d); }
  };
  add(c, T('Azi', { f: 'Baloo 2', st: 'Bold', sz: 18 }), true);
  item(c, 'cal', 'yellow-soft', 'yellowD', 'Mai sunt 18 locuri la Zi de bucurie', 'Sâmbătă, 24 octombrie · Câmpulung Moldovenesc', 'acum 2 ore', true, 'Notif Eveniment');
  item(c, 'play', 'violet-soft', 'violetD', 'Video nou: Samuel', 'Un cântec animat despre Samuel, pe înțelesul copiilor', 'acum 5 ore', true, 'Notif Video');
  add(c, T('Mai devreme', { f: 'Baloo 2', st: 'Bold', sz: 18 }), true);
  item(c, 'bag', 'pink-soft', 'pink', 'Reducere în Shop Kids', 'Heidi – Johanna Spyri: 25 lei în loc de 30 lei', 'ieri', false, 'Notif Shop');
  item(c, 'users', 'violet-soft', 'violetD', 'Comunitatea părinților', 'Alătură-te grupului WhatsApp pentru anunțuri și resurse', 'acum 3 zile', false, 'Notif Comunitate');
  spacer(c);
  const set = F('Notif Settings', 'HORIZONTAL', { justify: 'CENTER', py: 8 }); add(c, set, true); set.appendChild(I(icA.gear, 'muted', 16)); set.itemSpacing = 6; set.appendChild(T('Alege ce notificări primești', { st: 'ExtraBold', sz: 14, c: 'muted' }));
  tab(s, 'Acasă'); return s;
}
function buildSettings() {
  const s = screen(ACC.settings, 0, 0, false); const c = body(s, 18, false); topBar(c, 'Setări');
  group(c, 'Notificări', [
    ['cal', 'Evenimente și înscrieri', { right: 'on', bg: 'yellow-soft', fg: 'yellowD' }],
    ['play', 'Cântece și videoclipuri noi', { right: 'on', bg: 'violet-soft', fg: 'violetD' }],
    ['bag', 'Reduceri în Shop Kids', { right: 'off', bg: 'pink-soft', fg: 'pink' }],
    ['users', 'Comunitatea părinților', { right: 'on', bg: 'violet-soft', fg: 'violetD' }],
  ]);
  group(c, 'Redare', [
    ['play', 'Pornește automat următorul', { right: 'on' }],
    ['wifi', 'Descărcări doar pe Wi-Fi', { right: 'on' }],
    ['tv', 'Calitate video', { right: 'Automat' }],
  ]);
  group(c, 'Aplicație', [
    ['globe', 'Limba', { right: 'Română' }],
    ['text', 'Mărimea textului', { right: 'Normal' }],
    ['info', 'Versiunea aplicației', { right: '1.0', name: 'Setting Versiune' }],
  ]);
  return s;
}
function buildProfile() {
  const s = screen(ACC.profile, 0, 0, false); const c = body(s, 18, false); topBar(c, 'Profil');
  const av = F('Avatar Block', 'VERTICAL', { gap: 8, align: 'CENTER' }); add(c, av, true);
  const a = box('Avatar', 'cyan-soft', 96, 48); a.appendChild(T('DB', { f: 'Baloo 2', st: 'ExtraBold', sz: 34, c: 'cyanD' })); av.appendChild(a);
  const cam = box('Camera', 'paper', 34, 17); cam.strokes = [P('border')]; cam.strokeAlign = 'INSIDE'; cam.strokeWeight = 1.5; cam.appendChild(I(icA.camera, 'ink', 16)); a.appendChild(cam); cam.layoutPositioning = 'ABSOLUTE'; cam.x = 64; cam.y = 64;
  av.appendChild(T('Schimbă poza', { st: 'ExtraBold', sz: 14, c: 'pink-text' }));
  const f = F('Form', 'VERTICAL', { gap: 10 }); add(c, f, true); input(f, 'Nume', 'Daniel Bran'); input(f, 'Email', 'daniel@exemplu.ro'); input(f, 'Telefon (opțional)', '07xx xxx xxx');
  sec(c, 'Copiii mei');
  add(c, T('Îi completăm automat la înscrierea la evenimente. Nu creăm conturi pentru copii.', { st: 'SemiBold', sz: 13, c: 'muted', wrap: true, lh: 140 }), true);
  const kid = F('Child Row', 'HORIZONTAL', { fill: 'paper', r: 18, px: 12, py: 12, gap: 12, align: 'CENTER' }); add(c, kid, true);
  const kb = box('Avatar', 'yellow-soft', 44, 22); kb.appendChild(T('A', { f: 'Baloo 2', st: 'ExtraBold', sz: 20, c: 'yellowD' })); kid.appendChild(kb);
  const kt = F('t', 'VERTICAL', { gap: 1 }); add(kid, kt, true); kt.appendChild(T('Andrei', { st: 'ExtraBold', sz: 15 })); kt.appendChild(T('7 ani', { st: 'SemiBold', sz: 12, c: 'muted' })); kid.appendChild(I(ic.chev, 'muted', 18));
  const addK = F('Add Child', 'HORIZONTAL', { r: 18, px: 12, py: 14, gap: 8, align: 'CENTER', justify: 'CENTER', stroke: 'border', sw: 1.5 }); add(c, addK, true); addK.dashPattern = [6, 4]; addK.appendChild(I(ic.plus, 'pink-text', 18)); addK.appendChild(T('Adaugă un copil', { st: 'ExtraBold', sz: 14, c: 'pink-text' }));
  const pw = F('Change Password', 'HORIZONTAL', { justify: 'CENTER', py: 6 }); add(c, pw, true); pw.appendChild(T('Schimbă parola', { st: 'ExtraBold', sz: 14 }));
  const bar = bottomBar(s); btnP(bar, 'Salvează modificările');
  return s;
}
async function buildAccountScreens() {
  const ref = frameByName('Despre') || frameByName('Contact'); if (!ref) throw new Error('nu găsesc rândul 3 (Despre/Contact)');
  let made = 0;
  for (const [name, fn] of [[ACC.safety, buildSafety], [ACC.enroll, buildEnrollments], [ACC.notif, buildNotifications], [ACC.settings, buildSettings], [ACC.profile, buildProfile]]) {
    if (frameByName(name)) continue; const s = fn(); placeInSection(ref, s, true); made++;
  }
  report.push('   ' + made + ' ecrane noi în rândul 3');
}
async function addSettingsRowToCont() {
  const c = frameByName('Cont'); if (!c) throw new Error('nu găsesc „Cont”');
  const prof = c.findOne(n => n.name === 'Profile'); if (prof && !prof.findOne(n => n.name === 'Edit Hint')) { const ch = I(ic.chev, 'muted', 18); ch.name = 'Edit Hint'; prof.appendChild(ch); }
  const menu2 = c.findOne(n => n.name === 'Menu 2'); if (!menu2 || menu2.findOne(n => n.name === 'Row Setări')) return;
  const logout = menu2.findOne(n => n.name === 'Row Ieși din cont'); const idx = logout ? menu2.children.indexOf(logout) : menu2.children.length;
  const r = F('Row Setări', 'HORIZONTAL', { px: 14, py: 6, gap: 12, align: 'CENTER' }); menu2.insertChild(idx, r); r.layoutSizingHorizontal = 'FILL'; divider(r);
  const b = box('i', 'soft', 34, 11); b.appendChild(I(icA.gear, 'ink', 18)); r.appendChild(b); add(r, T('Setări', { st: 'Bold', sz: 15 }), true); r.appendChild(I(ic.chev, 'muted', 18));
}

// ---------- Playlisturi pe momente + descărcări (v10) ----------
const icP = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  car: '<path d="M5 17H3v-5l2-5h14l2 5v5h-2"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="17" r="2"/><path d="M9.5 17h5M3 12h18"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  timer: '<path d="M10 2h4M12 14l3-3"/><circle cx="12" cy="14" r="8"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  shuffle: '<path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"/><path d="m18 2 4 4-4 4"/><path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2"/><path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"/><path d="m18 14 4 4-4 4"/>',
};
// Cântecele reale, grupate pe momente (durate din site/src/data/music.ts)
const PLAYLISTS = [
  { name: 'Dimineața', sub: 'Cântece vesele pentru o zi bună', icon: 'sun', tone: 'yellow', songs: [['Alo, Alo', 'Eldad Kids · 2:52', 'pink'], ['Laudă', 'Laudă · 3:00', 'yellow'], ['În fiecare zi', 'Eldad Kids · 4:46', 'cyan'], ['Veniți copii de pretutindeni', 'Eldad Kids · 3:15', 'violet']], total: '14 min' },
  { name: 'În mașină', sub: 'Povești cântate pentru drum', icon: 'car', tone: 'cyan', songs: [['Lupta de la Gabaon', 'Povești biblice · 4:14', 'yellow'], ['Învață de la Iov', 'Povești biblice · 3:53', 'cyan'], ['A frânt temeliile morții', 'Eldad & Eldad Kids · 3:52', 'pink'], ['Ce minunat e Dumnezeu', 'Live · 4:30', 'cyan'], ['Alo, Alo', 'Eldad Kids · 2:52', 'pink'], ['Laudă', 'Laudă · 3:00', 'yellow']], total: '22 min' },
  { name: 'La culcare', sub: 'Cântece liniștite pentru seară', icon: 'moon', tone: 'violet', songs: [['Mare și Sfânt', 'Închinare · 3:46', 'violet'], ['Dorința mea', 'Închinare · 3:50', 'pink'], ['Azi mă închin', 'Colind · 3:52', 'yellow']], total: '11 min' },
];
const PL = { list: 'Playlist · La culcare', timer: 'Playlist · Temporizator', downloads: 'Descărcările mele' };
function playlistCard(pl, w = 200) {
  const night = pl.icon === 'moon';
  const card = F('Playlist Card ' + pl.name, 'VERTICAL', { fill: night ? '#2b2350' : TONE[pl.tone][0], r: 24, px: 16, py: 16, gap: 10 });
  card.counterAxisSizingMode = 'FIXED'; card.resize(w, 120); card.primaryAxisSizingMode = 'AUTO'; card.clipsContent = false;
  const b = box('Icon', night ? '#3d3270' : 'paper', 44, 15); b.appendChild(I(icP[pl.icon], night ? 'yellow' : TONE[pl.tone][1], 22, night)); card.appendChild(b);
  const tx = F('t', 'VERTICAL', { gap: 2 }); card.appendChild(tx); tx.layoutSizingHorizontal = 'FILL';
  tx.appendChild(T(pl.name, { f: 'Baloo 2', st: 'ExtraBold', sz: 20, c: night ? 'paper' : 'ink' }));
  tx.appendChild(T(pl.songs.length + ' cântece · ' + pl.total, { st: 'Bold', sz: 12, c: night ? 'border' : 'muted' }));
  return card;
}
function playlistsRow(name) {
  const row = F(name, 'HORIZONTAL', { gap: 12 }); row.clipsContent = true;
  PLAYLISTS.forEach(pl => row.appendChild(playlistCard(pl)));
  row.counterAxisSizingMode = 'AUTO'; row.counterAxisAlignItems = 'MIN';
  return row;
}
function songRowInst(parent, title, meta) {
  const kT = propKey(SONG, 'Titlu'), kM = propKey(SONG, 'Detalii');
  const r = SONG.createInstance(); parent.appendChild(r); r.layoutSizingHorizontal = 'FILL'; r.setProperties({ [kT]: title, [kM]: meta }); return r;
}
function buildPlaylist() {
  const pl = PLAYLISTS[2];
  const s = screen(PL.list, 0, 0, false); const c = body(s, 18, false);
  topBar(c, 'Playlist');
  const hero = F('Playlist Hero', 'VERTICAL', { fill: '#2b2350', r: 28, px: 20, py: 22, gap: 12 }); add(c, hero, true);
  const art = F('Art', 'HORIZONTAL', { gap: 10, align: 'CENTER' }); hero.appendChild(art);
  art.appendChild(I(ic.star, 'yellow', 18, true)); const mb = box('Moon', '#3d3270', 72, 36); mb.appendChild(I(icP.moon, 'yellow', 36, true)); art.appendChild(mb); art.appendChild(I(ic.star, 'yellow', 14, true));
  hero.appendChild(T(pl.name, { f: 'Baloo 2', st: 'ExtraBold', sz: 32, c: 'paper' }));
  add(hero, T(pl.sub + ' · ' + pl.songs.length + ' cântece · ' + pl.total, { st: 'SemiBold', sz: 14, c: 'border', wrap: true }), true);
  const acts = F('Actions', 'HORIZONTAL', { gap: 10, align: 'CENTER' }); add(hero, acts, true);
  const play = F('Play All', 'HORIZONTAL', { fill: 'pink', r: 24, px: 18, py: 12, gap: 8, align: 'CENTER' }); play.appendChild(I(ic.play, 'paper', 16, true)); play.appendChild(T('Ascultă tot', { st: 'ExtraBold', sz: 16, c: 'paper' })); acts.appendChild(play);
  const sh = box('Shuffle', '#3d3270', 44, 22); sh.appendChild(I(icP.shuffle, 'paper', 20)); acts.appendChild(sh);
  const dl = box('Download', '#3d3270', 44, 22); dl.appendChild(I(icP.download, 'paper', 20)); acts.appendChild(dl);
  const timer = F('Sleep Timer', 'HORIZONTAL', { fill: 'violet-soft', r: 18, px: 14, py: 12, gap: 10, align: 'CENTER' }); add(c, timer, true);
  timer.appendChild(I(icP.timer, 'violetD', 20)); const tt = F('t', 'VERTICAL', { gap: 1 }); add(timer, tt, true); tt.appendChild(T('Temporizator de somn', { st: 'ExtraBold', sz: 15 })); tt.appendChild(T('Muzica se oprește singură, încet', { st: 'SemiBold', sz: 12, c: 'muted' }));
  const val = F('Value', 'HORIZONTAL', { fill: 'paper', r: 12, px: 10, py: 6 }); val.appendChild(T('20 min', { st: 'ExtraBold', sz: 13, c: 'violetD' })); timer.appendChild(val);
  sec(c, 'Cântece');
  const list = F('Songs', 'VERTICAL', { gap: 6 }); add(c, list, true); pl.songs.forEach(([t, m]) => songRowInst(list, t, m));
  const dlc = F('Download Card', 'HORIZONTAL', { fill: 'paper', r: 18, px: 14, py: 12, gap: 10, align: 'CENTER', stroke: 'border' }); add(c, dlc, true);
  dlc.appendChild(I(icP.download, 'ink', 20)); const dt = F('t', 'VERTICAL', { gap: 1 }); add(dlc, dt, true); dt.appendChild(T('Descarcă pentru drum', { st: 'ExtraBold', sz: 15 })); dt.appendChild(T('Se ascultă și fără internet', { st: 'SemiBold', sz: 12, c: 'muted' })); dlc.appendChild(toggle(false));
  sec(c, 'Alte momente');
  const more = playlistsRow('Other Playlists'); add(c, more, true); more.children.filter(k => k.name === 'Playlist Card La culcare').forEach(k => k.remove());
  mini(s); tab(s, 'Muzică'); return s;
}
async function buildTimerSheet() {
  const src = frameByName(PL.list); if (!src) throw new Error('lipsește ecranul playlistului');
  const s = src.clone(); s.name = PL.timer; s.primaryAxisSizingMode = 'FIXED'; s.resize(390, VH); s.clipsContent = true; s.numberOfFixedChildren = 0;
  const scrim = figma.createRectangle(); scrim.name = 'Scrim'; s.appendChild(scrim); scrim.layoutPositioning = 'ABSOLUTE'; scrim.resize(390, VH); scrim.x = 0; scrim.y = 0; scrim.fills = [{ type: 'SOLID', color: hx(HEX.ink), opacity: 0.55 }];
  const sh = F('Bottom Sheet · Temporizator', 'VERTICAL', { fill: 'paper', px: 20, gap: 14 }); sh.paddingTop = 12; sh.paddingBottom = 34; sh.topLeftRadius = sh.topRightRadius = 32;
  s.appendChild(sh); sh.layoutPositioning = 'ABSOLUTE'; sh.counterAxisSizingMode = 'FIXED'; sh.resize(390, 100); sh.primaryAxisSizingMode = 'AUTO';
  const hd = figma.createRectangle(); hd.name = 'Handle'; hd.resize(44, 5); hd.cornerRadius = 3; hd.fills = [P('border')]; sh.appendChild(hd); sh.counterAxisAlignItems = 'CENTER';
  add(sh, T('Oprește muzica după…', { f: 'Baloo 2', st: 'ExtraBold', sz: 24, center: true }), true);
  add(sh, T('Muzica se stinge încet în ultimele 30 de secunde, ca să nu trezească pe nimeni.', { st: 'SemiBold', sz: 14, c: 'muted', center: true, wrap: true, lh: 140 }), true);
  const opts = F('Options', 'VERTICAL', { gap: 8 }); add(sh, opts, true);
  ['10 minute', '15 minute', '20 minute', '30 minute', 'La finalul cântecului', 'Oprit'].forEach(l => {
    const on = l === '20 minute';
    const r = F('Timer ' + l, 'HORIZONTAL', { fill: on ? 'violet-soft' : 'paper', r: 16, px: 16, py: 13, gap: 10, align: 'CENTER', stroke: on ? 'violet' : 'border', sw: on ? 2 : 1 }); add(opts, r, true);
    add(r, T(l, { st: on ? 'ExtraBold' : 'Bold', sz: 15 }), true); if (on) r.appendChild(I(ic.check, 'violetD', 18));
  });
  sh.x = 0; sh.y = VH - sh.height;
  return s;
}
function buildDownloads() {
  const s = screen(PL.downloads, 0, 0, false); const c = body(s, 18, false); topBar(c, 'Descărcări');
  const st = F('Storage', 'VERTICAL', { fill: 'paper', r: 22, px: 16, py: 16, gap: 10 }); add(c, st, true);
  const sr = F('Head', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(st, sr, true); sr.appendChild(T('Pe acest telefon', { st: 'ExtraBold', sz: 15 })); sr.appendChild(T('9 cântece · 1 video', { st: 'Bold', sz: 13, c: 'muted' }));
  const bar = figma.createFrame(); bar.name = 'Storage Bar'; bar.resize(318, 10); bar.cornerRadius = 5; bar.fills = [P('soft')]; const a = figma.createRectangle(); a.resize(60, 10); a.fills = [P('cyan')]; const b2 = figma.createRectangle(); b2.resize(40, 10); b2.x = 60; b2.fills = [P('violet')]; bar.appendChild(a); bar.appendChild(b2); st.appendChild(bar); bar.layoutSizingHorizontal = 'FILL';
  const lg = F('Legend', 'HORIZONTAL', { gap: 14 }); st.appendChild(lg);
  [['cyan', 'Cântece'], ['violet', 'Video']].forEach(([cl, l]) => { const it = F('Item', 'HORIZONTAL', { gap: 6, align: 'CENTER' }); const d = figma.createEllipse(); d.resize(10, 10); d.fills = [P(cl)]; it.appendChild(d); it.appendChild(T(l, { st: 'Bold', sz: 12, c: 'muted' })); lg.appendChild(it); });
  group(c, null, [['wifi', 'Descarcă doar pe Wi-Fi', { right: 'on', sub: 'Ca să nu consume datele mobile' }]]);
  sec(c, 'Playlisturi');
  const pr = F('Downloaded Playlist', 'HORIZONTAL', { fill: 'paper', r: 18, px: 12, py: 12, gap: 12, align: 'CENTER' }); add(c, pr, true);
  const pb = box('Icon', 'cyan-soft', 48, 14); pb.appendChild(I(icP.car, 'cyanD', 24)); pr.appendChild(pb);
  const pt = F('t', 'VERTICAL', { gap: 2 }); add(pr, pt, true); pt.appendChild(T('În mașină', { st: 'ExtraBold', sz: 15 })); pt.appendChild(T('6 cântece · descărcat', { st: 'SemiBold', sz: 12, c: 'muted' }));
  const ok = box('Done', '#dff3e1', 32, 16); ok.appendChild(I(ic.check, HEX.success, 16)); pr.appendChild(ok);
  sec(c, 'Video');
  const vr = F('Downloading Video', 'HORIZONTAL', { fill: 'paper', r: 18, px: 10, py: 10, gap: 12, align: 'CENTER' }); add(c, vr, true);
  vr.appendChild(videoThumb(110, 62, 12, 26)); const vt = F('Info', 'VERTICAL', { gap: 6 }); add(vr, vt, true); vt.appendChild(T('Samuel', { st: 'ExtraBold', sz: 15 }));
  const pg = figma.createFrame(); pg.name = 'Progress'; pg.resize(150, 6); pg.cornerRadius = 3; pg.fills = [P('soft')]; const pf = figma.createRectangle(); pf.resize(90, 6); pf.fills = [P('violet')]; pg.appendChild(pf); vt.appendChild(pg); pg.layoutSizingHorizontal = 'FILL';
  vt.appendChild(T('Se descarcă · 60%', { st: 'Bold', sz: 12, c: 'muted' }));
  const x = box('Cancel', 'soft', 32, 16); x.appendChild(I(ic.x, 'muted', 16)); vr.appendChild(x);
  const note = F('Note', 'HORIZONTAL', { fill: 'cyan-soft', r: 16, px: 14, py: 12, gap: 10 }); add(c, note, true); note.appendChild(I(ic.shield, 'cyanD', 18));
  add(note, T('Descărcările rămân doar în aplicație și se pot asculta și în Modul copil.', { st: 'SemiBold', sz: 13, wrap: true, lh: 140 }), true);
  const del = F('Delete All', 'HORIZONTAL', { justify: 'CENTER', py: 8 }); add(c, del, true); del.appendChild(T('Șterge toate descărcările', { st: 'ExtraBold', sz: 14, c: 'pink-text' }));
  tab(s, 'Cont'); return s;
}
async function buildPlaylistScreens() {
  const ref = frameByName('Player video') || frameByName('Video'); if (!ref) throw new Error('nu găsesc rândul 2 (Video)');
  let made = 0;
  if (!frameByName(PL.list)) { placeInSection(ref, buildPlaylist(), true); made++; }
  if (!frameByName(PL.timer)) { const t = await buildTimerSheet(); placeInSection(ref, t, true); made++; }
  if (!frameByName(PL.downloads)) { const ref3 = frameByName('Editare profil') || frameByName('Despre'); placeInSection(ref3, buildDownloads(), true); made++; }
  report.push('   ' + made + ' ecrane noi');
}
function insertBefore(content, beforeName, nodes) {
  const ref = content.children.find(k => k.name === beforeName); let idx = ref ? content.children.indexOf(ref) : content.children.length;
  for (const n of nodes) { content.insertChild(idx++, n); n.layoutSizingHorizontal = 'FILL'; }
}
function sectionTitle(t, link) { const r = F('Section · ' + t, 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); r.appendChild(T(t, { f: 'Baloo 2', st: 'Bold', sz: 21 })); if (link) r.appendChild(T(link, { st: 'ExtraBold', sz: 14, c: 'pink-text' })); return r; }
async function addPlaylistsToScreens() {
  const home = frameByName('Home'); const hc = home && home.children.find(k => k.name === 'Content');
  if (hc && !hc.findOne(n => n.name === 'Home Playlists')) insertBefore(hc, 'Section · Cântece noi', [sectionTitle('Pentru fiecare moment'), playlistsRow('Home Playlists')]);
  const mus = frameByName('Muzică'); const mc = mus && mus.children.find(k => k.name === 'Content');
  if (mc && !mc.findOne(n => n.name === 'Music Playlists')) { const f = mc.children.find(k => k.name === 'Filters'); const idx = f ? mc.children.indexOf(f) + 1 : 2; const row = playlistsRow('Music Playlists'); mc.insertChild(idx, row); row.layoutSizingHorizontal = 'FILL'; }
  const cont = frameByName('Cont'); const menu = cont && cont.findOne(n => n.name === 'Menu');
  if (menu && !menu.findOne(n => n.name === 'Row Descărcările mele')) {
    const fav = menu.findOne(n => n.name === 'Row Favorite'); const idx = fav ? menu.children.indexOf(fav) + 1 : menu.children.length;
    const r = F('Row Descărcările mele', 'HORIZONTAL', { px: 14, py: 6, gap: 12, align: 'CENTER' }); menu.insertChild(idx, r); r.layoutSizingHorizontal = 'FILL'; divider(r);
    const b = box('i', 'cyan-soft', 34, 11); b.appendChild(I(icP.download, 'cyanD', 18)); r.appendChild(b); add(r, T('Descărcările mele', { st: 'Bold', sz: 15 }), true); r.appendChild(I(ic.chev, 'muted', 18));
  }
}

// Cardurile de playlist ieșiseră turtite (înălțime fixă): le face să-și urmeze conținutul.
async function repairPlaylistRows() {
  let n = 0;
  for (const s of screensOnPage()) {
    if (!('findAll' in s)) continue;
    for (const card of s.findAll(k => k.type === 'FRAME' && k.name.indexOf('Playlist Card ') === 0)) { card.primaryAxisSizingMode = 'AUTO'; card.clipsContent = false; n++; }
    for (const row of s.findAll(k => k.type === 'FRAME' && ['Home Playlists', 'Music Playlists', 'Other Playlists'].indexOf(k.name) >= 0)) { row.counterAxisSizingMode = 'AUTO'; row.counterAxisAlignItems = 'MIN'; }
  }
  report.push('   ' + n + ' carduri de playlist reparate');
}

// ---------- Design System (v11): pagină separată, nu atinge ecranele ----------
const DS_PAGE = '🎨 Design System';
const DS_NEW_COLORS = { cyanD: 'cyan-dark', yellowD: 'yellow-dark', violetD: 'violet-dark', success: 'success', night: 'night' };
const DS_COLORS = [
  ['Neutre', [['ink', 'Text principal, chip activ, mini player'], ['muted', 'Text secundar, iconițe inactive'], ['warm', 'Fundalul ecranelor'], ['paper', 'Carduri, câmpuri, tab bar'], ['soft', 'Separatoare, stări apăsate'], ['border', 'Contururi: câmpuri, chipuri, butoane secundare']]],
  ['Brand', [['pink', 'CTA principal, tab activ'], ['pink-text', 'Linkuri, prețuri, erori, buton apăsat'], ['pink-soft', 'Fundal tab activ, badge-uri']]],
  ['Tonuri de conținut', [['cyan', 'Accent Muzică'], ['cyan-soft', 'Fundal copertă cyan'], ['cyanD', 'Iconițe pe cyan-soft'], ['yellow', 'Accent Povești, evenimente'], ['yellow-soft', 'Fundal copertă galbenă'], ['yellowD', 'Iconițe pe yellow-soft'], ['violet', 'Accent Video, comunitate'], ['violet-soft', 'Fundal copertă violet'], ['violetD', 'Iconițe pe violet-soft']]],
  ['Stări și teme', [['success', 'Succes, comutator pornit'], ['night', 'Tema de noapte (La culcare)']]],
];
const DS_TEXT = [
  ['Display', 'Baloo 2', 'ExtraBold', 32, 105, 'Titlul paginii, Welcome', 'Bună dimineața, Daniel'],
  ['H1', 'Baloo 2', 'ExtraBold', 28, 110, 'Titlu de detaliu: poveste, eveniment', 'David și uriașul Goliat'],
  ['H2', 'Baloo 2', 'Bold', 21, 120, 'Titluri de secțiune', 'Pentru fiecare moment'],
  ['Card title', 'Baloo 2', 'ExtraBold', 20, 110, 'Titluri de card, prețuri', 'La culcare'],
  ['Reading', 'Nunito', 'Regular', 17, 155, 'Textul poveștilor', 'Cu mult timp în urmă, poporul Israel era pregătit de luptă împotriva filistenilor.'],
  ['Body', 'Nunito', 'SemiBold', 15, 140, 'Descrieri', 'Cântece liniștite pentru seară, cu temporizator de somn.'],
  ['Body small', 'Nunito', 'SemiBold', 14, 140, 'Texte secundare, note', 'Muzica se oprește singură, încet.'],
  ['Label', 'Nunito', 'Bold', 13, 130, 'Etichete de câmp, chipuri', 'Adresa de email'],
  ['Caption', 'Nunito', 'SemiBold', 12, 130, 'Metadate: durată, vârstă', 'Închinare · 3:46'],
  ['Button', 'Nunito', 'ExtraBold', 19, 120, 'Buton principal (contrast pe roz)', 'Creează cont'],
  ['Button small', 'Nunito', 'ExtraBold', 16, 120, 'Buton secundar, acțiuni mici', 'Am deja cont'],
];
const DS_SPACE = [['space-2xs', 4, 'Între titlu și metadate'], ['space-xs', 6, 'Între rândurile de cântec'], ['space-sm', 8, 'Între chipuri, iconiță și text'], ['space-md', 12, 'Grilă, padding în rând'], ['space-lg', 16, 'Padding de card'], ['space-xl', 20, 'Marginea laterală a ecranului'], ['space-2xl', 24, 'Între secțiunile paginii'], ['safe-top', 54, 'Zona de sus (status bar)'], ['safe-bottom', 34, 'Indicatorul home']];
const DS_RADIUS = [['radius-sm', 10, 'Badge-uri'], ['radius-md', 16, 'Câmpuri, coperți mici'], ['radius-lg', 22, 'Carduri, dale'], ['radius-xl', 28, 'Hero, foi de jos'], ['radius-pill', 26, 'Butoane de 52 px']];
let DSP = null; const STY = {};
HEX.night = '#2b2350';

async function dsPage() {
  if (DSP) return DSP;
  DSP = figma.root.children.find(p => p.name === DS_PAGE);
  if (!DSP) { DSP = figma.createPage(); DSP.name = DS_PAGE; }
  await figma.setCurrentPageAsync(DSP);
  return DSP;
}
function dsFind(name) { return DSP.children.find(n => n.name === name); }
function dsLum(h) { const c = hx(h); const f = v => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); }
function dsRatio(a, b) { const x = dsLum(a), y = dsLum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
function dsVerdict(r) { return r >= 4.5 ? 'AA' : r >= 3 ? 'AA text mare' : 'doar decor'; }

async function dsVariables() {
  HEX.night = '#2b2350';
  const coll = await figma.variables.getVariableCollectionByIdAsync(V.ink.variableCollectionId);
  const existing = await figma.variables.getLocalVariablesAsync('COLOR');
  let made = 0;
  for (const k in DS_NEW_COLORS) {
    let v = existing.find(x => x.name === DS_NEW_COLORS[k]);
    if (!v) { v = figma.variables.createVariable(DS_NEW_COLORS[k], coll, 'COLOR'); v.setValueForMode(coll.defaultModeId, Object.assign(hx(HEX[k]), { a: 1 })); made++; }
    V[k] = v;
  }
  if (BORDER) V.border = BORDER;
  const colls = await figma.variables.getLocalVariableCollectionsAsync();
  let sp = colls.find(c => c.name === 'Eldad Spacing');
  if (!sp) sp = figma.variables.createVariableCollection('Eldad Spacing');
  const floats = await figma.variables.getLocalVariablesAsync('FLOAT');
  for (const [name, val] of DS_SPACE.concat(DS_RADIUS)) {
    if (floats.find(x => x.name === name && x.variableCollectionId === sp.id)) continue;
    const v = figma.variables.createVariable(name, sp, 'FLOAT'); v.setValueForMode(sp.modes[0].modeId, val);
    v.scopes = name.indexOf('radius') === 0 ? ['CORNER_RADIUS'] : ['GAP', 'WIDTH_HEIGHT']; made++;
  }
  report.push('   ' + made + ' variabile noi (culori + spațiere și raze)');
}

async function dsTextStyles() {
  const have = await figma.getLocalTextStylesAsync(); let made = 0;
  for (const [name, fam, st, sz, lh] of DS_TEXT) {
    const full = 'Eldad/' + name; let s = have.find(x => x.name === full);
    if (!s) { s = figma.createTextStyle(); s.name = full; s.fontName = { family: fam, style: st }; s.fontSize = sz; s.lineHeight = { unit: 'PERCENT', value: lh }; made++; }
    STY[name] = s;
  }
  report.push('   ' + made + ' stiluri de text noi (Eldad/…)');
}
async function TS(s, styleName, o = {}) {
  const d = DS_TEXT.find(x => x[0] === styleName);
  const t = T(s, Object.assign({ f: d[1], st: d[2], sz: d[3], lh: d[4] }, o));
  if (STY[styleName]) { try { await t.setTextStyleIdAsync(STY[styleName].id); } catch (e) { } if (o.c) t.fills = [P(o.c)]; }
  return t;
}

async function dsDoc(name, title, sub) {
  await dsPage();
  const old = dsFind(name); if (old) old.remove();
  const f = F(name, 'VERTICAL', { fill: 'paper', r: 32, px: 56, py: 56, gap: 36 });
  f.counterAxisSizingMode = 'FIXED'; f.resize(1240, 100); f.primaryAxisSizingMode = 'AUTO'; DSP.appendChild(f);
  const h = F('Header', 'VERTICAL', { gap: 8 }); add(f, h, true);
  h.appendChild(T('ELDAD KIDS · DESIGN SYSTEM', { st: 'ExtraBold', sz: 13, c: 'pink-text' }));
  h.appendChild(await TS(title, 'Display'));
  if (sub) add(h, await TS(sub, 'Body', { c: 'muted', wrap: true }), true);
  return f;
}
function dsWrap(p, name, gap = 16) { const w = F(name, 'HORIZONTAL', { gap }); w.layoutWrap = 'WRAP'; w.counterAxisSpacing = gap; add(p, w, true); return w; }
async function dsGroupTitle(p, t, sub) { const g = F('Group · ' + t, 'VERTICAL', { gap: 4 }); add(p, g, true); g.appendChild(await TS(t, 'H2')); if (sub) add(g, await TS(sub, 'Body small', { c: 'muted', wrap: true }), true); }

async function dsCover() {
  const f = await dsDoc('DS · Copertă', 'Design System', 'Fundațiile și componentele aplicației Eldad Kids. Culorile și spațierile sunt variabile Figma, textele folosesc stilurile Eldad/…, iar componentele au toate stările documentate în docs/app-handoff.md.');
  const lr = F('Logo Row', 'HORIZONTAL', { gap: 24, align: 'CENTER' }); add(f, lr, true); lr.appendChild(logo(220));
  lr.appendChild(T('Versiunea 1.0 · 11.11.2026', { st: 'Bold', sz: 15, c: 'muted' }));
  await dsGroupTitle(f, 'Principii');
  const w = dsWrap(f, 'Principles');
  const pr = [['pink', 'heart', 'Cald și jucăuș', 'Forme rotunjite, culori vii pe fundal cald, fonturi prietenoase (Baloo 2 și Nunito).'], ['cyan', 'shield', 'Sigur pentru copii', 'Fără linkuri externe în Modul copil, poartă pentru părinți, pauză blândă la final.'], ['yellow', 'star', 'Simplu de atins', 'Ținte de minim 44 px, butoane de 52 px, texte mari, o acțiune principală pe ecran.'], ['violet', 'sparkle', 'Plat, fără umbre', 'Separarea vine din culoare și spațiu. Doar foaia de jos stă peste un fundal întunecat.']];
  for (const [tone, icon, t, d] of pr) {
    const c = F('Principle ' + t, 'VERTICAL', { fill: TONE[tone][0], r: 24, px: 20, py: 20, gap: 10 }); c.counterAxisSizingMode = 'FIXED'; c.resize(266, 100); c.primaryAxisSizingMode = 'AUTO'; w.appendChild(c);
    const b = box('Icon', 'paper', 44, 14); b.appendChild(I(ic[icon], TONE[tone][1], 22)); c.appendChild(b);
    c.appendChild(await TS(t, 'Card title')); add(c, await TS(d, 'Body small', { wrap: true }), true);
  }
}

async function dsColors() {
  const f = await dsDoc('DS · Culori', 'Culori', 'Toate culorile sunt variabile în colecția Eldad Colors. Contrastul e calculat pentru text de culoarea respectivă pe alb (paper); pentru culorile de fundal contează textul pus pe ele.');
  for (const [g, list] of DS_COLORS) {
    await dsGroupTitle(f, g);
    const w = dsWrap(f, 'Swatches ' + g);
    for (const [k, use] of list) {
      const hex = HEX[k]; const c = F('Swatch ' + k, 'VERTICAL', { fill: 'paper', r: 20, stroke: 'border', sw: 1 }); c.counterAxisSizingMode = 'FIXED'; c.resize(214, 100); c.primaryAxisSizingMode = 'AUTO'; c.clipsContent = true; w.appendChild(c);
      const sw = F('Color', 'HORIZONTAL', { fill: k }); sw.primaryAxisSizingMode = 'FIXED'; sw.counterAxisSizingMode = 'FIXED'; sw.resize(214, 92); add(c, sw, true);
      const tx = F('Info', 'VERTICAL', { px: 14, py: 12, gap: 3 }); add(c, tx, true);
      tx.appendChild(T((DS_NEW_COLORS[k] || k), { st: 'ExtraBold', sz: 15 }));
      tx.appendChild(T(hex.toUpperCase(), { st: 'Bold', sz: 12, c: 'muted' }));
      add(tx, T(use, { st: 'SemiBold', sz: 12, c: 'muted', wrap: true, lh: 135 }), true);
      const r = dsRatio(hex, HEX.paper);
      const bg = r >= 4.5 ? '#dff3e1' : r >= 3 ? HEX['yellow-soft'] : HEX.soft;
      const bd = F('Contrast', 'HORIZONTAL', { fill: bg, r: 8, px: 8, py: 3 }); tx.appendChild(bd);
      bd.appendChild(T(r.toFixed(1) + ':1 pe alb · ' + dsVerdict(r), { st: 'Bold', sz: 11, c: r >= 3 ? 'ink' : 'muted' }));
    }
  }
}

async function dsType() {
  const f = await dsDoc('DS · Tipografie', 'Tipografie', 'Două fonturi Google: Baloo 2 pentru titluri, Nunito pentru text. Stilurile se numesc Eldad/… și respectă mărirea textului din sistem (Dynamic Type / Font scale).');
  for (const [name, fam, st, sz, lh, use, sample] of DS_TEXT) {
    const r = F('Type ' + name, 'HORIZONTAL', { gap: 32, py: 18, align: 'CENTER' }); add(f, r, true); divider(r);
    const m = F('Meta', 'VERTICAL', { gap: 3 }); m.counterAxisSizingMode = 'FIXED'; m.resize(300, 10); m.primaryAxisSizingMode = 'AUTO'; r.appendChild(m);
    m.appendChild(T('Eldad/' + name, { st: 'ExtraBold', sz: 15 }));
    m.appendChild(T(fam + ' ' + st + ' · ' + sz + ' / ' + lh + '%', { st: 'Bold', sz: 12, c: 'muted' }));
    add(m, T(use, { st: 'SemiBold', sz: 12, c: 'muted', wrap: true }), true);
    add(r, await TS(sample, name, { wrap: true }), true);
  }
}

async function dsSpacing() {
  const f = await dsDoc('DS · Spațiere și raze', 'Spațiere și raze', 'Valorile sunt variabile în colecția Eldad Spacing. Marginea laterală e 20 px pe toate ecranele (lățime utilă 350 px la 390 px).');
  await dsGroupTitle(f, 'Spațiere');
  for (const [n, v, use] of DS_SPACE) {
    const r = F('Space ' + n, 'HORIZONTAL', { gap: 20, align: 'CENTER' }); add(f, r, true);
    const l = F('Label', 'VERTICAL'); l.counterAxisSizingMode = 'FIXED'; l.resize(180, 10); l.primaryAxisSizingMode = 'AUTO'; r.appendChild(l); l.appendChild(T(n, { st: 'ExtraBold', sz: 14 })); l.appendChild(T(v + ' px', { st: 'Bold', sz: 12, c: 'muted' }));
    const bar = box('Bar', 'pink-soft', v * 4, 6, 28); bar.strokes = [P('pink')]; bar.strokeWeight = 1; bar.strokeAlign = 'INSIDE'; r.appendChild(bar);
    r.appendChild(T(use, { st: 'SemiBold', sz: 13, c: 'muted' }));
  }
  await dsGroupTitle(f, 'Raze', 'Designul e plat: fără umbre. Raze mari, prietenoase.');
  const w = dsWrap(f, 'Radii', 24);
  for (const [n, v, use] of DS_RADIUS) {
    const c = F('Radius ' + n, 'VERTICAL', { gap: 10 }); w.appendChild(c);
    const b = box('Shape', 'violet-soft', 140, v, 104); b.strokes = [P('violet')]; b.strokeWeight = 1.5; b.strokeAlign = 'INSIDE'; c.appendChild(b);
    c.appendChild(T(n + ' · ' + v + ' px', { st: 'ExtraBold', sz: 14 })); c.appendChild(T(use, { st: 'SemiBold', sz: 12, c: 'muted' }));
  }
  await dsGroupTitle(f, 'Suprapuneri');
  const ov = F('Scrim sample', 'HORIZONTAL', { fill: 'ink', r: 22, px: 20, py: 20, gap: 12, align: 'CENTER' }); ov.opacity = 1; add(f, ov, true);
  ov.fills = [{ type: 'SOLID', color: hx(HEX.ink), opacity: 0.55 }];
  ov.appendChild(T('Scrim: #17171D la 55%, doar sub foile de jos și dialoguri', { st: 'Bold', sz: 14, c: 'paper' }));
}

async function dsIcons() {
  const f = await dsDoc('DS · Iconițe', 'Iconițe', 'Stil Lucide: contur 2 px, capete rotunjite, grilă 24 px. Mărimi: 18 / 20 / 22 / 24 px. Pe fundaluri -soft, iconița folosește nuanța închisă a tonului.');
  const seen = {}; const all = [];
  for (const set of [ic, typeof icP !== 'undefined' ? icP : {}, typeof icA !== 'undefined' ? icA : {}, typeof icK !== 'undefined' ? icK : {}]) for (const k in set) { if (seen[set[k]]) continue; seen[set[k]] = 1; all.push([k, set[k]]); }
  const w = dsWrap(f, 'Icon Grid', 12);
  for (const [k, svg] of all) {
    const c = F('Icon ' + k, 'VERTICAL', { fill: 'warm', r: 16, py: 14, gap: 8, align: 'CENTER' }); c.counterAxisSizingMode = 'FIXED'; c.resize(100, 10); c.primaryAxisSizingMode = 'AUTO'; w.appendChild(c);
    try { c.appendChild(I(svg, 'ink', 28)); } catch (e) { }
    c.appendChild(T(k, { st: 'Bold', sz: 11, c: 'muted' }));
  }
  report.push('   ' + all.length + ' iconițe');
}

// --- componente cu stări ---
function dsComp(frame, name) { const c = figma.createComponentFromNode(frame); c.name = name; return c; }
function dsTextProp(c, t, label, val) { const key = c.addComponentProperty(label, 'TEXT', val); t.componentPropertyReferences = { characters: key }; }
function dsSpinner(col) { const s = figma.createEllipse(); s.name = 'Spinner'; s.resize(22, 22); s.arcData = { startingAngle: 0, endingAngle: Math.PI * 1.5, innerRadius: 0.76 }; s.fills = [P(col)]; return s; }
async function dsSet(p, title, desc, comps, cols, cellW) {
  const blk = F('Block · ' + title, 'VERTICAL', { gap: 14 }); add(p, blk, true);
  blk.appendChild(await TS(title, 'H2')); add(blk, await TS(desc, 'Body small', { c: 'muted', wrap: true }), true);
  const set = figma.combineAsVariants(comps, blk); set.name = title;
  set.layoutMode = 'HORIZONTAL'; set.layoutWrap = 'WRAP'; set.itemSpacing = 24; set.counterAxisSpacing = 24;
  set.paddingLeft = set.paddingRight = set.paddingTop = set.paddingBottom = 24;
  set.primaryAxisSizingMode = 'FIXED'; set.resize(cols * cellW + (cols - 1) * 24 + 48 + 8, 100);
  set.counterAxisSizingMode = 'AUTO'; set.clipsContent = false;
  set.fills = [P('warm')]; set.cornerRadius = 20; set.strokes = [P('violet')]; set.strokeWeight = 1.5; set.dashPattern = [8, 6];
  set.description = desc;
  return set;
}
function dsButton(type, state) {
  const bg = { Primary: state === 'Pressed' ? 'pink-text' : 'pink', Secondary: state === 'Pressed' ? 'soft' : 'paper', Ghost: state === 'Pressed' ? 'pink-soft' : null }[type];
  const col = type === 'Primary' ? 'paper' : type === 'Secondary' ? 'ink' : 'pink-text';
  const f = F('b', 'HORIZONTAL', { fill: bg, r: 26, px: 24, align: 'CENTER', justify: 'CENTER', gap: 10, stroke: type === 'Secondary' ? 'border' : null });
  f.primaryAxisSizingMode = 'FIXED'; f.counterAxisSizingMode = 'FIXED'; f.resize(240, 52);
  const t = T('Continuă', { st: 'ExtraBold', sz: type === 'Primary' ? 19 : 16, c: col }); f.appendChild(t);
  if (state === 'Loading') { t.visible = false; f.appendChild(dsSpinner(col)); }
  if (state === 'Disabled') f.opacity = 0.4;
  const c = dsComp(f, 'Type=' + type + ', State=' + state); dsTextProp(c, t, 'Etichetă', 'Continuă'); return c;
}
function dsInput(state) {
  const f = F('i', 'VERTICAL', { gap: 8 }); f.counterAxisSizingMode = 'FIXED'; f.resize(320, 10); f.primaryAxisSizingMode = 'AUTO';
  const lab = T('Email', { st: 'Bold', sz: 13 }); f.appendChild(lab);
  const st = { Focus: ['pink', 2], Error: ['pink-text', 2] }[state] || ['border', 1.5];
  const fld = F('Field', 'HORIZONTAL', { fill: state === 'Disabled' ? 'soft' : 'paper', r: 16, px: 16, gap: 10, align: 'CENTER', stroke: st[0], sw: st[1] }); add(f, fld, true);
  fld.counterAxisSizingMode = 'FIXED'; fld.resize(320, 52); fld.layoutSizingHorizontal = 'FILL';
  fld.appendChild(I(ic.mail, state === 'Focus' ? 'pink-text' : 'muted', 20));
  const empty = state === 'Default' || state === 'Disabled';
  const t = T(empty ? 'ex. daniel@exemplu.ro' : 'daniel@exemplu.ro', { st: 'SemiBold', sz: 16, c: empty ? 'muted' : 'ink' }); fld.appendChild(t);
  if (state === 'Focus') { const cr = figma.createRectangle(); cr.name = 'Caret'; cr.resize(2, 22); cr.fills = [P('pink')]; fld.appendChild(cr); }
  if (state === 'Error') f.appendChild(errorText('Adresa de email nu pare corectă'));
  const c = dsComp(f, 'State=' + state); dsTextProp(c, lab, 'Etichetă', 'Email'); dsTextProp(c, t, 'Text', t.characters); return c;
}
function dsChip(on) {
  const f = F('c', 'HORIZONTAL', { fill: on ? 'ink' : 'paper', r: 18, px: 14, py: 8, stroke: on ? null : 'border', sw: 1 });
  const t = T('Închinare', { st: 'Bold', sz: 13, c: on ? 'paper' : 'ink' }); f.appendChild(t);
  const c = dsComp(f, 'Selectat=' + (on ? 'Da' : 'Nu')); dsTextProp(c, t, 'Etichetă', 'Închinare'); return c;
}
function dsCheck(state) {
  const f = F('k', 'HORIZONTAL', { gap: 12, align: 'CENTER' });
  const on = state === 'Bifat', err = state === 'Eroare';
  const b = box('Box', on ? 'pink' : 'paper', 24, 7); if (!on) { b.strokes = [P(err ? 'pink-text' : 'border')]; b.strokeWeight = err ? 2 : 1.5; b.strokeAlign = 'INSIDE'; } else b.appendChild(I(ic.check, 'paper', 16)); f.appendChild(b);
  const t = T('Accept termenii și condițiile', { st: 'SemiBold', sz: 14, c: err ? 'pink-text' : 'ink' }); f.appendChild(t);
  const c = dsComp(f, 'Stare=' + state); dsTextProp(c, t, 'Etichetă', t.characters); return c;
}
function dsRadio(on) {
  const f = F('r', 'HORIZONTAL', { gap: 12, align: 'CENTER' });
  const d = box('Radio', 'paper', 24, 12); d.strokes = [P(on ? 'pink' : 'border')]; d.strokeWeight = 2; d.strokeAlign = 'INSIDE'; if (on) { const e = figma.createEllipse(); e.resize(12, 12); e.fills = [P('pink')]; d.appendChild(e); } f.appendChild(d);
  const t = T('30 de minute', { st: 'SemiBold', sz: 14 }); f.appendChild(t);
  const c = dsComp(f, 'Selectat=' + (on ? 'Da' : 'Nu')); dsTextProp(c, t, 'Etichetă', t.characters); return c;
}
function dsBadge(tone) {
  const names = { pink: 'Roz', cyan: 'Cyan', yellow: 'Galben', violet: 'Violet' };
  const f = F('g', 'HORIZONTAL', { fill: TONE[tone][0], r: 10, px: 10, py: 4 });
  const t = T('NOU', { st: 'ExtraBold', sz: 12, c: tone === 'pink' ? 'pink-text' : TONE[tone][1] }); f.appendChild(t);
  const c = dsComp(f, 'Ton=' + names[tone]); dsTextProp(c, t, 'Text', 'NOU'); return c;
}
function dsIconBtn(state) {
  const b = box('ib', state === 'Apăsat' ? 'soft' : 'paper', 44, 22); b.strokes = [P('border')]; b.strokeWeight = 1.5; b.strokeAlign = 'INSIDE'; b.appendChild(I(ic.heart, 'ink', 22));
  if (state === 'Dezactivat') b.opacity = 0.4;
  return dsComp(b, 'Stare=' + state);
}
function dsToggle(on) { return dsComp(toggle(on), 'Activ=' + (on ? 'Da' : 'Nu')); }

async function dsComponents() {
  await dsPage();
  const f = await dsDoc('DS · Componente cu stări', 'Componente cu stări', 'Seturi de variante pentru elementele interactive. Componentele folosite deja în ecrane (Button/Primary, Input Field etc.) rămân neschimbate; aici sunt toate stările lor, ca referință pentru design și dezvoltare.');
  const bt = []; for (const ty of ['Primary', 'Secondary', 'Ghost']) for (const s of ['Default', 'Pressed', 'Disabled', 'Loading']) bt.push(dsButton(ty, s));
  await dsSet(f, 'Button', 'Rânduri: Primary, Secondary, Ghost. Coloane: Default, Pressed, Disabled, Loading. Primary: CTA, unul pe ecran. Apăsat = pink-text și scale 0,98. Încărcare = spinner, lățimea rămâne. Dezactivat = opacitate 40%. Text 19 px pe roz, pentru contrast.', bt, 4, 240);
  await dsSet(f, 'Input', 'Focus: contur 2 px pink. Eroare: contur 2 px pink-text și mesaj sub câmp. Dezactivat: fundal soft, text muted.', ['Default', 'Focus', 'Filled', 'Error', 'Disabled'].map(dsInput), 3, 320);
  await dsSet(f, 'Chip', 'Filtre pe o singură linie, derulabile. Selectat = fundal ink.', [dsChip(false), dsChip(true)], 2, 110);
  await dsSet(f, 'Toggle', 'Pornit = verde success (contrast 3:1 cu fundalul).', [dsToggle(false), dsToggle(true)], 2, 48);
  await dsSet(f, 'Checkbox', 'Eroare: contur 2 px pink-text, textul devine pink-text.', ['Gol', 'Bifat', 'Eroare'].map(dsCheck), 3, 260);
  await dsSet(f, 'Radio', 'Pentru alegeri unice (timp de ecran, temporizator).', [dsRadio(false), dsRadio(true)], 2, 160);
  await dsSet(f, 'Badge', 'Etichete scurte (NOU, vârstă, categorie) pe fundalul -soft al tonului.', ['pink', 'cyan', 'yellow', 'violet'].map(dsBadge), 4, 60);
  await dsSet(f, 'Icon Button', 'Butoane rotunde de 44 px: Înapoi, Caută, Favorite.', ['Normal', 'Apăsat', 'Dezactivat'].map(dsIconBtn), 3, 44);
}

async function dsAppComponents() {
  const f = await dsDoc('DS · Componente din aplicație', 'Componente din aplicație', 'Instanțe ale componentelor principale folosite în ecrane. Sursa lor e secțiunea Componente de pe pagina App Screens; o modificare acolo se vede peste tot.');
  const w = dsWrap(f, 'App Components', 32);
  const item = async (title, note, node, width) => {
    const c = F('Item · ' + title, 'VERTICAL', { gap: 10 }); c.counterAxisSizingMode = 'FIXED'; c.resize(width || 350, 10); c.primaryAxisSizingMode = 'AUTO'; w.appendChild(c);
    c.appendChild(T(title, { st: 'ExtraBold', sz: 15 })); add(c, T(note, { st: 'SemiBold', sz: 12, c: 'muted', wrap: true }), true);
    if (node) { c.appendChild(node); if (width !== 0 && node.type === 'INSTANCE' && !title.startsWith('Brand')) node.layoutSizingHorizontal = 'FILL'; }
  };
  await item('Brand/Logo', 'Logoul oficial. Pe Welcome și în Onboarding.', logo(200));
  await item('Button/Primary', 'Etichetă (text). 52 px, roz, text 19 px.', BP.createInstance());
  if (BS) await item('Button/Secondary', 'Etichetă (text). 52 px, alb cu contur.', BS.createInstance());
  await item('Input Field', 'Etichetă, Text, Ochi (parolă).', IN.createInstance());
  if (SONG) await item('Song Row', 'Titlu, Detalii. 68 px, copertă 52 px.', SONG.createInstance());
  if (MP) await item('Mini Player', 'Titlu, Detalii. 60 px, fundal ink.', MP.createInstance());
  for (const v of SET.children) await item('Tab Bar · ' + v.name, 'Variantă a setului Tab Bar.', v.createInstance(), 390);
}

async function dsLayout() {
  await dsPage();
  const order = ['DS · Copertă', 'DS · Culori', 'DS · Tipografie', 'DS · Spațiere și raze', 'DS · Iconițe', 'DS · Componente cu stări', 'DS · Componente din aplicație'];
  let x = 0;
  for (const n of order) { const fr = dsFind(n); if (!fr) continue; fr.x = x; fr.y = 0; x += fr.width + 160; }
  const first = dsFind('DS · Copertă'); if (first) figma.viewport.scrollAndZoomIntoView([first]);
}

// ---------- Pachet App Store / Google Play (v12): pagină separată, nu atinge ecranele ----------
const ST_PAGE = '🚀 Store Pack';
const ST_SHOTS = [
  [['Home'], 'Muzică, povești și video pentru copii', 'Totul într-un singur loc, cu Eldad Kids', 'pink'],
  [['Muzică'], 'Cântecele Eldad Kids, oricând', '11 cântece și playlisturi pentru fiecare moment', 'cyan'],
  [['Playlist · La culcare'], 'Liniște la culcare', 'Cântece pentru seară și temporizator de somn', 'night'],
  [['Video'], 'Cântece animate și clipuri', 'Cu echipa Eldad Kids, de pe canalul oficial', 'violet'],
  [['Povești'], 'Povești din Biblie', 'De citit împreună sau de ascultat', 'yellow'],
  [['Modul copil · Acasă'], 'Modul copil, un spațiu sigur', 'Fără linkuri externe, cu timp de ecran ales de părinte', 'cyan'],
  [['04 Cont creat · CTA Comunitate', '05 Home · CTA după login'], 'Comunitatea părinților', 'Resurse, evenimente și tabere, într-un grup WhatsApp', 'pink'],
];
let STP = null;
async function stPage() {
  if (STP) return STP;
  STP = figma.root.children.find(p => p.name === ST_PAGE);
  if (!STP) { STP = figma.createPage(); STP.name = ST_PAGE; }
  return STP;
}
function stFrame(name, w, h, bg, x, y) {
  const f = figma.createFrame(); f.name = name; f.resize(w, h); f.fills = [P(bg)]; f.clipsContent = true; STP.appendChild(f); f.x = x; f.y = y; return f;
}
function stCircle(p, d, x, y, color, op) { const e = figma.createEllipse(); e.resize(d, d); e.x = x; e.y = y; e.fills = [Object.assign(P(color), { opacity: op })]; p.appendChild(e); return e; }
function stLabel(text, x, y) { const t = T(text, { f: 'Baloo 2', st: 'ExtraBold', sz: 64, c: 'ink' }); STP.appendChild(t); t.x = x; t.y = y; return t; }
function stNote(text, x, y, w) { const t = T(text, { st: 'SemiBold', sz: 22, c: 'muted', wrap: true, lh: 140 }); STP.appendChild(t); t.resize(w, t.height); t.textAutoResize = 'HEIGHT'; t.x = x; t.y = y; return t; }
function stFind(names) { for (const n of names) { const f = frameByName(n); if (f) return f; } return null; }

// --- iconița ---
function stIconA(size) { // logoul pe fundal crem, cu bule de culoare
  const f = figma.createFrame(); f.name = 'Icon A'; f.resize(size, size); f.fills = [P('warm')]; f.clipsContent = true;
  const k = size / 1024;
  stCircle(f, 520 * k, -140 * k, -120 * k, 'pink-soft', 1); stCircle(f, 420 * k, 700 * k, 680 * k, 'cyan-soft', 1); stCircle(f, 260 * k, 760 * k, 40 * k, 'yellow-soft', 1);
  const l = logo(Math.round(860 * k)); f.appendChild(l); l.x = (size - l.width) / 2; l.y = (size - l.height) / 2; return f;
}
function stIconB(size) { // logoul pe un card alb, pe roz
  const f = figma.createFrame(); f.name = 'Icon B'; f.resize(size, size); f.fills = [P('pink')]; f.clipsContent = true;
  const k = size / 1024;
  stCircle(f, 640 * k, 560 * k, -260 * k, 'paper', 0.14); stCircle(f, 420 * k, -160 * k, 720 * k, 'paper', 0.12);
  const card = figma.createFrame(); card.name = 'Card'; card.resize(880 * k, 500 * k); card.cornerRadius = 120 * k; card.fills = [P('paper')]; f.appendChild(card); card.x = 72 * k; card.y = 262 * k;
  const l = logo(Math.round(760 * k)); f.appendChild(l); l.x = (size - l.width) / 2; l.y = (size - l.height) / 2; return f;
}
function stIconC(size) { // semn simplu, lizibil la mărimi mici: notă muzicală + carte
  const f = figma.createFrame(); f.name = 'Icon C'; f.resize(size, size); f.fills = [P('pink')]; f.clipsContent = true;
  const k = size / 1024;
  stCircle(f, 700 * k, 520 * k, -240 * k, 'yellow', 1); stCircle(f, 520 * k, -180 * k, 700 * k, 'violet', 1);
  const disc = figma.createEllipse(); disc.resize(620 * k, 620 * k); disc.x = 202 * k; disc.y = 202 * k; disc.fills = [P('paper')]; f.appendChild(disc);
  const n = I(ic.music, 'pink', Math.round(360 * k)); f.appendChild(n); n.x = (size - n.width) / 2; n.y = (size - n.height) / 2 + 10 * k; return f;
}
function stIconPreviews(make, name, x, y) {
  const row = F(name + ' · previzualizare', 'HORIZONTAL', { gap: 40, align: 'MAX', fill: 'paper', r: 32, px: 40, py: 40 }); STP.appendChild(row); row.x = x; row.y = y;
  for (const [s, lab, round] of [[180, 'iPhone 60 pt @3x', 0.2237], [120, 'iPhone 60 pt @2x', 0.2237], [87, 'Setări @3x', 0.2237], [192, 'Android (cerc)', 0.5], [120, 'Android (squircle)', 0.3]]) {
    const c = F('Size ' + s, 'VERTICAL', { gap: 12, align: 'CENTER' }); row.appendChild(c);
    const ic2 = make(s); ic2.cornerRadius = Math.round(s * round); c.appendChild(ic2);
    c.appendChild(T(s + ' px · ' + lab, { st: 'Bold', sz: 16, c: 'muted' }));
  }
}
async function stIcons() {
  await stPage();
  stLabel('Iconița aplicației', 0, -460);
  stNote('Trei variante, la 1024 × 1024 px, fără transparență și fără colțuri rotunjite: magazinele aplică singure masca. Dedesubt, cum arată la mărimile reale. Logoul complet are textul mic: la 60 px se citește greu, de aceea există și varianta C, un semn simplu.', 0, -360, 2400);
  const makers = [['A · Logo pe crem', stIconA], ['B · Logo pe card, pe roz', stIconB], ['C · Semn simplu', stIconC]];
  makers.forEach(([n, m], i) => {
    const f = m(1024); f.name = 'App Icon ' + n; STP.appendChild(f); f.x = i * 1224; f.y = 0;
    stIconPreviews(m, 'App Icon ' + n, i * 1224, 1100);
  });
}

// --- ecranul de pornire și feature graphic ---
async function stSplash() {
  await stPage(); const Y = 1700;
  stLabel('Ecran de pornire și grafică Google Play', 0, Y - 200);
  const a = stFrame('Splash · iOS', 390, 844, 'warm', 0, Y);
  stCircle(a, 300, -120, -90, 'pink-soft', 1); stCircle(a, 240, 250, 700, 'cyan-soft', 1); stCircle(a, 120, 300, 90, 'yellow-soft', 1);
  const l = logo(240); a.appendChild(l); l.x = 75; l.y = 422 - l.height / 2 - 20;
  const tg = T('Muzică, povești și bucurie', { st: 'Bold', sz: 16, c: 'muted' }); a.appendChild(tg); tg.x = (390 - tg.width) / 2; tg.y = 470;
  const dots = F('Loader', 'HORIZONTAL', { gap: 8 }); a.appendChild(dots); ['pink', 'cyan', 'yellow'].forEach(c => { const d = figma.createEllipse(); d.resize(10, 10); d.fills = [P(c)]; dots.appendChild(d); }); dots.x = 165; dots.y = 760;
  const b = stFrame('Splash · Android 12+', 390, 844, 'warm', 520, Y);
  const icn = stIconC(192); icn.cornerRadius = 96; b.appendChild(icn); icn.x = 99; icn.y = 326;
  stNote('iOS: imaginea de lansare, cu logoul centrat pe fundalul warm. Android 12+: sistemul arată iconița (aici varianta C) centrată pe culoarea de fundal (#FFFDF8), apoi aplicația.', 0, Y + 900, 900);
  const fg = stFrame('Google Play · Feature graphic', 1024, 500, 'pink', 1040, Y);
  stCircle(fg, 520, 700, -200, 'yellow', 1); stCircle(fg, 300, -100, 300, 'violet', 1);
  const card = figma.createFrame(); card.name = 'Logo Card'; card.resize(360, 240); card.cornerRadius = 48; card.fills = [P('paper')]; fg.appendChild(card); card.x = 70; card.y = 130;
  const fl = logo(300); fg.appendChild(fl); fl.x = 100; fl.y = 250 - fl.height / 2;
  const ht = T('Muzică, povești și video pentru copii', { f: 'Baloo 2', st: 'ExtraBold', sz: 52, c: 'paper', wrap: true, lh: 105 }); fg.appendChild(ht); ht.resize(500, ht.height); ht.textAutoResize = 'HEIGHT'; ht.x = 480; ht.y = 250 - ht.height / 2;
}

// --- capturi pentru magazine ---
function stPhone(src, k) {
  const ph = F('Phone', 'HORIZONTAL', { fill: 'ink', r: 62, px: 14, py: 14 });
  const scr = figma.createFrame(); scr.name = 'Screen'; scr.resize(390, 844); scr.cornerRadius = 48; scr.clipsContent = true; scr.fills = [P('warm')]; ph.appendChild(scr);
  const c = src.clone(); scr.appendChild(c); c.x = 0; c.y = 0;
  const isl = figma.createFrame(); isl.name = 'Dynamic Island'; isl.resize(122, 36); isl.cornerRadius = 18; isl.fills = [P('ink')]; scr.appendChild(isl); isl.x = 134; isl.y = 11;
  ph.rescale(k); return ph;
}
function stShot(spec, i, sz) {
  const [names, head, sub, tone] = spec; const src = stFind(names); if (!src) return false;
  const night = tone === 'night';
  const bg = night ? 'night' : TONE[tone][0];
  const f = stFrame(sz.tag + ' · ' + (i + 1) + ' · ' + names[0], sz.w, sz.h, bg, sz.x + i * (sz.w + 120), sz.y);
  stCircle(f, sz.w * 0.9, sz.w * 0.45, sz.h * 0.42, night ? 'violet' : (tone === 'pink' ? 'pink' : tone), night ? 0.35 : 0.22);
  const ht = T(head, { f: 'Baloo 2', st: 'ExtraBold', sz: sz.hs, c: night ? 'paper' : 'ink', wrap: true, lh: 102, center: true }); f.appendChild(ht); ht.resize(sz.w - sz.pad * 2, ht.height); ht.textAutoResize = 'HEIGHT'; ht.x = sz.pad; ht.y = sz.top;
  const st = T(sub, { st: 'Bold', sz: sz.ss, c: night ? 'border' : 'muted', wrap: true, lh: 130, center: true }); f.appendChild(st); st.resize(sz.w - sz.pad * 2, st.height); st.textAutoResize = 'HEIGHT'; st.x = sz.pad; st.y = ht.y + ht.height + sz.ss * 0.6;
  const ph = stPhone(src, sz.k); f.appendChild(ph); ph.x = (sz.w - ph.width) / 2; ph.y = sz.phoneY;
  return true;
}
async function stShots() {
  await stPage(); const Y = 3100;
  const IOS = { tag: 'App Store 6.9″', w: 1320, h: 2868, k: 2.4, hs: 108, ss: 50, pad: 110, top: 190, phoneY: 690, x: 0, y: Y };
  const AND = { tag: 'Google Play', w: 1080, h: 1920, k: 1.5, hs: 76, ss: 36, pad: 80, top: 110, phoneY: 470, x: 0, y: Y + 2868 + 600 };
  stLabel('Capturi App Store · 1320 × 2868 (iPhone 6,9″)', 0, Y - 200);
  stLabel('Capturi Google Play · 1080 × 1920', 0, AND.y - 200);
  const made = []; const missing = [];
  ST_SHOTS.forEach((s, i) => { const ok = stShot(s, i, IOS); stShot(s, i, AND); (ok ? made : missing).push(s[0][0]); });
  report.push('   ' + made.length + ' capturi × 2 magazine' + (missing.length ? ' · lipsesc: ' + missing.join(', ') : ''));
}
async function stReset() {
  await stPage(); let n = 0;
  for (const c of STP.children.slice()) { c.remove(); n++; }
  report.push('   ' + n + ' elemente vechi șterse de pe pagina Store Pack');
}
async function stShow() { await figma.setCurrentPageAsync(STP); const f = STP.children.find(n => n.name.indexOf('App Icon') === 0); if (f) figma.viewport.scrollAndZoomIntoView(STP.children.slice(0, 8)); }

// ---------- Acasă v2 (polish): ecranul refăcut, cu aceleași nume pentru legăturile de prototip ----------
const WHITE = { r: 1, g: 1, b: 1 };
function wPaint(op) { return { type: 'SOLID', color: WHITE, opacity: op }; }
function gradPaint(a, b) { return { type: 'GRADIENT_LINEAR', gradientTransform: [[0.7071, 0.7071, -0.2071], [-0.7071, 0.7071, 0.5]], gradientStops: [{ position: 0, color: Object.assign(hx(a), { a: 1 }) }, { position: 1, color: Object.assign(hx(b), { a: 1 }) }] }; }
function wText(s, o, op) { const t = T(s, Object.assign({ c: 'paper' }, o)); if (op != null) t.fills = [wPaint(op)]; return t; }
function deco(p, d, x, y, paint) { const e = figma.createEllipse(); e.name = 'Deco'; e.resize(d, d); e.fills = [paint]; p.appendChild(e); e.layoutPositioning = 'ABSOLUTE'; e.x = x; e.y = y; return e; }
const icH = {
  prev: '<polygon points="19 20 9 12 19 4 19 20"/><path d="M5 19V5"/>',
  next: '<polygon points="5 4 15 12 5 20 5 4"/><path d="M19 5v14"/>',
};
function fixedW(f, w) { f.layoutSizingHorizontal = 'FIXED'; f.resize(w, f.height); return f; }

function hHeader(c) {
  const top = F('Top', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(c, top, true);
  top.appendChild(logo(104));
  const r = F('Actions', 'HORIZONTAL', { gap: 10, align: 'CENTER' }); top.appendChild(r);
  const bell = iconBtn('alert', 'ink', 'Notificări'); bell.children.forEach(k => k.remove()); bell.appendChild(I(icA.bell, 'ink', 22)); r.appendChild(bell);
  const dot = box('Dot', 'pink', 10, 5); bell.appendChild(dot); dot.layoutPositioning = 'ABSOLUTE'; dot.x = 28; dot.y = 8; dot.strokes = [P('paper')]; dot.strokeWeight = 2; dot.strokeAlign = 'OUTSIDE';
  const av = box('Avatar', 'violet-soft', 44, 22); av.appendChild(T('DB', { st: 'ExtraBold', sz: 15, c: 'violetD' })); r.appendChild(av);
  const g = F('Greeting', 'VERTICAL', { gap: 0 }); add(c, g, true);
  g.appendChild(T('Bună dimineața,', { st: 'Bold', sz: 15, c: 'muted' }));
  g.appendChild(T('Daniel 👋', { f: 'Baloo 2', st: 'ExtraBold', sz: 32, lh: 110 }));
}
function hSearch(c) {
  const s = F('Search', 'HORIZONTAL', { fill: 'paper', r: 18, px: 16, gap: 10, align: 'CENTER', stroke: 'border', sw: 1.5 }); add(c, s, true);
  s.counterAxisSizingMode = 'FIXED'; s.resize(350, 52); s.layoutSizingHorizontal = 'FILL';
  s.appendChild(I(ic.search, 'muted', 20)); s.appendChild(T('Caută cântece, povești, video…', { st: 'SemiBold', sz: 15, c: 'muted' }));
}
function hContinue(c) {
  const card = F('Continue Listening', 'VERTICAL', { r: 28, px: 18, py: 18, gap: 16 }); add(c, card, true);
  card.fills = [gradPaint(HEX.pink, HEX['pink-text'])]; card.clipsContent = true;
  deco(card, 200, 220, -80, wPaint(0.1)); deco(card, 110, -40, 170, wPaint(0.07));
  const head = F('Head', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(card, head, true);
  const pill = F('Label', 'HORIZONTAL', { r: 12, px: 10, py: 5, gap: 6, align: 'CENTER' }); pill.fills = [wPaint(0.2)]; head.appendChild(pill);
  pill.appendChild(I(ic.headph, 'paper', 14)); pill.appendChild(wText('CONTINUĂ SĂ ASCULȚI', { st: 'ExtraBold', sz: 11 }));
  head.appendChild(wText('Pauză la 1:09', { st: 'Bold', sz: 13 }, 0.9));
  const mid = F('Track', 'HORIZONTAL', { gap: 14, align: 'CENTER' }); add(card, mid, true);
  const cov = box('Cover', 'pink-soft', 88, 20); cov.appendChild(I(ic.music, 'pink', 34)); cov.strokes = [wPaint(0.35)]; cov.strokeWeight = 2; cov.strokeAlign = 'INSIDE'; mid.appendChild(cov);
  const info = F('Info', 'VERTICAL', { gap: 2 }); add(mid, info, true);
  info.appendChild(wText('Ce minunat e Dumnezeu', { f: 'Baloo 2', st: 'ExtraBold', sz: 24, lh: 105, wrap: true })); info.children[info.children.length - 1].layoutSizingHorizontal = 'FILL';
  info.appendChild(wText('Eldad Kids · Live', { st: 'SemiBold', sz: 14 }, 0.9));
  const pr = F('Progress', 'VERTICAL', { gap: 6 }); add(card, pr, true);
  const bar = figma.createFrame(); bar.name = 'Bar'; bar.resize(314, 14); bar.fills = []; bar.clipsContent = false; pr.appendChild(bar);
  const tr = figma.createRectangle(); tr.resize(314, 6); tr.y = 4; tr.cornerRadius = 3; tr.fills = [wPaint(0.3)]; bar.appendChild(tr);
  const fl = figma.createRectangle(); fl.resize(125, 6); fl.y = 4; fl.cornerRadius = 3; fl.fills = [P('paper')]; bar.appendChild(fl);
  const kn = figma.createEllipse(); kn.resize(14, 14); kn.x = 118; kn.fills = [P('paper')]; bar.appendChild(kn);
  const times = F('Times', 'HORIZONTAL', { justify: 'SPACE_BETWEEN' }); add(pr, times, true);
  times.appendChild(wText('1:09', { st: 'Bold', sz: 12 }, 0.9)); times.appendChild(wText('4:30', { st: 'Bold', sz: 12 }, 0.9));
  const ctr = F('Controls', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(card, ctr, true);
  const ghost = (svg, name, solid) => { const b = box(name, null, 44, 22); b.appendChild(I(svg, 'paper', 22, solid)); return b; };
  ctr.appendChild(ghost(ic.heart, 'Favorite')); ctr.appendChild(ghost(icH.prev, 'Prev', true));
  const play = box('Play', 'paper', 64, 32); play.appendChild(I(ic.play, 'pink', 26, true)); ctr.appendChild(play);
  ctr.appendChild(ghost(icH.next, 'Next', true)); ctr.appendChild(ghost(icP.timer, 'Timer'));
}
function hCommunity(c) {
  const b = F('Community Banner', 'HORIZONTAL', { fill: 'violet-soft', r: 22, px: 14, py: 14, gap: 12, align: 'CENTER' }); add(c, b, true);
  const ib = box('Icon', 'violetD', 48, 16); ib.appendChild(I(ic.users, 'paper', 24)); b.appendChild(ib);
  const t = F('Text', 'VERTICAL', { gap: 2 }); add(b, t, true);
  t.appendChild(T('Comunitatea părinților', { st: 'ExtraBold', sz: 15 }));
  add(t, T('Sfaturi, evenimente și tabere · grup WhatsApp', { st: 'SemiBold', sz: 12, c: 'muted', wrap: true, lh: 135 }), true);
  const go = box('Go', 'paper', 36, 18); go.appendChild(I(ic.chev, 'violetD', 18)); b.appendChild(go);
  const x = box('Închide banner', 'paper', 22, 11); x.appendChild(I(ic.x, 'muted', 12)); b.appendChild(x); x.layoutPositioning = 'ABSOLUTE'; x.x = 322; x.y = 6;
}
function hExplore(c) {
  sec(c, 'Explorează');
  const g = F('Explore Grid', 'HORIZONTAL', { gap: 12 }); g.layoutWrap = 'WRAP'; g.counterAxisSpacing = 12; add(c, g, true);
  for (const [name, sub, tone, icon] of [['Muzică', '11 cântece', 'cyan', 'music'], ['Povești', '6 povești din Biblie', 'yellow', 'book'], ['Video', '4 videoclipuri', 'violet', 'play'], ['Shop Kids', 'Cărți pentru copii', 'pink', 'bag']]) {
    const t = F('Tile ' + name, 'VERTICAL', { fill: TONE[tone][0], r: 22, px: 14, py: 14, gap: 2 });
    t.primaryAxisSizingMode = 'FIXED'; t.counterAxisSizingMode = 'FIXED'; t.resize(169, 124); t.clipsContent = true; g.appendChild(t);
    deco(t, 96, 100, -30, { type: 'SOLID', color: hx(HEX[tone]), opacity: 0.22 });
    const ib = box('Icon', 'paper', 40, 13); ib.appendChild(I(ic[icon], TONE[tone][1], 20, icon === 'play')); t.appendChild(ib);
    spacer(t);
    t.appendChild(T(name, { f: 'Baloo 2', st: 'ExtraBold', sz: 20, lh: 110 }));
    t.appendChild(T(sub, { st: 'Bold', sz: 12, c: 'muted' }));
  }
}
function hSongs(c) {
  sec(c, 'Cântece noi', 'Vezi tot');
  const car = carousel(c, 'Songs Carousel');
  for (const [t, m, tone] of [['Laudă', 'Laudă · 3:00', 'yellow'], ['Mare și Sfânt', 'Închinare · 3:46', 'violet'], ['Ce minunat e Dumnezeu', 'Live · 4:30', 'cyan'], ['Dorința mea', 'Închinare · 3:50', 'pink']]) {
    const card = F('Song Card', 'VERTICAL', { gap: 6 }); car.appendChild(card); card.counterAxisSizingMode = 'FIXED'; card.resize(148, 10); card.primaryAxisSizingMode = 'AUTO';
    const cov = box('Cover', TONE[tone][0], 148, 22); cov.appendChild(I(ic.music, TONE[tone][1], 36)); card.appendChild(cov);
    const pb = box('Play', 'paper', 38, 19); pb.appendChild(I(ic.play, 'pink', 15, true)); cov.appendChild(pb); pb.layoutPositioning = 'ABSOLUTE'; pb.x = 102; pb.y = 102;
    add(card, T(t, { st: 'ExtraBold', sz: 15, lines: 1 }), true);
    card.appendChild(T(m, { st: 'SemiBold', sz: 12, c: 'muted' }));
  }
}
function hVideos(c) {
  sec(c, 'Video pentru tine', 'Vezi tot');
  const car = carousel(c, 'Videos Carousel');
  VIDEOS.slice(0, 3).forEach(v => { const card = videoCard(car, v, 240, 135); fixedW(card, 240); });
}
function hStory(c) {
  sec(c, 'Povestea zilei');
  const s = STORIES[0];
  const card = F('Story of the Day', 'VERTICAL', { fill: 'paper', r: 26, px: 14, py: 14, gap: 12 }); add(c, card, true);
  const art = box('Story Art', 'violet-soft', 322, 20, 164); art.appendChild(I(ic.book, 'violetD', 48)); add(card, art, true);
  const bd = F('Badges', 'HORIZONTAL', { gap: 6 }); card.appendChild(bd);
  [[s[1], 'violet-soft', 'violetD'], [s[2], 'soft', 'ink'], [s[3], 'soft', 'ink']].forEach(([l, bg, fg]) => { const b = F('Badge', 'HORIZONTAL', { fill: bg, r: 10, px: 10, py: 4 }); b.appendChild(T(l, { st: 'ExtraBold', sz: 12, c: fg })); bd.appendChild(b); });
  add(card, T(s[0], { f: 'Baloo 2', st: 'ExtraBold', sz: 23, wrap: true, lh: 110 }), true);
  add(card, T(s[6], { st: 'SemiBold', sz: 14, c: 'muted', wrap: true, lh: 145, lines: 2 }), true);
  const act = F('Actions', 'HORIZONTAL', { gap: 10 }); card.appendChild(act);
  const b1 = F('Citește povestea', 'HORIZONTAL', { fill: 'violetD', r: 22, px: 18, py: 11, gap: 8, align: 'CENTER' }); b1.appendChild(I(ic.book, 'paper', 18)); b1.appendChild(T('Citește', { st: 'ExtraBold', sz: 15, c: 'paper' })); act.appendChild(b1);
  const b2 = F('Ascultă povestea', 'HORIZONTAL', { fill: 'violet-soft', r: 22, px: 18, py: 11, gap: 8, align: 'CENTER' }); b2.appendChild(I(ic.headph, 'violetD', 18)); b2.appendChild(T('Ascultă · 7 min', { st: 'ExtraBold', sz: 15, c: 'violetD' })); act.appendChild(b2);
}
function hEvent(c) {
  sec(c, 'Evenimente', 'Toate');
  const r = F('Event Row', 'HORIZONTAL', { fill: 'paper', r: 22, px: 12, py: 12, gap: 14, align: 'CENTER' }); add(c, r, true);
  const d = F('Date', 'VERTICAL', { fill: 'yellow-soft', r: 18, align: 'CENTER', justify: 'CENTER' }); d.primaryAxisSizingMode = 'FIXED'; d.counterAxisSizingMode = 'FIXED'; d.resize(64, 72); r.appendChild(d);
  d.appendChild(T('24', { f: 'Baloo 2', st: 'ExtraBold', sz: 26, c: 'yellowD', lh: 100 })); d.appendChild(T('OCT', { st: 'ExtraBold', sz: 12, c: 'yellowD' }));
  const t = F('Info', 'VERTICAL', { gap: 4 }); add(r, t, true);
  add(t, T('Zi de bucurie Eldad Kids', { st: 'ExtraBold', sz: 16, wrap: true }), true);
  add(t, T('Sâm. 11:00 · Câmpulung Moldovenesc', { st: 'SemiBold', sz: 12, c: 'muted', wrap: true }), true);
  const p = F('Seats', 'HORIZONTAL', { fill: 'pink-soft', r: 8, px: 8, py: 3 }); p.appendChild(T('Mai sunt 18 locuri', { st: 'ExtraBold', sz: 11, c: 'pink-text' })); t.appendChild(p);
  r.appendChild(I(ic.chev, 'muted', 20));
}
function hShop(c) {
  sec(c, 'Din Eldad Shop', 'Vezi tot');
  const car = carousel(c, 'Products Carousel');
  for (const [name, price, old, , tone] of PRODUCTS.slice(0, 4)) {
    const p = F('Product Mini', 'VERTICAL', { fill: 'paper', r: 20, px: 10, py: 10, gap: 6 }); car.appendChild(p); p.counterAxisSizingMode = 'FIXED'; p.resize(144, 10); p.primaryAxisSizingMode = 'AUTO';
    const cov = box('Cover', TONE[tone][0], 124, 14, 150); cov.appendChild(I(ic.book, TONE[tone][1], 32)); add(p, cov, true);
    add(p, T(name.split(' – ')[0], { st: 'ExtraBold', sz: 13, lines: 2, lh: 130 }), true);
    const pr = F('Price', 'HORIZONTAL', { gap: 6, align: 'CENTER' }); p.appendChild(pr);
    pr.appendChild(T(price, { st: 'ExtraBold', sz: 14, c: 'pink-text' }));
    if (old) { const o = T(old, { st: 'Bold', sz: 12, c: 'muted' }); o.textDecoration = 'STRIKETHROUGH'; pr.appendChild(o); }
  }
}
function buildHome2(x, y) {
  const s = screen('Home', x, y, false); const c = body(s, 22, false); c.paddingTop = 58;
  hHeader(c); hSearch(c); hContinue(c); hCommunity(c); hExplore(c);
  add(c, sectionTitle('Pentru fiecare moment'), true); add(c, playlistsRow('Home Playlists'), true);
  hSongs(c); hVideos(c); hStory(c); hEvent(c); hShop(c);
  mini(s); tab(s, 'Acasă'); return s;
}
// Secțiunile nu cresc singure: le potrivește înălțimea după ecranele din ele, apoi le distanțează.
async function fitSections() {
  let n = 0;
  for (const sec of figma.currentPage.children.filter(k => k.type === 'SECTION')) {
    if (!sec.children.length) continue;
    const bottom = Math.max(...sec.children.map(k => k.y + k.height)) + 120;
    const right = Math.max(...sec.children.map(k => k.x + k.width)) + 120;
    if (bottom > sec.height || right > sec.width) { sec.resizeWithoutConstraints(Math.max(sec.width, right), Math.max(sec.height, bottom)); n++; }
  }
  await spaceSections();
  report.push('   ' + n + ' secțiuni mărite');
}
async function replaceHome() {
  const old = frameByName('Home'); if (!old) throw new Error('nu găsesc ecranul Home');
  const parent = old.parent, idx = parent.children.indexOf(old), x = old.x, y = old.y;
  const s = buildHome2(x, y); parent.insertChild(idx, s); s.x = x; s.y = y;
  old.remove();
}

// Variantele lui Acasă, aliniate la noul design
function skel(p, w, h, r, name) { const b = box(name || 'Skeleton', 'soft', w, r, h); p.appendChild(b); return b; }
function buildHomeLoading(x, y) {
  const s = screen('Home · se încarcă', x, y, true); const c = body(s, 22); c.paddingTop = 58;
  const top = F('Top', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(c, top, true); top.appendChild(logo(104));
  const r = F('Actions', 'HORIZONTAL', { gap: 10 }); top.appendChild(r); skel(r, 44, 44, 22); skel(r, 44, 44, 22);
  const g = F('Greeting', 'VERTICAL', { gap: 8 }); add(c, g, true); skel(g, 120, 14, 7); skel(g, 170, 30, 10);
  add(c, box('Search', 'soft', 350, 18, 52), true);
  const card = add(c, box('Continue Listening', 'soft', 350, 28, 236), true);
  const pulse = box('Shine', 'paper', 90, 45, 90); pulse.opacity = 0.6; card.appendChild(pulse);
  add(c, box('Community Banner', 'soft', 350, 22, 76), true);
  const grid = F('Explore Grid', 'HORIZONTAL', { gap: 12 }); grid.layoutWrap = 'WRAP'; grid.counterAxisSpacing = 12; add(c, grid, true);
  for (let i = 0; i < 4; i++) skel(grid, 169, 124, 22);
  const note = F('Note', 'HORIZONTAL', { gap: 8, align: 'CENTER', justify: 'CENTER' }); add(c, note, true);
  note.appendChild(I(ic.music, 'muted', 16)); note.appendChild(T('Pregătim cântecele…', { st: 'Bold', sz: 13, c: 'muted' }));
  tab(s, 'Acasă'); return s;
}
// Cercurile decorative de pe dale ieșeau pline: opacitatea se pierdea pe culoarea legată de variabilă.
async function softenDeco() {
  let n = 0;
  for (const s of screensOnPage().filter(k => k.type === 'FRAME')) for (const e of s.findAll(k => k.name === 'Deco' && k.type === 'ELLIPSE')) {
    const f = e.fills[0]; if (!f || f.type !== 'SOLID') continue;
    const white = f.color.r > 0.99 && f.color.g > 0.99 && f.color.b > 0.99; if (white) continue;
    if ((f.opacity == null ? 1 : f.opacity) > 0.5) { e.fills = [{ type: 'SOLID', color: f.color, opacity: 0.22 }]; n++; }
  }
  report.push('   ' + n + ' cercuri decorative estompate');
}
async function alignHomeVariants() {
  const home = frameByName('Home'); if (!home) throw new Error('nu găsesc Home');
  const out = [];
  const oldL = frameByName('Home · se încarcă');
  if (oldL) { const p = oldL.parent, i = p.children.indexOf(oldL), x = oldL.x, y = oldL.y; const n = buildHomeLoading(x, y); p.insertChild(i, n); n.x = x; n.y = y; oldL.remove(); out.push('scheletul refăcut'); }
  const oldC = frameByName('05 Home · CTA după login');
  if (oldC) {
    const sc = oldC.children.find(k => k.name === 'Scrim');
    if (!sc) out.push('CTA: nu găsesc Scrim, l-am lăsat neschimbat');
    else {
      const keep = oldC.children.slice(oldC.children.indexOf(sc));
      const geo = keep.map(k => [k, k.x, k.y]);
      const n = home.clone(); n.name = '05 Home · CTA după login';
      const p = oldC.parent, i = p.children.indexOf(oldC); p.insertChild(i, n); n.x = oldC.x; n.y = oldC.y;
      n.primaryAxisSizingMode = 'FIXED'; n.resize(390, VH); n.clipsContent = true; n.numberOfFixedChildren = 0;
      for (const [k, x, y] of geo) { n.appendChild(k); if (n.layoutMode !== 'NONE') k.layoutPositioning = 'ABSOLUTE'; k.x = x; k.y = y; }
      oldC.remove(); out.push('CTA pe noul Acasă (' + keep.length + ' straturi mutate)');
    }
  }
  report.push('   ' + (out.join(' · ') || 'nimic de aliniat'));
}

// ---------- Muzică v2 + Player pe tot ecranul (polish) ----------
const ALL_SONGS = [
  ['Alo, Alo', 'Eldad Kids · 2:52', 'Eldad Kids'], ['Laudă', 'Laudă · 3:00', 'Eldad Kids'], ['Mare și Sfânt', 'Închinare · 3:46', 'Închinare'],
  ['În fiecare zi', 'Eldad Kids · 4:46', 'Eldad Kids'], ['Dorința mea', 'Închinare · 3:50', 'Închinare'], ['Lupta de la Gabaon', 'Povești biblice · 4:14', 'Povești biblice'],
  ['Învață de la Iov', 'Povești biblice · 3:53', 'Povești biblice'], ['Veniți copii de pretutindeni', 'Eldad Kids · 3:15', 'Eldad Kids'],
  ['A frânt temeliile morții', 'Eldad & Eldad Kids · 3:52', 'Eldad Kids'], ['Ce minunat e Dumnezeu', 'Live · 4:30', 'Închinare'], ['Azi mă închin', 'Colind · 3:52', 'Închinare'],
];
const icM = {
  repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
  down: '<path d="m6 9 6 6 6-6"/>', more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>', eq: '<path d="M4 20v-6M10 20V8M16 20v-9M22 20V4"/>',
};
function pillBtn(name, label, icon, bg, fg, solid) {
  const b = F(name, 'HORIZONTAL', { fill: bg, r: 24, px: 18, py: 13, gap: 8, align: 'CENTER', justify: 'CENTER', stroke: bg === 'paper' ? 'border' : null, sw: 1.5 });
  b.appendChild(I(icon, fg, 18, solid)); b.appendChild(T(label, { st: 'ExtraBold', sz: 15, c: fg })); return b;
}
function buildMuzica2(x, y) {
  const s = screen('Muzică', x, y, false); const c = body(s, 20, false); c.paddingTop = 58;
  header(c, 'Muzică', '11 cântece Eldad Kids', (() => { const b = iconBtn('search', 'ink', 'Search'); return b; })());
  chips(c, ['Toate', 'Eldad Kids', 'Închinare', 'Povești biblice', 'Colinde']);
  const acts = F('Listen Actions', 'HORIZONTAL', { gap: 10 }); add(c, acts, true);
  const pa = pillBtn('Play All', 'Ascultă tot', ic.play, 'pink', 'paper', true); grow(acts, pa); pa.layoutSizingVertical = 'HUG';
  const sh = pillBtn('Shuffle', 'Amestecă', icP.shuffle, 'paper', 'ink'); grow(acts, sh); sh.layoutSizingVertical = 'HUG';
  add(c, sectionTitle('Pentru fiecare moment'), true); add(c, playlistsRow('Music Playlists'), true);
  const hd = sec(c, 'Toate cântecele'); hd.appendChild(T('11 · 40 min', { st: 'Bold', sz: 13, c: 'muted' }));
  const list = F('Songs', 'VERTICAL', { gap: 6 }); add(c, list, true);
  ALL_SONGS.forEach(([t, m], i) => {
    const r = songRowInst(list, t, m);
    if (t === 'Ce minunat e Dumnezeu') { r.fills = [P('pink-soft')]; r.name = 'Song Row · se redă'; }
  });
  const note = F('Note', 'HORIZONTAL', { fill: 'cyan-soft', r: 16, px: 14, py: 12, gap: 10, align: 'CENTER' }); add(c, note, true);
  note.appendChild(I(icP.download, 'cyanD', 18)); add(note, T('Descarcă playlisturile ca să le asculți și fără internet.', { st: 'SemiBold', sz: 13, wrap: true, lh: 140 }), true);
  mini(s); tab(s, 'Muzică'); return s;
}
function buildAudioPlayer() {
  const s = screen('Player', 0, 0, true); s.fills = [gradPaint('#ffe3ee', HEX.warm)];
  const c = F('Content', 'VERTICAL', { gap: 14, px: 24 }); c.paddingTop = 54; c.paddingBottom = 30; s.appendChild(c); c.layoutSizingHorizontal = 'FILL'; c.layoutSizingVertical = 'FILL';
  const top = F('Top Bar', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(c, top, true);
  const dn = iconBtn('back', 'ink', 'Înapoi'); dn.children.forEach(k => k.remove()); dn.appendChild(I(icM.down, 'ink', 22)); top.appendChild(dn);
  const ctx = F('Context', 'VERTICAL', { align: 'CENTER' }); top.appendChild(ctx);
  ctx.appendChild(T('SE REDĂ DIN', { st: 'ExtraBold', sz: 11, c: 'pink-text' })); ctx.appendChild(T('Toate cântecele', { st: 'ExtraBold', sz: 15 }));
  const mo = iconBtn('back', 'ink', 'More'); mo.children.forEach(k => k.remove()); mo.appendChild(I(icM.more, 'ink', 22)); top.appendChild(mo);
  const np = F('Now Playing', 'VERTICAL', { gap: 16, align: 'CENTER' }); add(c, np, true);
  const cov = box('Cover', 'pink-soft', 250, 30); cov.appendChild(I(ic.music, 'pink', 80)); np.appendChild(cov);
  const tr = F('Title Row', 'HORIZONTAL', { gap: 12, align: 'CENTER' }); add(np, tr, true);
  const ti = F('Titles', 'VERTICAL', { gap: 2 }); add(tr, ti, true);
  add(ti, T('Ce minunat e Dumnezeu', { f: 'Baloo 2', st: 'ExtraBold', sz: 28, lh: 105, wrap: true }), true); ti.appendChild(T('Eldad Kids · Live', { st: 'Bold', sz: 16, c: 'muted' }));
  const hb = box('Favorite', 'pink-soft', 48, 24); hb.appendChild(I(ic.heart, 'pink', 22, true)); tr.appendChild(hb);
  const pr = F('Progress', 'VERTICAL', { gap: 8 }); add(c, pr, true);
  const bar = figma.createFrame(); bar.name = 'Bar'; bar.resize(342, 16); bar.fills = []; bar.clipsContent = false; pr.appendChild(bar);
  const t1 = figma.createRectangle(); t1.resize(342, 6); t1.y = 5; t1.cornerRadius = 3; t1.fills = [P('border')]; bar.appendChild(t1);
  const t2 = figma.createRectangle(); t2.resize(136, 6); t2.y = 5; t2.cornerRadius = 3; t2.fills = [P('pink')]; bar.appendChild(t2);
  const kn = figma.createEllipse(); kn.resize(16, 16); kn.x = 128; kn.fills = [P('pink')]; kn.strokes = [P('paper')]; kn.strokeWeight = 3; bar.appendChild(kn);
  const tm = F('Times', 'HORIZONTAL', { justify: 'SPACE_BETWEEN' }); add(pr, tm, true); tm.appendChild(T('1:09', { st: 'Bold', sz: 13, c: 'muted' })); tm.appendChild(T('-3:21', { st: 'Bold', sz: 13, c: 'muted' }));
  const ct = F('Controls', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(c, ct, true);
  const g = (svg, n, col, solid) => { const b = box(n, null, 48, 24); b.appendChild(I(svg, col || 'ink', 24, solid)); return b; };
  ct.appendChild(g(icP.shuffle, 'Shuffle', 'pink')); ct.appendChild(g(icH.prev, 'Prev', 'ink', true));
  const pl = box('Pause', 'pink', 80, 40); pl.appendChild(I(icM.pause, 'paper', 30, true)); ct.appendChild(pl);
  ct.appendChild(g(icH.next, 'Next', 'ink', true)); ct.appendChild(g(icM.repeat, 'Repeat', 'muted'));
  spacer(c);
  const tools = F('Tools', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(c, tools, true);
  const tool = (svg, label, n) => { const b = F(n, 'VERTICAL', { gap: 4, align: 'CENTER' }); b.appendChild(I(svg, 'ink', 22)); b.appendChild(T(label, { st: 'Bold', sz: 12, c: 'muted' })); tools.appendChild(b); };
  tool(icP.timer, 'Temporizator', 'Timer'); tool(icP.download, 'Descarcă', 'Download'); tool(ic.users, 'Trimite', 'Share'); tool(icM.list, 'Lista', 'Queue');
  const nx = F('Up Next', 'HORIZONTAL', { fill: 'paper', r: 20, px: 12, py: 10, gap: 12, align: 'CENTER' }); add(c, nx, true);
  const nc = box('Cover', 'yellow-soft', 44, 12); nc.appendChild(I(ic.music, 'yellowD', 20)); nx.appendChild(nc);
  const nt = F('Info', 'VERTICAL', { gap: 1 }); add(nx, nt, true); nt.appendChild(T('URMEAZĂ', { st: 'ExtraBold', sz: 11, c: 'muted' })); nt.appendChild(T('Laudă', { st: 'ExtraBold', sz: 15 }));
  nx.appendChild(I(icM.list, 'muted', 20));
  return s;
}
async function replaceMuzica() {
  const old = frameByName('Muzică'); if (!old) throw new Error('nu găsesc Muzică');
  const p = old.parent, i = p.children.indexOf(old), x = old.x, y = old.y;
  const n = buildMuzica2(x, y); p.insertChild(i, n); n.x = x; n.y = y; old.remove();
  const oldP = frameByName('Player'); if (oldP) oldP.remove();
  placeInSection(n, buildAudioPlayer(), true);
  report.push('   Muzică refăcut, Player nou');
}

// ---------- Povești v2 (polish) ----------
function buildPovesti2(x, y) {
  const s = screen('Povești', x, y, false); const c = body(s, 22, false); c.paddingTop = 58;
  header(c, 'Povești', '6 povești din Biblie');
  chips(c, ['Toate', 'Curaj', 'Încredere', 'Ascultare', 'Generozitate']);
  // continuă să citești
  const st2 = STORIES[2];
  const cr = F('Continue Reading', 'HORIZONTAL', { fill: 'paper', r: 22, px: 12, py: 12, gap: 14, align: 'CENTER', stroke: 'border', sw: 1 }); add(c, cr, true);
  const cv = box('Cover', 'cyan-soft', 72, 16); cv.appendChild(I(ic.book, 'cyanD', 28)); cr.appendChild(cv);
  const ct = F('Text', 'VERTICAL', { gap: 4 }); add(cr, ct, true);
  ct.appendChild(T('CONTINUĂ SĂ CITEȘTI', { st: 'ExtraBold', sz: 11, c: 'cyanD' }));
  add(ct, T(st2[0], { st: 'ExtraBold', sz: 16, lines: 1 }), true);
  const pr = F('Progress', 'HORIZONTAL', { gap: 8, align: 'CENTER' }); add(ct, pr, true);
  const tr = figma.createFrame(); tr.name = 'Bar'; tr.resize(120, 6); tr.cornerRadius = 3; tr.fills = [P('soft')]; const f = figma.createRectangle(); f.resize(72, 6); f.cornerRadius = 3; f.fills = [P('cyanD')]; tr.appendChild(f); pr.appendChild(tr); tr.layoutSizingHorizontal = 'FILL';
  pr.appendChild(T('60%', { st: 'Bold', sz: 12, c: 'muted' }));
  const go = box('Go', 'cyanD', 40, 20); go.appendChild(I(ic.chev, 'paper', 20)); cr.appendChild(go);
  // povestea zilei
  sec(c, 'Povestea zilei');
  const s0 = STORIES[0];
  const fe = F('Featured Story', 'VERTICAL', { r: 28, px: 16, py: 16, gap: 12 }); add(c, fe, true);
  fe.fills = [gradPaint(HEX.violet, HEX.violetD)]; fe.clipsContent = true;
  deco(fe, 220, 200, -90, wPaint(0.1));
  const art = box('Story Art', 'paper', 318, 22, 160); art.appendChild(I(ic.book, 'violetD', 56)); add(fe, art, true);
  fe.appendChild(wText('POVESTEA ZILEI · ' + s0[5].toUpperCase(), { st: 'ExtraBold', sz: 11 }, 0.9));
  add(fe, wText(s0[0], { f: 'Baloo 2', st: 'ExtraBold', sz: 26, wrap: true, lh: 105 }), true);
  add(fe, wText(s0[6], { st: 'SemiBold', sz: 14, wrap: true, lh: 145 }, 0.92), true);
  const tags = F('Tags', 'HORIZONTAL', { gap: 6 }); fe.appendChild(tags);
  [s0[1], s0[2], s0[3]].forEach(t => { const g = F('Tag', 'HORIZONTAL', { r: 10, px: 9, py: 4 }); g.fills = [wPaint(0.2)]; g.appendChild(wText(t, { st: 'ExtraBold', sz: 12 })); tags.appendChild(g); });
  const acts = F('Actions', 'HORIZONTAL', { gap: 10 }); add(fe, acts, true);
  const b1 = pillBtn('Read Button', 'Citește povestea', ic.book, 'paper', 'violetD'); b1.strokes = []; grow(acts, b1); b1.layoutSizingVertical = 'HUG';
  const b2 = F('Listen Button', 'HORIZONTAL', { r: 24, px: 16, py: 13, gap: 8, align: 'CENTER', justify: 'CENTER' }); b2.fills = [wPaint(0.2)]; b2.appendChild(I(ic.headph, 'paper', 18)); b2.appendChild(wText('Ascultă', { st: 'ExtraBold', sz: 15 })); acts.appendChild(b2);
  // toate poveștile, în grilă
  const hd = sec(c, 'Toate poveștile'); hd.appendChild(T('6', { st: 'ExtraBold', sz: 14, c: 'muted' }));
  const grid = F('Stories Grid', 'HORIZONTAL', { gap: 12 }); grid.layoutWrap = 'WRAP'; grid.counterAxisSpacing = 16; add(c, grid, true);
  STORIES.forEach(st => {
    const card = F('Story Row', 'VERTICAL', { gap: 8 }); grid.appendChild(card); card.counterAxisSizingMode = 'FIXED'; card.resize(169, 10); card.primaryAxisSizingMode = 'AUTO';
    const cov = box('Cover', TONE[st[4]][0], 169, 20, 132); cov.appendChild(I(ic.book, TONE[st[4]][1], 36)); card.appendChild(cov);
    const bd = F('Theme', 'HORIZONTAL', { fill: TONE[st[4]][0], r: 8, px: 8, py: 3 }); bd.appendChild(T(st[1], { st: 'ExtraBold', sz: 11, c: st[4] === 'pink' ? 'pink-text' : TONE[st[4]][1] })); card.appendChild(bd);
    add(card, T(st[0], { st: 'ExtraBold', sz: 15, lines: 2, lh: 125 }), true);
    const m = F('Meta', 'HORIZONTAL', { gap: 5, align: 'CENTER' }); card.appendChild(m); m.appendChild(I(ic.headph, 'muted', 13)); m.appendChild(T(st[2] + ' · ' + st[3], { st: 'Bold', sz: 12, c: 'muted' }));
  });
  // pentru părinți
  const note = F('Parent Note', 'HORIZONTAL', { fill: 'yellow-soft', r: 22, px: 14, py: 14, gap: 12 }); add(c, note, true);
  const nb = box('Icon', 'paper', 40, 13); nb.appendChild(I(ic.shield, 'yellowD', 20)); note.appendChild(nb);
  const nt = F('Text', 'VERTICAL', { gap: 3 }); add(note, nt, true);
  nt.appendChild(T('Pentru părinți', { st: 'ExtraBold', sz: 15 }));
  add(nt, T('Fiecare poveste are referința biblică, „Ce învățăm” și întrebări pentru discuția în familie.', { st: 'SemiBold', sz: 13, wrap: true, lh: 140 }), true);
  mini(s); tab(s, 'Povești'); return s;
}
async function replacePovesti() {
  const old = frameByName('Povești'); if (!old) throw new Error('nu găsesc Povești');
  const p = old.parent, i = p.children.indexOf(old), x = old.x, y = old.y;
  const n = buildPovesti2(x, y); p.insertChild(i, n); n.x = x; n.y = y; old.remove();
}

// ---------- Poveste · Detaliu v2 (polish) ----------
const STORY_PARAS = [
  'Cu mult timp în urmă, poporul Israel era pregătit de luptă împotriva filistenilor. Cele două armate stăteau pe dealuri opuse, iar între ele era o vale. În fiecare zi, din tabăra filistenilor ieșea un războinic uriaș pe nume Goliat.',
  'Goliat era foarte înalt, purta o armură grea și îi provoca pe israeliți să trimită un singur om care să lupte cu el. Când îl auzeau, soldații se temeau și nimeni nu voia să înainteze.',
  'Într-o zi, David a venit în tabără ca să le aducă mâncare fraților săi mai mari. David nu era soldat. Era un tânăr păstor care avea grijă de oile tatălui său. Când l-a auzit pe Goliat batjocorind poporul lui Dumnezeu, David s-a întrebat de ce toți se temeau atât de tare.',
  'David și-a amintit cum Dumnezeu îl ajutase să-și apere turma atunci când veniseră animale sălbatice. El știa că nu era cel mai puternic dintre oameni, dar avea încredere în Dumnezeu.',
  'Regele Saul i-a oferit armura lui, însă era prea grea pentru David. Așa că David a mers spre vale cu ceea ce știa să folosească: praștia lui și câteva pietre netede.',
  'Goliat a râs când l-a văzut. Dar David i-a spus că nu vine bazându-se pe sabie sau suliță, ci în Numele Domnului. A pus o piatră în praștie, a rotit-o și a aruncat-o. Piatra l-a lovit pe Goliat, iar uriașul a căzut.',
  'În acea zi, toți au văzut că Dumnezeu poate lucra și prin cineva pe care ceilalți îl consideră prea mic sau prea slab. David nu a câștigat pentru că era cel mai mare, ci pentru că a ales să se încreadă în Dumnezeu.',
];
function roundBtn(name, svg, col, solid) { const b = box(name, 'paper', 44, 22); b.appendChild(I(svg, col, 22, solid)); return b; }
function buildStory2(x, y) {
  const st = STORIES[0];
  const s = screen('Poveste · Detaliu', x, y, false); s.itemSpacing = -32;
  // ilustrația pe toată lățimea, cu butoanele deasupra
  const hero = figma.createFrame(); hero.name = 'Hero'; hero.resize(390, 320); hero.fills = [P('violet-soft')]; hero.clipsContent = true; s.appendChild(hero); hero.layoutSizingHorizontal = 'FILL';
  const art = box('Story Art', 'violet-soft', 390, 0, 320); art.appendChild(I(ic.book, 'violetD', 88)); hero.appendChild(art); art.x = 0; art.y = 0;
  const tb = F('Top Bar', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); hero.appendChild(tb); tb.primaryAxisSizingMode = 'FIXED'; tb.resize(350, 44); tb.x = 20; tb.y = 54;
  tb.appendChild(roundBtn('Înapoi', ic.back, 'ink'));
  const rt = F('Right', 'HORIZONTAL', { gap: 8 }); tb.appendChild(rt); rt.appendChild(roundBtn('Mărime text', ic.text, 'ink')); rt.appendChild(roundBtn('Favorit', ic.heart, 'pink', true));
  // foaia cu textul
  const c = F('Content', 'VERTICAL', { fill: 'warm', px: 20, gap: 18 }); c.paddingTop = 26; c.paddingBottom = 40; c.topLeftRadius = c.topRightRadius = 32;
  s.appendChild(c); c.layoutSizingHorizontal = 'FILL';
  const handle = figma.createRectangle(); handle.name = 'Handle'; handle.resize(40, 5); handle.cornerRadius = 3; handle.fills = [P('border')];
  const hw = F('Handle Row', 'HORIZONTAL', { justify: 'CENTER' }); add(c, hw, true); hw.appendChild(handle);
  const tags = F('Tags', 'HORIZONTAL', { gap: 6 }); add(c, tags, true);
  [[st[1], 'violet-soft', 'violetD'], [st[2], 'soft', 'ink'], [st[3], 'soft', 'ink']].forEach(([t, bg, fg]) => { const g = F('Tag', 'HORIZONTAL', { fill: bg, r: 10, px: 10, py: 5 }); g.appendChild(T(t, { st: 'ExtraBold', sz: 12, c: fg })); tags.appendChild(g); });
  const tt = F('Title', 'VERTICAL', { gap: 6 }); add(c, tt, true);
  add(tt, T(st[0], { f: 'Baloo 2', st: 'ExtraBold', sz: 32, wrap: true, lh: 102 }), true);
  const ref = F('Reference', 'HORIZONTAL', { gap: 6, align: 'CENTER' }); tt.appendChild(ref); ref.appendChild(I(ic.book, 'pink-text', 16)); ref.appendChild(T(st[5], { st: 'ExtraBold', sz: 14, c: 'pink-text' }));
  add(c, pillBtn('Book Mode', 'Citește ca o carte', ic.book, 'violet-soft', 'violetD'), false);
  const rp = F('Reading Progress', 'HORIZONTAL', { gap: 10, align: 'CENTER' }); add(c, rp, true);
  const bar = figma.createFrame(); bar.name = 'Bar'; bar.resize(200, 6); bar.cornerRadius = 3; bar.fills = [P('soft')]; const bf = figma.createRectangle(); bf.resize(30, 6); bf.cornerRadius = 3; bf.fills = [P('violet')]; bar.appendChild(bf); rp.appendChild(bar); bar.layoutSizingHorizontal = 'FILL';
  rp.appendChild(T('Ai citit 15% · mai sunt 6 min', { st: 'Bold', sz: 12, c: 'muted' }));
  const txt = F('Story Text', 'VERTICAL', { gap: 16 }); add(c, txt, true);
  STORY_PARAS.forEach((p, i) => add(txt, T(p, i === 0 ? { st: 'SemiBold', sz: 18, wrap: true, lh: 155 } : { sz: 17, wrap: true, lh: 160 }), true));
  const end = F('The End', 'HORIZONTAL', { gap: 10, align: 'CENTER', justify: 'CENTER' }); add(c, end, true);
  end.appendChild(I(ic.star, 'yellow', 14, true)); end.appendChild(T('Sfârșit', { f: 'Baloo 2', st: 'ExtraBold', sz: 18, c: 'muted' })); end.appendChild(I(ic.star, 'yellow', 14, true));
  const mor = F('Moral', 'HORIZONTAL', { fill: 'yellow-soft', r: 24, px: 16, py: 16, gap: 12 }); add(c, mor, true);
  const mb = box('Icon', 'paper', 40, 13); mb.appendChild(I(ic.star, 'yellowD', 20, true)); mor.appendChild(mb);
  const mt = F('Text', 'VERTICAL', { gap: 4 }); add(mor, mt, true);
  mt.appendChild(T('Ce învățăm', { st: 'ExtraBold', sz: 15 }));
  add(mt, T('Curajul adevărat nu vine din cât de puternici suntem noi, ci din încrederea că Dumnezeu este mai mare decât lucrurile care ne sperie.', { st: 'SemiBold', sz: 15, wrap: true, lh: 150 }), true);
  const qh = sec(c, 'Hai să vorbim'); qh.appendChild(T('pentru familie', { st: 'Bold', sz: 13, c: 'muted' }));
  const qs = F('Discussion', 'VERTICAL', { gap: 8 }); add(c, qs, true);
  ['De ce se temeau soldații de Goliat?', 'În ce și-a pus David încrederea?', 'Ce lucru pare foarte mare sau greu pentru tine și ai putea să-I ceri lui Dumnezeu curaj?'].forEach((q, i) => {
    const r = F('Question', 'HORIZONTAL', { fill: 'paper', r: 18, px: 14, py: 14, gap: 12 }); add(qs, r, true);
    const n = box('Nr', 'violetD', 28, 14); n.appendChild(T(String(i + 1), { st: 'ExtraBold', sz: 13, c: 'paper' })); r.appendChild(n);
    add(r, T(q, { st: 'Bold', sz: 15, wrap: true, lh: 140 }), true);
  });
  const done = pillBtn('Mark Read', 'Am citit povestea', ic.check, 'paper', 'ink'); add(c, done, true);
  sec(c, 'Alte povești', 'Toate');
  const car = carousel(c, 'More Stories');
  STORIES.slice(1, 4).forEach(o => {
    const card = F('Story Card', 'VERTICAL', { gap: 8 }); car.appendChild(card); card.counterAxisSizingMode = 'FIXED'; card.resize(156, 10); card.primaryAxisSizingMode = 'AUTO';
    const cv = box('Cover', TONE[o[4]][0], 156, 20, 116); cv.appendChild(I(ic.book, TONE[o[4]][1], 36)); card.appendChild(cv);
    add(card, T(o[0], { st: 'ExtraBold', sz: 14, lines: 2, lh: 125 }), true); card.appendChild(T(o[1] + ' · ' + o[2], { st: 'SemiBold', sz: 12, c: 'muted' }));
  });
  // bara de ascultare
  const ab = F('Audio Bar', 'HORIZONTAL', { fill: 'ink', r: 24, px: 10, py: 10, gap: 12, align: 'CENTER' });
  const dock = F('Audio Dock', 'VERTICAL', { px: 16 }); dock.paddingTop = 8; dock.paddingBottom = 30; dock.fills = [P('warm')]; s.appendChild(dock); dock.layoutSizingHorizontal = 'FILL';
  add(dock, ab, true);
  const lb = box('Listen', 'pink', 48, 24); lb.appendChild(I(ic.play, 'paper', 20, true)); ab.appendChild(lb);
  const at = F('Text', 'VERTICAL', { gap: 4 }); add(ab, at, true);
  at.appendChild(T('Ascultă povestea', { st: 'ExtraBold', sz: 15, c: 'paper' }));
  const ap = figma.createFrame(); ap.name = 'Bar'; ap.resize(150, 4); ap.cornerRadius = 2; ap.fills = [wPaint(0.25)]; const af = figma.createRectangle(); af.resize(0.01, 4); af.fills = [P('pink')]; ap.appendChild(af); at.appendChild(ap); ap.layoutSizingHorizontal = 'FILL';
  at.appendChild(wText('Citită cu voce · 7 min', { st: 'SemiBold', sz: 12 }, 0.75));
  const q = F('Q', 'HORIZONTAL', { r: 14, px: 10, py: 7 }); q.fills = [wPaint(0.15)]; q.appendChild(wText('3 întrebări', { st: 'ExtraBold', sz: 12 })); ab.appendChild(q);
  return s;
}
async function replaceStory() {
  const old = frameByName('Poveste · Detaliu'); if (!old) throw new Error('nu găsesc Poveste · Detaliu');
  if (old.findOne(n => n.name === 'Book')) { report.push('   Poveste · Detaliu e acum cartea (modul „book”), nu o refac'); return; }
  const p = old.parent, i = p.children.indexOf(old), x = old.x, y = old.y;
  const n = buildStory2(x, y); p.insertChild(i, n); n.x = x; n.y = y; old.remove();
}

// ---------- Video v2 + Player video v2 (polish) ----------
const DARK2 = '#24242c';
function dTag(t, bg, fg) { const g = F('Tag', 'HORIZONTAL', { fill: bg, r: 10, px: 9, py: 4 }); g.appendChild(T(t, { st: 'ExtraBold', sz: 12, c: fg })); return g; }
function buildVideo2(x, y) {
  const s = screen('Video', x, y, false); const c = body(s, 22, false); c.paddingTop = 58;
  header(c, 'Video', 'Cântece animate și clipuri', iconBtn('search', 'ink', 'Caută'));
  chips(c, ['Toate', 'Cântece animate', 'Cu echipa Eldad Kids']);
  const v0 = VIDEOS[0];
  const fe = F('Video Feature', 'VERTICAL', { fill: 'ink', r: 28 }); add(c, fe, true); fe.clipsContent = true;
  const th = videoThumb(350, 197, 0, 68); add(fe, th, true);
  const fi = F('Info', 'VERTICAL', { px: 18, py: 18, gap: 8 }); add(fe, fi, true);
  const tg = F('Tags', 'HORIZONTAL', { gap: 6 }); fi.appendChild(tg); tg.appendChild(dTag('NOU', 'yellow', 'ink')); tg.appendChild(dTag('Cântec animat', DARK2, 'paper'));
  fi.appendChild(T(v0[0], { f: 'Baloo 2', st: 'ExtraBold', sz: 30, c: 'paper', lh: 105 }));
  add(fi, T('Povestea lui Samuel, cântată și animată pe înțelesul copiilor.', { st: 'SemiBold', sz: 14, c: 'border', wrap: true, lh: 145 }), true);
  const ac = F('Actions', 'HORIZONTAL', { gap: 10, align: 'CENTER' }); add(fi, ac, true);
  const w = pillBtn('Watch', 'Urmărește', ic.play, 'pink', 'paper', true); ac.appendChild(w);
  const fv = box('Favorite', DARK2, 46, 23); fv.appendChild(I(ic.heart, 'paper', 20)); ac.appendChild(fv);
  const sp = F('sp', 'HORIZONTAL'); sp.resize(1, 1); add(ac, sp, true);
  ac.appendChild(T('22 oct 2026', { st: 'Bold', sz: 12, c: 'border' }));
  for (const [title, kind, sub] of [['Cântece animate', 'animat', 'Povești biblice cântate'], ['Cu echipa Eldad Kids', 'echipa', 'Videoclipuri oficiale']]) {
    const h = sec(c, title); h.appendChild(T(sub, { st: 'Bold', sz: 12, c: 'muted' }));
    const row = carousel(c, 'Videos · ' + kind);
    VIDEOS.filter(v => v[3] === kind).forEach(v => { const card = videoCard(row, v, 250, 141); fixedW(card, 250); });
  }
  const yt = F('YouTube Card', 'HORIZONTAL', { fill: 'paper', r: 22, px: 14, py: 14, gap: 12, align: 'CENTER', stroke: 'border', sw: 1 }); add(c, yt, true);
  const yb = box('i', '#ff0033', 48, 14); yb.appendChild(I(ic.play, 'paper', 20, true)); yt.appendChild(yb);
  const yx = F('t', 'VERTICAL', { gap: 2 }); add(yt, yx, true); yx.appendChild(T('Canalul Eldad Kids', { st: 'ExtraBold', sz: 15 })); add(yx, T('Toate videoclipurile, pe YouTube · se deschide în afara aplicației', { st: 'SemiBold', sz: 12, c: 'muted', wrap: true, lh: 135 }), true);
  yt.appendChild(I(ic.ext, 'ink', 20));
  const note = F('Parent Note', 'HORIZONTAL', { fill: 'cyan-soft', r: 18, px: 14, py: 12, gap: 10 }); add(c, note, true);
  note.appendChild(I(ic.shield, 'cyanD', 20)); add(note, T('Videoclipurile rulează aici, în aplicație. Doar linkurile marcate cu săgeată deschid YouTube.', { st: 'SemiBold', sz: 13, wrap: true, lh: 140 }), true);
  mini(s); tab(s, 'Video'); return s;
}
function buildPlayerVideo2(x, y) {
  const s = screen('Player video', x, y, false); s.fills = [P('ink')];
  const c = F('Content', 'VERTICAL', { gap: 18 }); c.paddingTop = 54; c.paddingBottom = 40; s.appendChild(c); c.layoutSizingHorizontal = 'FILL';
  const top = F('Top Bar', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER', px: 20 }); add(c, top, true);
  const back = box('Înapoi', DARK2, 44, 22); back.appendChild(I(ic.back, 'paper', 22)); top.appendChild(back);
  top.appendChild(T('Video', { f: 'Baloo 2', st: 'ExtraBold', sz: 20, c: 'paper' }));
  const fav = box('Favorit', DARK2, 44, 22); fav.appendChild(I(ic.heart, 'pink', 20, true)); top.appendChild(fav);
  // playerul, pe toată lățimea
  const pv = F('Video Player', 'VERTICAL', {}); add(c, pv, true); pv.clipsContent = true;
  const th = videoThumb(390, 220, 0, 64); add(pv, th, true);
  th.children[0].children[0].remove(); th.children[0].appendChild(I(icM.pause, 'pink', 26, true));
  const ctl = F('Controls', 'VERTICAL', { px: 20, py: 12, gap: 10 }); ctl.fills = [P(DARK2)]; add(pv, ctl, true);
  const tr = figma.createFrame(); tr.name = 'Progress'; tr.resize(350, 4); tr.cornerRadius = 2; tr.fills = [wPaint(0.2)]; const fl = figma.createRectangle(); fl.resize(120, 4); fl.cornerRadius = 2; fl.fills = [P('pink')]; tr.appendChild(fl); ctl.appendChild(tr); tr.layoutSizingHorizontal = 'FILL';
  const row = F('Buttons', 'HORIZONTAL', { gap: 20, align: 'CENTER' }); add(ctl, row, true);
  const pz = I(icM.pause, 'paper', 18, true); pz.name = 'icon-pause'; row.appendChild(pz); row.appendChild(I(icH.next, 'paper', 18, true));
  const sp = F('sp', 'HORIZONTAL'); sp.resize(1, 1); add(row, sp, true);
  row.appendChild(I('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>', 'paper', 18));
  // detalii
  const d = F('Details', 'VERTICAL', { px: 20, gap: 16 }); add(c, d, true);
  const tg = F('Tags', 'HORIZONTAL', { gap: 6 }); d.appendChild(tg); tg.appendChild(dTag('Cântec animat', 'yellow', 'ink')); tg.appendChild(dTag('22 oct 2026', DARK2, 'paper'));
  d.appendChild(T('Samuel', { f: 'Baloo 2', st: 'ExtraBold', sz: 32, c: 'paper', lh: 105 }));
  add(d, T('Cântec animat Eldad Kids despre Samuel, copilul care a învățat să asculte glasul lui Dumnezeu.', { st: 'SemiBold', sz: 15, c: 'border', wrap: true, lh: 150 }), true);
  const acts = F('Actions', 'HORIZONTAL', { gap: 10 }); add(d, acts, true);
  const a1 = F('Favorite Pill', 'HORIZONTAL', { fill: 'pink', r: 22, px: 16, py: 11, gap: 8, align: 'CENTER' }); a1.appendChild(I(ic.heart, 'paper', 16, true)); a1.appendChild(T('Favorit', { st: 'ExtraBold', sz: 14, c: 'paper' })); acts.appendChild(a1);
  const a2 = F('YouTube Pill', 'HORIZONTAL', { fill: DARK2, r: 22, px: 16, py: 11, gap: 8, align: 'CENTER' }); a2.appendChild(T('Pe YouTube', { st: 'ExtraBold', sz: 14, c: 'paper' })); a2.appendChild(I(ic.ext, 'paper', 16)); acts.appendChild(a2);
  const a3 = F('Share Pill', 'HORIZONTAL', { fill: DARK2, r: 22, px: 14, py: 11, gap: 8, align: 'CENTER' }); a3.appendChild(I(ic.users, 'paper', 16)); acts.appendChild(a3);
  const sl = F('Story Link', 'HORIZONTAL', { fill: DARK2, r: 20, px: 10, py: 10, gap: 12, align: 'CENTER' }); add(d, sl, true);
  const cv = box('Cover', 'pink-soft', 60, 14); cv.appendChild(I(ic.book, 'pink', 24)); sl.appendChild(cv);
  const st = F('t', 'VERTICAL', { gap: 2 }); add(sl, st, true); st.appendChild(T('CITEȘTE ȘI POVESTEA', { st: 'ExtraBold', sz: 11, c: 'yellow' })); add(st, T('Samuel Îl ascultă pe Dumnezeu', { st: 'ExtraBold', sz: 15, c: 'paper', wrap: true }), true);
  sl.appendChild(I(ic.chev, 'border', 20));
  d.appendChild(T('Urmează', { f: 'Baloo 2', st: 'Bold', sz: 21, c: 'paper' }));
  const list = F('Up Next', 'VERTICAL', { gap: 12 }); add(d, list, true);
  VIDEOS.slice(1).forEach(v => {
    const r = F('Next Row', 'HORIZONTAL', { gap: 12, align: 'CENTER' }); add(list, r, true);
    r.appendChild(videoThumb(132, 74, 14, 28));
    const tx = F('Info', 'VERTICAL', { gap: 3 }); add(r, tx, true); add(tx, T(v[0], { st: 'ExtraBold', sz: 15, c: 'paper', lines: 2 }), true); tx.appendChild(T(v[1] + ' · ' + shortDate(v[2]), { st: 'SemiBold', sz: 12, c: 'border' }));
  });
  return s;
}
async function replaceVideoScreens() {
  for (const [name, build] of [['Video', buildVideo2], ['Player video', buildPlayerVideo2]]) {
    const old = frameByName(name); if (!old) throw new Error('nu găsesc ' + name);
    const p = old.parent, i = p.children.indexOf(old), x = old.x, y = old.y;
    const n = build(x, y); p.insertChild(i, n); n.x = x; n.y = y; old.remove();
  }
}

// ---------- Cont v2 (polish) ----------
function contGroup(c, title, name, rows) {
  const wrap = F('Group · ' + (title || name), 'VERTICAL', { gap: 8 }); add(c, wrap, true);
  if (title) { const l = T(title.toUpperCase(), { st: 'ExtraBold', sz: 12, c: 'muted' }); wrap.appendChild(l); l.name = 'Group Title'; }
  const g = F(name, 'VERTICAL', { fill: 'paper', r: 22, px: 6, py: 4 }); add(wrap, g, true);
  rows.forEach(([label, icon, bg, fg, right], i) => {
    const r = F('Row ' + label, 'HORIZONTAL', { px: 10, py: 12, gap: 12, align: 'CENTER' }); add(g, r, true); if (i < rows.length - 1) divider(r);
    const b = box('i', bg, 36, 12); b.appendChild(I(icon, fg, 18)); r.appendChild(b);
    add(r, T(label, { st: 'Bold', sz: 15 }), true);
    if (right) r.appendChild(right);
    r.appendChild(I(label === 'Shop Kids' ? ic.ext : ic.chev, 'muted', 18));
  });
  return g;
}
function meta(t, bg, fg) { if (!bg) return T(t, { st: 'Bold', sz: 13, c: 'muted' }); const b = F('Badge', 'HORIZONTAL', { fill: bg, r: 8, px: 7, py: 2 }); b.appendChild(T(t, { st: 'ExtraBold', sz: 11, c: fg })); return b; }
function buildCont2(x, y) {
  const s = screen('Cont', x, y, false); const c = body(s, 18, false); c.paddingTop = 58;
  const hd = F('Header', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(c, hd, true);
  hd.appendChild(T('Contul meu', { f: 'Baloo 2', st: 'ExtraBold', sz: 30 }));
  const gear = iconBtn('alert', 'ink', 'Gear'); gear.children.forEach(k => k.remove()); gear.appendChild(I(icA.gear, 'ink', 22)); hd.appendChild(gear);
  // profil
  const pf = F('Profile', 'HORIZONTAL', { fill: 'paper', r: 24, px: 14, py: 14, gap: 14, align: 'CENTER' }); add(c, pf, true);
  const av = box('Avatar', 'violet-soft', 64, 32); av.appendChild(T('DB', { f: 'Baloo 2', st: 'ExtraBold', sz: 24, c: 'violetD' })); pf.appendChild(av);
  const ed = box('Edit', 'paper', 24, 12); ed.strokes = [P('border')]; ed.strokeWeight = 1.5; ed.appendChild(I('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>', 'ink', 12)); av.appendChild(ed); ed.layoutPositioning = 'ABSOLUTE'; ed.x = 42; ed.y = 42;
  const pt = F('Info', 'VERTICAL', { gap: 3 }); add(pf, pt, true);
  pt.appendChild(T('Daniel Bran', { f: 'Baloo 2', st: 'ExtraBold', sz: 21, lh: 110 }));
  pt.appendChild(T('daniel@exemplu.ro', { st: 'SemiBold', sz: 13, c: 'muted' }));
  const bd = F('Badge', 'HORIZONTAL', { fill: 'pink-soft', r: 8, px: 8, py: 3, gap: 4, align: 'CENTER' }); bd.appendChild(I(ic.shield, 'pink-text', 11)); bd.appendChild(T('Cont de părinte', { st: 'ExtraBold', sz: 11, c: 'pink-text' })); pt.appendChild(bd);
  const eh = I(ic.chev, 'muted', 20); eh.name = 'Edit Hint'; pf.appendChild(eh);
  // comunitatea
  const cb = F('Community Banner', 'HORIZONTAL', { r: 24, px: 16, py: 16, gap: 12, align: 'CENTER' }); add(c, cb, true);
  cb.fills = [gradPaint(HEX.violet, HEX.violetD)]; cb.clipsContent = true; deco(cb, 140, 250, -60, wPaint(0.1));
  const ib = box('Icon', null, 48, 16); ib.fills = [wPaint(0.2)]; ib.appendChild(I(ic.users, 'paper', 24)); cb.appendChild(ib);
  const ct = F('Text', 'VERTICAL', { gap: 2 }); add(cb, ct, true);
  ct.appendChild(wText('Comunitatea părinților', { st: 'ExtraBold', sz: 16 }));
  add(ct, wText('Grup WhatsApp: sfaturi, evenimente, rugăciune', { st: 'SemiBold', sz: 12, wrap: true, lh: 135 }, 0.9), true);
  const go = F('Go', 'HORIZONTAL', { fill: 'paper', r: 18, px: 12, py: 8 }); go.appendChild(T('Intră', { st: 'ExtraBold', sz: 13, c: 'violetD' })); cb.appendChild(go);
  // modul copil, evidențiat
  const km = F('Row Modul copil', 'HORIZONTAL', { fill: 'yellow-soft', r: 22, px: 14, py: 14, gap: 12, align: 'CENTER' }); add(c, km, true);
  const kb = box('i', 'paper', 44, 14); kb.appendChild(I(icK.smile, 'yellowD', 22)); km.appendChild(kb);
  const kt = F('Text', 'VERTICAL', { gap: 2 }); add(km, kt, true);
  const kr = F('Title', 'HORIZONTAL', { gap: 6, align: 'CENTER' }); kt.appendChild(kr); kr.appendChild(T('Modul copil', { st: 'ExtraBold', sz: 15 })); kr.appendChild(meta('NOU', 'pink', 'paper'));
  add(kt, T('Un spațiu sigur doar pentru copii, cu timp de ecran', { st: 'SemiBold', sz: 12, c: 'muted', wrap: true }), true);
  km.appendChild(I(ic.chev, 'ink', 18));
  // grupuri
  contGroup(c, 'Activitatea mea', 'Menu', [
    ['Favorite', ic.heart, 'pink-soft', 'pink'],
    ['Descărcările mele', icP.download, 'cyan-soft', 'cyanD', meta('9 cântece')],
    ['Înscrierile mele', ic.cal, 'yellow-soft', 'yellowD', meta('1 eveniment')],
  ]);
  contGroup(c, 'Eldad Kids', 'Menu Eldad', [
    ['Shop Kids', ic.bag, 'pink-soft', 'pink'],
    ['Evenimente & tabere', ic.star, 'violet-soft', 'violetD'],
  ]);
  contGroup(c, 'Ajutor și setări', 'Menu 2', [
    ['Setări', icA.gear, 'soft', 'ink'],
    ['Siguranță & confidențialitate', ic.lock, 'soft', 'ink'],
    ['Despre Eldad Kids', ic.alert, 'soft', 'ink'],
    ['Contact', ic.mail, 'soft', 'ink'],
  ]);
  const lo = F('Row Ieși din cont', 'HORIZONTAL', { fill: 'paper', r: 22, py: 14, gap: 8, align: 'CENTER', justify: 'CENTER' }); add(c, lo, true);
  lo.appendChild(I('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>', 'pink-text', 18)); lo.appendChild(T('Ieși din cont', { st: 'ExtraBold', sz: 15, c: 'pink-text' }));
  const v = F('Version', 'HORIZONTAL', { justify: 'CENTER' }); add(c, v, true); v.appendChild(T('Eldad Kids · versiunea 1.0', { st: 'SemiBold', sz: 12, c: 'muted' }));
  tab(s, 'Cont'); return s;
}
async function replaceCont() {
  const old = frameByName('Cont'); if (!old) throw new Error('nu găsesc Cont');
  const p = old.parent, i = p.children.indexOf(old), x = old.x, y = old.y;
  const n = buildCont2(x, y); p.insertChild(i, n); n.x = x; n.y = y; old.remove();
}

// ---------- Welcome, Onboarding, Login, Register v2 (polish) ----------
const icAuth = {
  google: '<path d="M21.8 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.5a4.7 4.7 0 0 1-2 3.1v2.5h3.3c1.9-1.8 3-4.4 3-7.5Z"/><path d="M12 22c2.7 0 5-.9 6.8-2.4l-3.3-2.5c-.9.6-2.1 1-3.5 1-2.7 0-5-1.8-5.8-4.3H2.8v2.6A10 10 0 0 0 12 22Z"/><path d="M6.2 13.8a6 6 0 0 1 0-3.8V7.4H2.8a10 10 0 0 0 0 9Z"/><path d="M12 5.9c1.5 0 2.9.5 4 1.5l3-3A10 10 0 0 0 2.8 7.4L6.2 10c.8-2.4 3.1-4.1 5.8-4.1Z"/>',
  apple: '<path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.6-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8A4.8 4.8 0 0 0 4.1 9.6c-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8s1.9.8 3.2.8c1.3 0 2.1-1.2 2.9-2.4.9-1.3 1.3-2.6 1.3-2.7-.1 0-2.5-1-2.4-4.1ZM14 5.5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4Z"/>',
};
function authBlobs(s) {
  const mk = (d, x, y, col) => { const e = figma.createEllipse(); e.name = 'Blob'; e.resize(d, d); e.fills = [{ type: 'SOLID', color: hx(HEX[col]) }]; s.insertChild(0, e); e.layoutPositioning = 'ABSOLUTE'; e.x = x; e.y = y; return e; };
  mk(300, -140, -120, 'pink-soft'); mk(220, 250, 40, 'cyan-soft'); mk(160, 290, 560, 'yellow-soft');
}
function socialBtns(p) {
  const g = F('Social', 'VERTICAL', { gap: 10 }); add(p, g, true);
  const gb = F('Google Button', 'HORIZONTAL', { fill: 'paper', r: 26, gap: 10, align: 'CENTER', justify: 'CENTER', stroke: 'border', sw: 1.5 }); add(g, gb, true); gb.counterAxisSizingMode = 'FIXED'; gb.resize(350, 52); gb.layoutSizingHorizontal = 'FILL';
  gb.appendChild(I(icAuth.google, 'ink', 20, true)); gb.appendChild(T('Continuă cu Google', { st: 'ExtraBold', sz: 16 }));
  const ab = F('Apple Button', 'HORIZONTAL', { fill: 'ink', r: 26, gap: 10, align: 'CENTER', justify: 'CENTER' }); add(g, ab, true); ab.counterAxisSizingMode = 'FIXED'; ab.resize(350, 52); ab.layoutSizingHorizontal = 'FILL';
  ab.appendChild(I(icAuth.apple, 'paper', 20, true)); ab.appendChild(T('Continuă cu Apple', { st: 'ExtraBold', sz: 16, c: 'paper' }));
  const or = F('Or', 'HORIZONTAL', { gap: 12, align: 'CENTER' }); add(p, or, true);
  const line = () => { const l = figma.createRectangle(); l.resize(100, 1); l.fills = [P('border')]; or.appendChild(l); l.layoutGrow = 1; };
  line(); or.appendChild(T('sau cu email', { st: 'Bold', sz: 13, c: 'muted' })); line();
}
function onboard2(name, idx, title, sub, bubbles, first) {
  const w = screen(name, 0, 0, true); w.paddingLeft = w.paddingRight = 20; w.paddingTop = 58; w.paddingBottom = 34; w.counterAxisAlignItems = 'CENTER'; w.itemSpacing = 18; w.clipsContent = true;
  authBlobs(w);
  const top = F('Top', 'HORIZONTAL', { justify: first ? 'MAX' : 'SPACE_BETWEEN', align: 'CENTER' }); add(w, top, true);
  if (!first) top.appendChild(roundBtn('Înapoi', ic.back, 'ink'));
  const ex = F('Skip', 'HORIZONTAL', { fill: 'paper', r: 18, px: 14, py: 9, stroke: 'border', sw: 1 }); ex.appendChild(T('Explorează fără cont', { st: 'ExtraBold', sz: 14, c: 'pink-text' })); top.appendChild(ex);
  spacer(w); w.appendChild(logo(first ? 230 : 170));
  const art = F('Illustration', 'HORIZONTAL', { gap: 14, align: 'CENTER', justify: 'CENTER' }); w.appendChild(art);
  bubbles.forEach(([t, k, s, rot]) => { const b = box('Bubble ' + k, TONE[t][0], s, s / 3); b.strokes = [P('paper')]; b.strokeWeight = 4; b.strokeAlign = 'OUTSIDE'; b.appendChild(I(ic[k], TONE[t][1], s * 0.45, k === 'play')); b.rotation = rot; art.appendChild(b); });
  const cp = F('Copy', 'VERTICAL', { gap: 10 }); add(w, cp, true);
  add(cp, T(title, { f: 'Baloo 2', st: 'ExtraBold', sz: 32, wrap: true, center: true, lh: 102 }), true);
  add(cp, T(sub, { st: 'SemiBold', sz: 16, c: 'muted', wrap: true, center: true, lh: 145 }), true);
  if (first) {
    const facts = F('Facts', 'HORIZONTAL', { gap: 8, justify: 'CENTER' }); add(cp, facts, true);
    [['11 cântece', 'cyan'], ['6 povești', 'yellow'], ['4 video', 'violet']].forEach(([t, tone]) => { const f = F('Fact', 'HORIZONTAL', { fill: TONE[tone][0], r: 12, px: 10, py: 5 }); f.appendChild(T(t, { st: 'ExtraBold', sz: 12, c: TONE[tone][1] })); facts.appendChild(f); });
  }
  const dots = F('Pager', 'HORIZONTAL', { gap: 6, align: 'CENTER' }); [0, 1, 2].forEach(i => { const r = figma.createRectangle(); r.resize(i === idx ? 24 : 8, 8); r.cornerRadius = 4; r.fills = [P(i === idx ? 'pink' : 'border')]; dots.appendChild(r); }); w.appendChild(dots);
  spacer(w);
  const ac = F('Actions', 'VERTICAL', { gap: 12 }); add(w, ac, true);
  btnP(ac, idx === 1 ? 'Mai departe' : 'Creează cont de părinte'); btnS(ac, 'Am deja cont');
  if (first) add(ac, T('Continuând, ești de acord cu Termenii și Politica de confidențialitate.', { st: 'SemiBold', sz: 12, c: 'muted', wrap: true, center: true }), true);
  return w;
}
function authHead(c, title, sub) {
  const top = F('Top Bar', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(c, top, true);
  top.appendChild(roundBtn('Înapoi', ic.back, 'ink')); top.appendChild(logo(96)); top.appendChild(fixedSpace(44, 44));
  const tb = F('Title', 'VERTICAL', { gap: 6 }); add(c, tb, true);
  add(tb, T(title, { f: 'Baloo 2', st: 'ExtraBold', sz: 32, wrap: true, lh: 102 }), true);
  add(tb, T(sub, { st: 'SemiBold', sz: 15, c: 'muted', wrap: true, lh: 145 }), true);
}
function buildLogin2() {
  const s = screen('02 Login', 0, 0, false); const c = body(s, 20, false); c.paddingTop = 58; c.paddingBottom = 34;
  authHead(c, 'Bine ai revenit!', 'Intră în contul de părinte ca să-ți vezi favoritele, descărcările și înscrierile.');
  socialBtns(c);
  const form = F('Form', 'VERTICAL', { gap: 14 }); add(c, form, true);
  input(form, 'Email', 'nume@exemplu.ro'); input(form, 'Parolă', '••••••••', true);
  const opt = F('Options', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(form, opt, true);
  const rm = F('Remember', 'HORIZONTAL', { gap: 8, align: 'CENTER' }); opt.appendChild(rm);
  const bx = box('Box', 'pink', 22, 7); bx.appendChild(I(ic.check, 'paper', 14)); rm.appendChild(bx); rm.appendChild(T('Ține-mă minte', { st: 'SemiBold', sz: 14 }));
  opt.appendChild(T('Ai uitat parola?', { st: 'ExtraBold', sz: 14, c: 'pink-text' }));
  btnP(c, 'Intră în cont');
  const sw = F('Switch', 'HORIZONTAL', { justify: 'CENTER' }); add(c, sw, true); sw.appendChild(T('Nu ai cont? Creează unul', { st: 'ExtraBold', sz: 14, c: 'pink-text' }));
  const note = F('Parent Note', 'HORIZONTAL', { fill: 'cyan-soft', r: 16, px: 14, py: 12, gap: 10, align: 'CENTER' }); add(c, note, true);
  note.appendChild(I(ic.shield, 'cyanD', 18)); add(note, T('Contul e doar pentru părinți. Copiii folosesc aplicația din Modul copil.', { st: 'SemiBold', sz: 13, wrap: true, lh: 140 }), true);
  return s;
}
function buildRegister2() {
  const s = screen('03 Register', 0, 0, false); const c = body(s, 20, false); c.paddingTop = 58; c.paddingBottom = 34;
  authHead(c, 'Cont de părinte', 'Durează un minut. Îți salvăm favoritele, descărcările și înscrierile.');
  socialBtns(c);
  const form = F('Form', 'VERTICAL', { gap: 14 }); add(c, form, true);
  input(form, 'Nume', 'Daniel Bran'); input(form, 'Email', 'nume@exemplu.ro'); input(form, 'Parolă', 'Minimum 8 caractere', true);
  const hint = F('Password Hint', 'HORIZONTAL', { gap: 6, align: 'CENTER' }); form.appendChild(hint); hint.appendChild(I(ic.check, HEX.success, 14)); hint.appendChild(T('Cel puțin 8 caractere, cu o cifră', { st: 'Bold', sz: 12, c: 'muted' }));
  const cons = F('Consents', 'VERTICAL', { gap: 12, fill: 'paper', r: 18, px: 14, py: 14 }); add(c, cons, true);
  checkRow(cons, 'Confirm că sunt părinte sau tutore', true);
  checkRow(cons, 'Accept Termenii și Politica de confidențialitate', true);
  checkRow(cons, 'Vreau noutăți despre evenimente (opțional)', false);
  btnP(c, 'Creează contul');
  const sw = F('Switch', 'HORIZONTAL', { justify: 'CENTER' }); add(c, sw, true); sw.appendChild(T('Ai deja cont? Intră', { st: 'ExtraBold', sz: 14, c: 'pink-text' }));
  return s;
}
function swapFrame(name, n) {
  const old = frameByName(name); if (!old) { n.remove(); return false; }
  const p = old.parent, i = p.children.indexOf(old), x = old.x, y = old.y; p.insertChild(i, n); n.x = x; n.y = y; old.remove(); return true;
}
function loginErrorFrom(src) {
  const s = src.clone(); s.name = 'Login · eroare';
  const form = s.findOne(n => n.name === 'Form'); form.parent.insertChild(form.parent.children.indexOf(form), (() => { const b = errorBanner('Email sau parolă greșită. Mai încearcă o dată.'); return b; })());
  const ban = s.findOne(n => n.name === 'Error Banner'); if (ban) ban.layoutSizingHorizontal = 'FILL';
  const inputs = form.findAll(n => n.type === 'INSTANCE' && n.name === 'Input Field');
  inputs.forEach(markFieldError); if (inputs[1]) form.insertChild(form.children.indexOf(inputs[1]) + 1, errorText('Verifică parola și încearcă din nou.'));
  return s;
}
function registerErrorsFrom(src) {
  const s = src.clone(); s.name = 'Register · erori';
  const form = s.findOne(n => n.name === 'Form');
  const inputs = form.findAll(n => n.type === 'INSTANCE' && n.name === 'Input Field');
  if (inputs[1]) { inputs[1].setProperties({ [K.iT]: 'daniel@exemplu' }); markFieldError(inputs[1]); form.insertChild(form.children.indexOf(inputs[1]) + 1, errorText('Adresa de email nu pare corectă.')); }
  if (inputs[2]) { inputs[2].setProperties({ [K.iT]: '••••' }); markFieldError(inputs[2]); form.insertChild(form.children.indexOf(inputs[2]) + 1, errorText('Parola are nevoie de cel puțin 8 caractere.')); }
  const hint = s.findOne(n => n.name === 'Password Hint'); if (hint) hint.remove();
  const cons = s.findOne(n => n.name === 'Consents'); const first = cons && cons.children[0];
  if (first) { const bx = first.findOne(n => n.name === 'Box'); bx.children.forEach(ch => ch.remove()); bx.fills = [P('paper')]; bx.strokes = [P('pink-text')]; bx.strokeWeight = 2; bx.strokeAlign = 'INSIDE'; cons.insertChild(1, errorText('Confirmă că ești părinte sau tutore ca să continui.')); }
  return s;
}
async function replaceAuthScreens() {
  const out = [];
  const W = [['01 Welcome', 0, 'Cântece, povești și video despre Isus', 'Un loc sigur pentru copii, administrat de părinți.', [['cyan', 'music', 84, -8], ['yellow', 'book', 108, 0], ['violet', 'play', 84, 8]], true],
    ['Onboarding 2 · Povești', 1, 'Povești de citit și de ascultat', 'Povești biblice pe înțelesul copiilor, cu întrebări pentru discuția în familie.', [['yellow', 'book', 84, -8], ['violet', 'heart', 108, 0], ['cyan', 'headph', 84, 8]], false],
    ['Onboarding 3 · Comunitate', 2, 'O comunitate pentru părinți', 'Resurse pentru acasă, evenimente și tabere, într-un grup WhatsApp doar pentru părinți.', [['pink', 'users', 84, -8], ['violet', 'cal', 108, 0], ['yellow', 'star', 84, 8]], false]];
  for (const [n, i, t, sub, b, first] of W) if (swapFrame(n, onboard2(n, i, t, sub, b, first))) out.push(n);
  const lg = buildLogin2(); if (swapFrame('02 Login', lg)) out.push('Login');
  const rg = buildRegister2(); if (swapFrame('03 Register', rg)) out.push('Register');
  if (frameByName('Login · eroare')) { swapFrame('Login · eroare', loginErrorFrom(lg)); out.push('Login · eroare'); }
  if (frameByName('Register · erori')) { swapFrame('Register · erori', registerErrorsFrom(rg)); out.push('Register · erori'); }
  report.push('   ' + out.length + ' ecrane refăcute: ' + out.join(', '));
}

// ---------- Shop Kids + Evenimente v2 (polish) ----------
const EVENTS2 = [
  { title: 'Zi de bucurie Eldad Kids', type: 'Eveniment copii', date: '24 OCT', dateLong: '24 octombrie 2026', time: '11:00', place: 'Centrul Eldad', city: 'Câmpulung Moldovenesc', age: '4–12 ani', status: 'Înscrieri deschise', avail: '18 din 80 de locuri libere', tone: 'yellow', open: true },
  { title: 'Cântăm împreună LIVE', type: 'Muzică & concert', date: '14 NOV', time: '18:00', city: 'Suceava', age: '5+ ani', status: 'Locuri disponibile', tone: 'pink', open: true },
  { title: 'O zi cu sens', type: 'Evanghelizare', date: '28 NOV', time: '10:30', city: 'Vatra Dornei', age: '6–13 ani', status: 'Înscrieri deschise', tone: 'cyan', open: true },
  { title: 'Tabăra Curaj', type: 'Tabără', date: '27–30 DEC', time: '4 zile', city: 'Poiana Stampei', age: '8–14 ani', status: 'Înscrieri în curând', tone: 'violet', open: false },
];
function datePill(t, onDark) { const d = F('Date', 'HORIZONTAL', { fill: 'paper', r: 12, px: 10, py: 5 }); d.appendChild(T(t, { st: 'ExtraBold', sz: 12, c: 'ink' })); return d; }
function statusPill(e) { const b = F('Status', 'HORIZONTAL', { fill: e.open ? '#dff3e1' : 'soft', r: 10, px: 8, py: 3, gap: 5, align: 'CENTER' }); const d = figma.createEllipse(); d.resize(7, 7); d.fills = [P(e.open ? HEX.success : 'muted')]; b.appendChild(d); b.appendChild(T(e.status, { st: 'ExtraBold', sz: 11, c: e.open ? '#2f7a39' : 'muted' })); return b; }
function buildEvents2(x, y) {
  const s = screen('Evenimente', x, y, false); const c = body(s, 20, false); c.paddingTop = 58;
  topBar(c, 'Evenimente');
  chips(c, ['Toate', 'Evenimente copii', 'Tabere', 'Muzică & concerte', 'Evanghelizări']);
  const e = EVENTS2[0];
  const fc = F('Event Card', 'VERTICAL', { fill: 'paper', r: 26 }); add(c, fc, true); fc.clipsContent = true;
  const art = box('Event Art', TONE[e.tone][0], 350, 0, 180); art.appendChild(I(ic.star, TONE[e.tone][1], 64)); add(fc, art, true);
  const dp = datePill(e.date); art.appendChild(dp); dp.layoutPositioning = 'ABSOLUTE'; dp.x = 14; dp.y = 14;
  const fi = F('Info', 'VERTICAL', { px: 16, py: 16, gap: 10 }); add(fc, fi, true);
  const tr = F('Tags', 'HORIZONTAL', { gap: 6, align: 'CENTER' }); fi.appendChild(tr); tr.appendChild(statusPill(e)); tr.appendChild(dTag(e.type, 'soft', 'ink'));
  add(fi, T(e.title, { f: 'Baloo 2', st: 'ExtraBold', sz: 24, wrap: true, lh: 105 }), true);
  const mt = F('Meta', 'VERTICAL', { gap: 6 }); add(fi, mt, true);
  [[ic.clock, 'Sâmbătă, ' + e.dateLong + ' · ' + e.time], [ic.pin, e.place + ', ' + e.city], [ic.users, e.age]].forEach(([k, t]) => { const r = F('Line', 'HORIZONTAL', { gap: 8, align: 'CENTER' }); add(mt, r, true); r.appendChild(I(k, 'muted', 16)); add(r, T(t, { st: 'SemiBold', sz: 13, c: 'muted', wrap: true }), true); });
  const sb = figma.createFrame(); sb.name = 'Seats Bar'; sb.resize(318, 8); sb.cornerRadius = 4; sb.fills = [P('soft')]; const sf = figma.createRectangle(); sf.resize(250, 8); sf.cornerRadius = 4; sf.fills = [P('yellow')]; sb.appendChild(sf); fi.appendChild(sb); sb.layoutSizingHorizontal = 'FILL';
  const br = F('Bottom', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(fi, br, true);
  br.appendChild(T(e.avail, { st: 'ExtraBold', sz: 13, c: 'pink-text' }));
  br.appendChild(pillBtn('Enroll', 'Înscrie copilul', ic.check, 'pink', 'paper'));
  const h = sec(c, 'Urmează'); h.appendChild(T(String(EVENTS2.length - 1), { st: 'ExtraBold', sz: 14, c: 'muted' }));
  const list = F('Events List', 'VERTICAL', { gap: 12 }); add(c, list, true);
  EVENTS2.slice(1).forEach(ev => {
    const r = F('Event Card', 'HORIZONTAL', { fill: 'paper', r: 22, px: 10, py: 10, gap: 12, align: 'CENTER' }); add(list, r, true);
    const a = box('Event Art', TONE[ev.tone][0], 92, 16, 92); a.appendChild(I(ic.star, TONE[ev.tone][1], 30)); r.appendChild(a);
    const tx = F('Info', 'VERTICAL', { gap: 4 }); add(r, tx, true);
    tx.appendChild(T(ev.date + ' · ' + ev.type.toUpperCase(), { st: 'ExtraBold', sz: 11, c: ev.tone === 'pink' ? 'pink-text' : TONE[ev.tone][1] }));
    add(tx, T(ev.title, { st: 'ExtraBold', sz: 16, wrap: true }), true);
    add(tx, T(ev.city + ' · ' + ev.time + ' · ' + ev.age, { st: 'SemiBold', sz: 12, c: 'muted', wrap: true }), true);
    tx.appendChild(statusPill(ev));
    r.appendChild(I(ic.chev, 'muted', 18));
  });
  const pn = F('Parent Note', 'HORIZONTAL', { fill: 'cyan-soft', r: 18, px: 14, py: 12, gap: 10 }); add(c, pn, true); pn.appendChild(I(ic.shield, 'cyanD', 20));
  add(pn, T('Copilul se înscrie prin părinte sau tutore. Înscrierile tale le găsești în Cont → Înscrierile mele.', { st: 'SemiBold', sz: 13, wrap: true, lh: 140 }), true);
  return s;
}
function buildEventDetail2(x, y, full) {
  const e = full ? Object.assign({}, EVENTS2[0], { status: 'Locuri epuizate', open: false }) : EVENTS2[0];
  const s = screen(full ? 'Eveniment · Plin' : 'Eveniment · Detaliu', x, y, false); s.itemSpacing = -32;
  const hero = figma.createFrame(); hero.name = 'Hero'; hero.resize(390, 300); hero.fills = [P('yellow-soft')]; hero.clipsContent = true; s.appendChild(hero); hero.layoutSizingHorizontal = 'FILL';
  const art = box('Event Art', 'yellow-soft', 390, 0, 300); art.appendChild(I(ic.star, 'yellowD', 80)); hero.appendChild(art); art.x = 0; art.y = 0;
  const tb = F('Top Bar', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); hero.appendChild(tb); tb.primaryAxisSizingMode = 'FIXED'; tb.resize(350, 44); tb.x = 20; tb.y = 54;
  tb.appendChild(roundBtn('Înapoi', ic.back, 'ink')); tb.appendChild(roundBtn('Salvează', ic.heart, 'pink'));
  const c = F('Content', 'VERTICAL', { fill: 'warm', px: 20, gap: 18 }); c.paddingTop = 24; c.paddingBottom = 32; c.topLeftRadius = c.topRightRadius = 32; s.appendChild(c); c.layoutSizingHorizontal = 'FILL';
  const tags = F('Tags', 'HORIZONTAL', { gap: 6, align: 'CENTER' }); add(c, tags, true); tags.appendChild(statusPill(e)); tags.appendChild(dTag(e.type, 'soft', 'ink'));
  add(c, T(e.title, { f: 'Baloo 2', st: 'ExtraBold', sz: 30, wrap: true, lh: 102 }), true);
  add(c, T('O zi cu jocuri, muzică, povești și activități prin care cei mici descoperă credința într-un mod cald și memorabil.', { st: 'SemiBold', sz: 15, c: 'muted', wrap: true, lh: 150 }), true);
  const g = F('Facts', 'HORIZONTAL', { gap: 10 }); g.layoutWrap = 'WRAP'; g.counterAxisSpacing = 10; add(c, g, true);
  [[ic.cal, 'Data', 'Sâm., 24 oct'], [ic.clock, 'Ora', '11:00'], [ic.pin, 'Locul', 'Câmpulung Mold.'], [ic.users, 'Vârsta', '4–12 ani']].forEach(([k, l, v]) => {
    const f = F('Fact', 'VERTICAL', { fill: 'paper', r: 18, px: 12, py: 12, gap: 6 }); f.counterAxisSizingMode = 'FIXED'; f.resize(170, 10); f.primaryAxisSizingMode = 'AUTO'; g.appendChild(f);
    const b = box('i', 'yellow-soft', 32, 10); b.appendChild(I(k, 'yellowD', 16)); f.appendChild(b);
    f.appendChild(T(l, { st: 'Bold', sz: 12, c: 'muted' })); f.appendChild(T(v, { st: 'ExtraBold', sz: 15 }));
  });
  const seats = F('Seats', 'VERTICAL', { fill: 'paper', r: 18, px: 14, py: 14, gap: 8 }); add(c, seats, true);
  const sh = F('Head', 'HORIZONTAL', { justify: 'SPACE_BETWEEN' }); add(seats, sh, true); sh.appendChild(T('Locuri', { st: 'ExtraBold', sz: 14 })); sh.appendChild(T(full ? '0 libere din 80' : '18 libere din 80', { st: 'ExtraBold', sz: 14, c: full ? 'muted' : 'pink-text' }));
  const sb = figma.createFrame(); sb.name = 'Seats Bar'; sb.resize(322, 8); sb.cornerRadius = 4; sb.fills = [P('soft')]; const sf = figma.createRectangle(); sf.resize(full ? 322 : 251, 8); sf.cornerRadius = 4; sf.fills = [P(full ? 'muted' : 'yellow')]; sb.appendChild(sf); seats.appendChild(sb); sb.layoutSizingHorizontal = 'FILL';
  seats.appendChild(T(full ? '80 de copii înscriși · lista de așteptare e deschisă' : '62 de copii înscriși · se umple repede', { st: 'SemiBold', sz: 12, c: 'muted' }));
  if (full) { const wl = F('Waitlist Note', 'HORIZONTAL', { fill: 'yellow-soft', r: 18, px: 14, py: 12, gap: 10, align: 'CENTER' }); add(c, wl, true); wl.appendChild(I(ic.clock, 'yellowD', 20)); add(wl, T('Dacă se eliberează un loc, primul de pe listă primește o notificare și are 24 de ore să confirme.', { st: 'SemiBold', sz: 13, wrap: true, lh: 140 }), true); }
  sec(c, 'Ce vor face copiii');
  const hl = F('Highlights', 'VERTICAL', { gap: 10 }); add(c, hl, true);
  ['Jocuri și activități de grup', 'Povești biblice explicate pe înțelesul copiilor', 'Muzică și momente interactive'].forEach(h => { const r = F('Highlight', 'HORIZONTAL', { gap: 10, align: 'CENTER' }); add(hl, r, true); const bx = box('ok', 'yellow-soft', 28, 14); bx.appendChild(I(ic.check, 'yellowD', 15)); r.appendChild(bx); add(r, T(h, { st: 'SemiBold', sz: 15, wrap: true }), true); });
  sec(c, 'Program');
  const pg = F('Schedule', 'VERTICAL', { gap: 0 }); add(c, pg, true);
  [['11:00', 'Primire & jocuri', 'Intrare, acomodare și activități scurte de grup.'], ['12:00', 'Povestea zilei', 'Moment biblic explicat într-un limbaj potrivit copiilor.'], ['13:00', 'Muzică & activități', 'Cântece, jocuri și atelier creativ.']].forEach(([h, t, d], i, arr) => {
    const r = F('Slot', 'HORIZONTAL', { gap: 14 }); add(pg, r, true);
    const rail = F('Rail', 'VERTICAL', { align: 'CENTER' }); r.appendChild(rail); rail.layoutSizingVertical = 'FILL';
    const dot = figma.createEllipse(); dot.resize(14, 14); dot.fills = [P('yellow')]; dot.strokes = [P('paper')]; dot.strokeWeight = 3; rail.appendChild(dot);
    if (i < arr.length - 1) { const ln = figma.createRectangle(); ln.resize(2, 40); ln.fills = [P('border')]; rail.appendChild(ln); ln.layoutGrow = 1; }
    const tx = F('t', 'VERTICAL', { gap: 2 }); tx.paddingBottom = 16; add(r, tx, true);
    tx.appendChild(T(h, { st: 'ExtraBold', sz: 12, c: 'yellowD' })); tx.appendChild(T(t, { st: 'ExtraBold', sz: 15 })); add(tx, T(d, { st: 'SemiBold', sz: 13, c: 'muted', wrap: true }), true);
  });
  const pn = F('Parent Note', 'HORIZONTAL', { fill: 'cyan-soft', r: 18, px: 14, py: 12, gap: 10 }); add(c, pn, true); pn.appendChild(I(ic.shield, 'cyanD', 20));
  add(pn, T('Participarea copilului se face prin părinte sau tutore. Detaliile finale despre program și preluare vor fi comunicate înainte de eveniment.', { st: 'SemiBold', sz: 13, wrap: true, lh: 145 }), true);
  const bar = bottomBar(s); bar.layoutMode = 'HORIZONTAL'; bar.counterAxisAlignItems = 'CENTER'; bar.itemSpacing = 14;
  const bt = F('Info', 'VERTICAL'); bar.appendChild(bt); bt.appendChild(T(full ? 'Locuri epuizate' : '18 locuri libere', { st: 'ExtraBold', sz: 15, c: full ? 'pink-text' : 'ink' })); bt.appendChild(T(full ? '3 pe lista de așteptare' : 'Sâm., 24 oct · 11:00', { st: 'SemiBold', sz: 12, c: 'muted' }));
  const bp = btnP(bar, full ? 'Intră pe listă' : 'Înscrie copilul'); bp.layoutSizingHorizontal = 'FILL';
  return s;
}
function productCard2(parent, p) {
  const [name, price, old, inStock, tone] = p; const [title, author] = name.split(' – ');
  const card = F(inStock ? 'Product Card' : 'Product Card · Stoc epuizat', 'VERTICAL', { fill: 'paper', r: 22, px: 10, py: 10, gap: 6 }); parent.appendChild(card);
  card.counterAxisSizingMode = 'FIXED'; card.resize(169, 10); card.primaryAxisSizingMode = 'AUTO';
  const cv = box('Cover', TONE[tone][0], 149, 16, 180); cv.appendChild(I(ic.book, TONE[tone][1], 38)); add(card, cv, true); if (!inStock) cv.opacity = 0.55;
  if (old) { const b = F('Sale', 'HORIZONTAL', { fill: 'pink', r: 8, px: 7, py: 3 }); b.appendChild(T('-17%', { st: 'ExtraBold', sz: 11, c: 'paper' })); cv.appendChild(b); b.layoutPositioning = 'ABSOLUTE'; b.x = 8; b.y = 8; }
  if (!inStock) { const b = F('Sold Out', 'HORIZONTAL', { fill: 'ink', r: 8, px: 7, py: 3 }); b.appendChild(T('Stoc epuizat', { st: 'ExtraBold', sz: 11, c: 'paper' })); cv.appendChild(b); b.layoutPositioning = 'ABSOLUTE'; b.x = 8; b.y = 8; }
  add(card, T(title, { st: 'ExtraBold', sz: 14, lines: 2, lh: 125 }), true);
  add(card, T(author || 'Carte pentru copii', { st: 'SemiBold', sz: 12, c: 'muted', lines: 1 }), true);
  const pr = F('Price Row', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(card, pr, true);
  const pc = F('Price', 'VERTICAL'); pr.appendChild(pc);
  pc.appendChild(T(price, { f: 'Baloo 2', st: 'ExtraBold', sz: 18, c: inStock ? 'pink-text' : 'muted' }));
  if (old) { const o = T(old, { st: 'SemiBold', sz: 12, c: 'muted' }); o.textDecoration = 'STRIKETHROUGH'; pc.appendChild(o); }
  const ab = box('Add', inStock ? 'pink' : 'soft', 38, 19); ab.appendChild(I(inStock ? ic.ext : ic.bell || ic.alert, inStock ? 'paper' : 'muted', 16)); pr.appendChild(ab);
  return card;
}
function buildShop2(x, y) {
  const s = screen('Shop Kids', x, y, false); const c = body(s, 20, false); c.paddingTop = 58;
  topBar(c, 'Shop Kids', [iconBtn('cart', 'pink', 'Coș')]);
  const hb = F('Intro', 'HORIZONTAL', { r: 26, px: 18, py: 18, gap: 14, align: 'CENTER' }); add(c, hb, true);
  hb.fills = [gradPaint(HEX.pink, HEX['pink-text'])]; hb.clipsContent = true; deco(hb, 160, 240, -50, wPaint(0.12));
  const ht = F('Text', 'VERTICAL', { gap: 4 }); add(hb, ht, true);
  ht.appendChild(wText('Cărți pentru copii', { f: 'Baloo 2', st: 'ExtraBold', sz: 24, lh: 105 }));
  add(ht, wText('Selecție din Eldad Shop. Comanda și livrarea se fac pe eldadshop.ro.', { st: 'SemiBold', sz: 13, wrap: true, lh: 140 }, 0.92), true);
  const ib = box('Icon', 'paper', 56, 18); ib.appendChild(I(ic.book, 'pink', 28)); hb.appendChild(ib);
  chips(c, ['Toate', 'Reduceri', 'Povești', 'Biografii']);
  // recomandat
  const p0 = PRODUCTS[0]; const [t0, a0] = p0[0].split(' – ');
  const fe = F('Featured Product', 'HORIZONTAL', { fill: 'paper', r: 24, px: 12, py: 12, gap: 14, align: 'CENTER' }); add(c, fe, true);
  const fc = box('Cover', 'pink-soft', 110, 16, 150); fc.appendChild(I(ic.book, 'pink', 34)); fe.appendChild(fc);
  const ft = F('Info', 'VERTICAL', { gap: 6 }); add(fe, ft, true);
  ft.appendChild(dTag('RECOMANDAT · -17%', 'pink-soft', 'pink-text'));
  add(ft, T(t0, { f: 'Baloo 2', st: 'ExtraBold', sz: 22, wrap: true, lh: 105 }), true);
  ft.appendChild(T(a0, { st: 'SemiBold', sz: 13, c: 'muted' }));
  const fp = F('Price', 'HORIZONTAL', { gap: 8, align: 'CENTER' }); ft.appendChild(fp); fp.appendChild(T(p0[1], { f: 'Baloo 2', st: 'ExtraBold', sz: 20, c: 'pink-text' })); const o = T(p0[2], { st: 'SemiBold', sz: 13, c: 'muted' }); o.textDecoration = 'STRIKETHROUGH'; fp.appendChild(o);
  const fb = F('Add', 'HORIZONTAL', { fill: 'pink', r: 18, px: 14, py: 9, gap: 6, align: 'CENTER' }); fb.appendChild(T('Vezi în Shop', { st: 'ExtraBold', sz: 13, c: 'paper' })); fb.appendChild(I(ic.ext, 'paper', 14)); ft.appendChild(fb);
  const h = sec(c, 'Mai multe cărți'); h.appendChild(T(String(PRODUCTS.length - 1), { st: 'ExtraBold', sz: 14, c: 'muted' }));
  const g = F('Grid', 'HORIZONTAL', { gap: 12 }); g.layoutWrap = 'WRAP'; g.counterAxisSpacing = 14; add(c, g, true);
  PRODUCTS.slice(1).forEach(p => productCard2(g, p));
  const note = F('Note', 'HORIZONTAL', { fill: 'soft', r: 16, px: 14, py: 12, gap: 10, align: 'CENTER' }); add(c, note, true); note.appendChild(I(ic.lock, 'muted', 16)); add(note, T('Butoanele cu săgeată deschid produsul pe eldadshop.ro. Plata și livrarea se fac acolo.', { st: 'SemiBold', sz: 12, c: 'muted', wrap: true, lh: 140 }), true);
  btnS(c, 'Vezi tot magazinul');
  return s;
}
async function replaceShopEvents() {
  const out = [];
  for (const [name, build] of [['Shop Kids', buildShop2], ['Evenimente', buildEvents2], ['Eveniment · Detaliu', buildEventDetail2]]) {
    const old = frameByName(name); if (!old) { out.push('lipsește ' + name); continue; }
    const p = old.parent, i = p.children.indexOf(old), x = old.x, y = old.y;
    const n = build(x, y); p.insertChild(i, n); n.x = x; n.y = y; old.remove(); out.push(name);
  }
  report.push('   ' + out.join(', '));
}

// ---------- Modul copil v2 (polish): mai jucăuș ----------
function kidBlobs(s, a, b) {
  s.clipsContent = true;
  const mk = (d, x, y, col, op) => { const e = figma.createEllipse(); e.name = 'Blob'; e.resize(d, d); e.fills = [{ type: 'SOLID', color: hx(HEX[col]), opacity: op }]; s.insertChild(0, e); e.layoutPositioning = 'ABSOLUTE'; e.x = x; e.y = y; };
  mk(260, 230, -110, a, 1); mk(180, -90, 210, b, 1);
}
function kidTop2(c, title, sub) {
  const top = F('Top', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(c, top, true);
  const time = F('Time Left', 'HORIZONTAL', { fill: 'paper', r: 22, px: 12, py: 9, gap: 8, align: 'CENTER', stroke: 'border', sw: 1 }); top.appendChild(time);
  const cb = box('i', 'yellow-soft', 26, 13); cb.appendChild(I(ic.clock, 'yellowD', 15)); time.appendChild(cb);
  const tt = F('t', 'VERTICAL', { gap: 4 }); time.appendChild(tt); tt.appendChild(T('Mai ai 18 minute', { st: 'ExtraBold', sz: 13 }));
  const bar = figma.createFrame(); bar.name = 'Bar'; bar.resize(104, 5); bar.cornerRadius = 3; bar.fills = [P('soft')]; const f = figma.createRectangle(); f.resize(62, 5); f.cornerRadius = 3; f.fills = [P('yellow')]; bar.appendChild(f); tt.appendChild(bar);
  const lock = box('Parent Lock', 'paper', 44, 22); lock.strokes = [P('border')]; lock.strokeWeight = 1; lock.strokeAlign = 'INSIDE'; lock.appendChild(I(ic.lock, 'muted', 18)); top.appendChild(lock);
  const g = F('Title', 'VERTICAL', { gap: 0 }); add(c, g, true);
  g.appendChild(T(title, { f: 'Baloo 2', st: 'ExtraBold', sz: 40, lh: 105 })); if (sub) g.appendChild(T(sub, { f: 'Baloo 2', st: 'Bold', sz: 20, c: 'muted' }));
}
function kidTabBar2(active) {
  const bar = F('Kid Tab Bar', 'VERTICAL', { px: 16 }); bar.paddingTop = 8; bar.paddingBottom = 26;
  const pill = F('Pill', 'HORIZONTAL', { fill: 'paper', r: 32, px: 8, py: 8, justify: 'SPACE_BETWEEN', align: 'CENTER', stroke: 'border', sw: 1 }); add(bar, pill, true);
  for (const [l, k, bg, fg] of KID_TABS) {
    const on = l === active; const it = F('Kid Tab ' + l, 'VERTICAL', { gap: 2, align: 'CENTER', px: 14, py: 8, r: 24, fill: on ? bg : null });
    it.appendChild(I(k === 'home' ? homeIcon : ic[k], on ? fg : 'muted', 28, k === 'play' && on)); it.appendChild(T(l, { st: on ? 'ExtraBold' : 'Bold', sz: 13, c: on ? 'ink' : 'muted' })); pill.appendChild(it);
  }
  return bar;
}
function playBadge(parent, size, x, y) { const pb = box('Play', 'paper', size, size / 2); pb.appendChild(I(ic.play, 'pink', Math.round(size * 0.4), true)); parent.appendChild(pb); pb.layoutPositioning = 'ABSOLUTE'; pb.x = x; pb.y = y; return pb; }
function buildKidHome2(x, y) {
  const s = screen(KID.home, x, y, false); const c = body(s, 20, false); c.paddingTop = 58;
  kidBlobs(s, 'pink-soft', 'yellow-soft');
  kidTop2(c, 'Salut! 👋', 'Ce facem azi?');
  [['Ascultă', 'Cântece Eldad Kids', 'cyan', 'music'], ['Privește', 'Cântece animate și clipuri', 'violet', 'play'], ['Citește', 'Povești din Biblie', 'yellow', 'book']].forEach(([l, sub, tone, k]) => {
    const t = F('Kid Tile ' + l, 'HORIZONTAL', { fill: TONE[tone][0], r: 30, px: 16, py: 16, gap: 14, align: 'CENTER' }); add(c, t, true); t.clipsContent = true;
    deco(t, 150, 250, -40, { type: 'SOLID', color: hx(HEX[tone]), opacity: 0.25 });
    const b = box('Icon', 'paper', 76, 26); b.appendChild(I(ic[k], TONE[tone][1], 38, k === 'play')); t.appendChild(b);
    const tx = F('t', 'VERTICAL', { gap: 0 }); add(t, tx, true); tx.appendChild(T(l, { f: 'Baloo 2', st: 'ExtraBold', sz: 30, lh: 110 })); add(tx, T(sub, { st: 'Bold', sz: 14, c: 'muted', wrap: true }), true);
    const go = box('Go', 'paper', 40, 20); go.appendChild(I(ic.chev, TONE[tone][1], 20)); t.appendChild(go);
  });
  c.appendChild(T('Continuă', { f: 'Baloo 2', st: 'ExtraBold', sz: 24 }));
  const row = F('Recent', 'HORIZONTAL', { gap: 12 }); add(c, row, true);
  const a = F('Kid Recent Song', 'VERTICAL', { fill: 'paper', r: 24, px: 10, py: 10, gap: 8 }); add(row, a, true);
  const ac = box('Cover', 'pink-soft', 149, 18, 110); add(a, ac, true); ac.appendChild(I(ic.music, 'pink', 32)); playBadge(ac, 36, 104, 66);
  add(a, T('Ce minunat e Dumnezeu', { st: 'ExtraBold', sz: 16, lines: 1 }), true); a.appendChild(T('Cântec', { st: 'Bold', sz: 12, c: 'muted' }));
  const v = F('Kid Recent Video', 'VERTICAL', { fill: 'paper', r: 24, px: 10, py: 10, gap: 8 }); add(row, v, true);
  const vt = videoThumb(149, 110, 18, 36); add(v, vt, true);
  v.appendChild(T('Samuel', { st: 'ExtraBold', sz: 16 })); v.appendChild(T('Cântec animat', { st: 'Bold', sz: 12, c: 'muted' }));
  const tb = kidTabBar2('Acasă'); s.appendChild(tb); tb.layoutSizingHorizontal = 'FILL';
  return s;
}
function buildKidListen2(x, y) {
  const s = screen(KID2.listen, x, y, false); const c = body(s, 20, false); c.paddingTop = 58;
  kidBlobs(s, 'cyan-soft', 'pink-soft');
  kidTop2(c, 'Ascultă', 'Cântece Eldad Kids');
  const np = F('Kid Now Playing', 'VERTICAL', { r: 32, px: 18, py: 20, gap: 14, align: 'CENTER' }); add(c, np, true);
  np.fills = [gradPaint(HEX.pink, HEX['pink-text'])]; np.clipsContent = true; deco(np, 200, 220, -80, wPaint(0.1)); deco(np, 120, -50, 220, wPaint(0.08));
  const cv = box('Cover', 'paper', 180, 30); cv.appendChild(I(ic.music, 'pink', 60)); cv.strokes = [wPaint(0.6)]; cv.strokeWeight = 4; cv.strokeAlign = 'INSIDE'; np.appendChild(cv);
  add(np, wText('Ce minunat e Dumnezeu', { f: 'Baloo 2', st: 'ExtraBold', sz: 26, lh: 105, wrap: true, center: true }), true);
  const pr = figma.createFrame(); pr.name = 'Progress'; pr.resize(260, 8); pr.cornerRadius = 4; pr.fills = [wPaint(0.3)]; const pf = figma.createRectangle(); pf.resize(104, 8); pf.cornerRadius = 4; pf.fills = [P('paper')]; pr.appendChild(pf); np.appendChild(pr);
  const ctr = F('Controls', 'HORIZONTAL', { gap: 26, align: 'CENTER' }); np.appendChild(ctr);
  const prev = box('Prev', null, 56, 28); prev.fills = [wPaint(0.22)]; prev.appendChild(I(icH.prev, 'paper', 24, true)); ctr.appendChild(prev);
  const pp = box('Play/Pause', 'paper', 88, 44); pp.appendChild(I(icK.pause, 'pink', 36, true)); ctr.appendChild(pp);
  const nx = box('Next', null, 56, 28); nx.fills = [wPaint(0.22)]; nx.appendChild(I(icH.next, 'paper', 24, true)); ctr.appendChild(nx);
  c.appendChild(T('Alege un cântec', { f: 'Baloo 2', st: 'ExtraBold', sz: 24 }));
  const g = F('Grid', 'HORIZONTAL', { gap: 12 }); g.layoutWrap = 'WRAP'; g.counterAxisSpacing = 14; add(c, g, true);
  KID_SONGS.forEach(([t, tone]) => {
    const card = F('Kid Song', 'VERTICAL', { fill: 'paper', r: 24, px: 10, py: 10, gap: 8 }); g.appendChild(card); card.counterAxisSizingMode = 'FIXED'; card.resize(169, 10); card.primaryAxisSizingMode = 'AUTO';
    const cv2 = box('Cover', TONE[tone][0], 149, 18, 149); add(card, cv2, true); cv2.appendChild(I(ic.music, TONE[tone][1], 44)); playBadge(cv2, 40, 101, 101);
    add(card, T(t, { st: 'ExtraBold', sz: 16, lines: 2, lh: 120 }), true);
  });
  const tb = kidTabBar2('Ascultă'); s.appendChild(tb); tb.layoutSizingHorizontal = 'FILL';
  return s;
}
function buildKidWatch2(x, y) {
  const s = screen(KID2.watch, x, y, false); const c = body(s, 20, false); c.paddingTop = 58;
  kidBlobs(s, 'violet-soft', 'yellow-soft');
  kidTop2(c, 'Privește', 'Cântece animate și clipuri');
  VIDEOS.forEach(v => {
    const card = F('Kid Video Card', 'VERTICAL', { fill: 'paper', r: 28, px: 10, py: 10, gap: 10 }); add(c, card, true);
    const th = videoThumb(330, 186, 22, 76); add(card, th, true);
    const tx = F('t', 'HORIZONTAL', { px: 6, gap: 8, align: 'CENTER' }); tx.paddingBottom = 4; add(card, tx, true); add(tx, T(v[0], { f: 'Baloo 2', st: 'ExtraBold', sz: 24, wrap: true, lh: 105 }), true);
    const an = v[3] === 'animat'; const tag = F('Tag', 'HORIZONTAL', { fill: an ? 'yellow-soft' : 'cyan-soft', r: 12, px: 10, py: 5 }); tag.appendChild(T(an ? 'Animat' : 'Cu echipa', { st: 'ExtraBold', sz: 13, c: an ? 'yellowD' : 'cyanD' })); tx.appendChild(tag);
  });
  const tb = kidTabBar2('Privește'); s.appendChild(tb); tb.layoutSizingHorizontal = 'FILL';
  return s;
}
function buildKidRead2(x, y) {
  const s = screen(KID2.read, x, y, false); const c = body(s, 20, false); c.paddingTop = 58;
  kidBlobs(s, 'yellow-soft', 'cyan-soft');
  kidTop2(c, 'Citește', 'Povești din Biblie');
  const g = F('Grid', 'HORIZONTAL', { gap: 12 }); g.layoutWrap = 'WRAP'; g.counterAxisSpacing = 14; add(c, g, true);
  STORIES.forEach(st => {
    const card = F('Kid Story', 'VERTICAL', { fill: 'paper', r: 24, px: 10, py: 10, gap: 8 }); g.appendChild(card); card.counterAxisSizingMode = 'FIXED'; card.resize(169, 10); card.primaryAxisSizingMode = 'AUTO';
    const cv = box('Cover', TONE[st[4]][0], 149, 18, 128); add(card, cv, true); cv.appendChild(I(ic.book, TONE[st[4]][1], 40));
    add(card, T(st[0], { st: 'ExtraBold', sz: 16, lines: 3, lh: 120 }), true);
    const m = F('Meta', 'HORIZONTAL', { gap: 6, align: 'CENTER' }); card.appendChild(m);
    const hb = box('Listen', 'pink-soft', 26, 13); hb.appendChild(I(ic.headph, 'pink', 14)); m.appendChild(hb); m.appendChild(T(st[2], { st: 'Bold', sz: 12, c: 'muted' }));
  });
  const tb = kidTabBar2('Citește'); s.appendChild(tb); tb.layoutSizingHorizontal = 'FILL';
  return s;
}
async function replaceKidScreens() {
  const out = [];
  for (const [name, build] of [[KID.home, buildKidHome2], [KID2.listen, buildKidListen2], [KID2.watch, buildKidWatch2], [KID2.read, buildKidRead2]]) {
    const old = frameByName(name); if (!old) { out.push('lipsește ' + name); continue; }
    const p = old.parent, i = p.children.indexOf(old), x = old.x, y = old.y;
    const n = build(x, y); p.insertChild(i, n); n.x = x; n.y = y; old.remove(); out.push(name.replace('Modul copil · ', ''));
  }
  report.push('   ' + out.join(', '));
}

// ---------- Ecrane mici, lotul 1 (polish) ----------
function searchField(c, text, focus) {
  const row = F('Search Row', 'HORIZONTAL', { gap: 12, align: 'CENTER' }); add(c, row, true);
  const f = F('Search Field', 'HORIZONTAL', { fill: 'paper', r: 18, px: 14, gap: 10, align: 'CENTER', stroke: focus ? 'pink' : 'border', sw: focus ? 2 : 1.5 }); add(row, f, true); f.counterAxisSizingMode = 'FIXED'; f.resize(260, 52); f.layoutSizingHorizontal = 'FILL';
  f.appendChild(I(ic.search, 'ink', 20)); add(f, T(text, { st: 'Bold', sz: 16 }), true); const cl = box('Clear', 'soft', 26, 13); cl.appendChild(I(ic.x, 'muted', 14)); f.appendChild(cl);
  row.appendChild(T('Anulează', { st: 'ExtraBold', sz: 15, c: 'pink-text' }));
}
function resultRow(c, title, meta, tone, icon, kind) {
  const r = F('Row', 'HORIZONTAL', { fill: 'paper', r: 18, px: 10, py: 10, gap: 12, align: 'CENTER' }); add(c, r, true);
  const cv = box('Cover', TONE[tone][0], 56, 14); cv.appendChild(I(ic[icon], TONE[tone][1], 24, icon === 'play')); r.appendChild(cv);
  const tx = F('Info', 'VERTICAL', { gap: 3 }); add(r, tx, true);
  tx.appendChild(T(kind.toUpperCase(), { st: 'ExtraBold', sz: 10, c: tone === 'pink' ? 'pink-text' : TONE[tone][1] }));
  add(tx, T(title, { st: 'ExtraBold', sz: 15, lines: 1 }), true); tx.appendChild(T(meta, { st: 'SemiBold', sz: 12, c: 'muted' }));
  r.appendChild(I(ic.chev, 'muted', 18)); return r;
}
function buildSearch2(x, y) {
  const s = screen('Căutare', x, y, false); const c = body(s, 18, false); c.paddingTop = 58;
  searchField(c, 'Samuel', true);
  chips(c, ['Toate · 3', 'Povești', 'Muzică', 'Video']);
  const h1 = sec(c, 'Rezultate'); h1.appendChild(T('3', { st: 'ExtraBold', sz: 14, c: 'muted' }));
  resultRow(c, 'Samuel Îl ascultă pe Dumnezeu', 'Ascultare · 5–6 min · 4–8 ani', 'pink', 'book', 'Poveste');
  resultRow(c, 'Samuel', 'Cântec animat · 22 oct 2026', 'violet', 'play', 'Video');
  resultRow(c, 'Lupta de la Gabaon', 'Povești biblice · 4:14', 'yellow', 'music', 'Cântec');
  const h2 = sec(c, 'Căutări recente', 'Șterge');
  const rc = F('Recent', 'HORIZONTAL', { gap: 8 }); rc.layoutWrap = 'WRAP'; rc.counterAxisSpacing = 8; add(c, rc, true);
  ['Alo, Alo', 'Zacheu', 'Goliat', 'Tabără'].forEach(t => { const x2 = F('Chip', 'HORIZONTAL', { fill: 'paper', r: 18, px: 12, py: 8, gap: 6, align: 'CENTER', stroke: 'border', sw: 1 }); x2.appendChild(I(ic.clock, 'muted', 14)); x2.appendChild(T(t, { st: 'Bold', sz: 13 })); rc.appendChild(x2); });
  sec(c, 'Populare acum');
  const pop = F('Popular', 'VERTICAL', { fill: 'paper', r: 20, px: 6, py: 4 }); add(c, pop, true);
  ['Alo, Alo', 'David și uriașul Goliat', 'Cu toată inima'].forEach((t, i, a) => { const r = F('Popular Row', 'HORIZONTAL', { px: 10, py: 12, gap: 12, align: 'CENTER' }); add(pop, r, true); if (i < a.length - 1) divider(r); r.appendChild(T(String(i + 1), { f: 'Baloo 2', st: 'ExtraBold', sz: 20, c: 'pink' })); add(r, T(t, { st: 'Bold', sz: 15 }), true); r.appendChild(I(ext2(), 'muted', 16)); });
  tab(s, 'Acasă'); return s;
}
function ext2() { return '<path d="M7 17 17 7"/><path d="M7 7h10v10"/>'; }
function buildSearchEmpty(x, y) {
  const s = screen('Căutare · fără rezultate', x, y, true); const c = body(s, 18); c.paddingTop = 58;
  searchField(c, 'dinozaur', true);
  spacer(c); c.counterAxisAlignItems = 'CENTER';
  const ib = box('Icon', 'yellow-soft', 104, 52); ib.appendChild(I(ic.search, 'yellowD', 46)); c.appendChild(ib);
  titleBlock(c, 'N-am găsit nimic pentru „dinozaur”', 'Încearcă alt cuvânt sau caută după un personaj din Biblie, un cântec sau o temă, ca „curaj”.', true);
  const sg = F('Suggestions', 'HORIZONTAL', { gap: 8, justify: 'CENTER' }); sg.layoutWrap = 'WRAP'; sg.counterAxisSpacing = 8; add(c, sg, true);
  ['David', 'Curaj', 'Alo, Alo', 'Samuel'].forEach(t => { const ch = F('Suggestion', 'HORIZONTAL', { fill: 'pink-soft', r: 18, px: 14, py: 8 }); ch.appendChild(T(t, { st: 'ExtraBold', sz: 14, c: 'pink-text' })); sg.appendChild(ch); });
  spacer(c); tab(s, 'Acasă'); return s;
}
function buildFavEmpty(x, y) {
  const s = screen('Favorite · gol', x, y, true); const c = body(s, 20); c.paddingTop = 58;
  topBar(c, 'Favorite');
  const seg = F('Segmented', 'HORIZONTAL', { fill: 'soft', r: 18, px: 4, py: 4, gap: 4 }); add(c, seg, true);
  ['Toate', 'Cântece', 'Povești', 'Video'].forEach((l, i) => { const t = F('Seg', 'HORIZONTAL', { fill: i ? null : 'paper', r: 14, py: 10, align: 'CENTER', justify: 'CENTER' }); add(seg, t, true); t.appendChild(T(l, { st: i ? 'Bold' : 'ExtraBold', sz: 13, c: i ? 'muted' : 'ink' })); });
  spacer(c); c.counterAxisAlignItems = 'CENTER';
  const art = F('Art', 'HORIZONTAL', { gap: 10, align: 'CENTER' }); c.appendChild(art);
  [['cyan', 'music', 64, -10], ['pink', 'heart', 96, 0], ['yellow', 'book', 64, 10]].forEach(([t, k, sz, rot]) => { const b = box('Bubble', TONE[t][0], sz, sz / 3); b.appendChild(I(ic[k], TONE[t][1], sz * 0.45, k === 'heart')); b.rotation = rot; art.appendChild(b); });
  titleBlock(c, 'Încă nu ai favorite', 'Atinge inima de la un cântec, o poveste sau un video ca să le găsești rapid aici.', true);
  const a = F('Actions', 'HORIZONTAL', { gap: 10 }); add(c, a, true);
  const b1 = pillBtn('Explorează muzica', 'Explorează muzica', ic.music, 'pink', 'paper'); grow(a, b1); b1.layoutSizingVertical = 'HUG';
  const b2 = pillBtn('Povești', 'Povești', ic.book, 'paper', 'ink'); grow(a, b2); b2.layoutSizingVertical = 'HUG';
  spacer(c); tab(s, 'Cont'); return s;
}
function buildAbout2(x, y) {
  const s = screen('Despre', x, y, false); const c = body(s, 20, false); c.paddingTop = 58;
  topBar(c, 'Despre');
  const hero = F('Hero', 'VERTICAL', { fill: 'paper', r: 28, px: 20, py: 24, gap: 14, align: 'CENTER' }); add(c, hero, true);
  hero.appendChild(logo(200));
  const tg = F('Tagline', 'HORIZONTAL', { fill: 'pink-soft', r: 14, px: 12, py: 6 }); tg.appendChild(T('Credință · Bucurie · Aventură', { st: 'ExtraBold', sz: 13, c: 'pink-text' })); hero.appendChild(tg);
  add(hero, T('Conținut creștin pentru copii și familie, într-o experiență digitală simplă și clară.', { f: 'Baloo 2', st: 'Bold', sz: 21, wrap: true, center: true, lh: 118 }), true);
  [['Credință pe înțelesul copiilor', 'Povești biblice, muzică și video prezentate într-un limbaj simplu, potrivit vârstei.', 'yellow', 'book'], ['Experiență pentru familie', 'Părintele înțelege rapid ce urmează să vadă sau să asculte copilul.', 'cyan', 'users'], ['Siguranță înainte de complexitate', 'Fără conturi publice, chat sau mecanici sociale pentru copii. Acțiunile importante rămân în zona adultului.', 'violet', 'shield']].forEach(([t, d, tone, k]) => {
    const card = F('Pillar', 'HORIZONTAL', { fill: TONE[tone][0], r: 22, px: 16, py: 16, gap: 14 }); add(c, card, true);
    const bx = box('i', 'paper', 44, 14); bx.appendChild(I(ic[k], TONE[tone][1], 22)); card.appendChild(bx);
    const tx = F('t', 'VERTICAL', { gap: 4 }); add(card, tx, true); add(tx, T(t, { f: 'Baloo 2', st: 'ExtraBold', sz: 18, wrap: true, lh: 115 }), true); add(tx, T(d, { st: 'SemiBold', sz: 13, wrap: true, lh: 145 }), true);
  });
  const dk = F('Parents Card', 'VERTICAL', { r: 26, px: 20, py: 22, gap: 8 }); add(c, dk, true); dk.fills = [P('ink')]; dk.clipsContent = true; deco(dk, 160, 230, -60, { type: 'SOLID', color: hx(HEX.pink), opacity: 0.25 });
  dk.appendChild(T('FAMILIA RĂMÂNE ÎN CENTRU', { st: 'ExtraBold', sz: 11, c: 'pink-soft' }));
  add(dk, T('Copilul explorează. Părintele păstrează controlul.', { f: 'Baloo 2', st: 'ExtraBold', sz: 24, c: 'paper', wrap: true, lh: 108 }), true);
  sec(c, 'Ce găsești în aplicație');
  const g = F('Worlds', 'HORIZONTAL', { gap: 10 }); g.layoutWrap = 'WRAP'; g.counterAxisSpacing = 10; add(c, g, true);
  [['Muzică', '11 cântece', 'cyan', 'music'], ['Povești', '6 povești', 'yellow', 'book'], ['Video', '4 videoclipuri', 'violet', 'play'], ['Comunitate', 'pentru părinți', 'pink', 'users']].forEach(([l, sub, tone, k]) => {
    const t = F('World', 'VERTICAL', { fill: TONE[tone][0], r: 20, px: 14, py: 14, gap: 6 }); t.counterAxisSizingMode = 'FIXED'; t.resize(170, 10); t.primaryAxisSizingMode = 'AUTO'; g.appendChild(t);
    const b = box('i', 'paper', 36, 12); b.appendChild(I(ic[k], TONE[tone][1], 18, k === 'play')); t.appendChild(b);
    t.appendChild(T(l, { f: 'Baloo 2', st: 'ExtraBold', sz: 18 })); t.appendChild(T(sub, { st: 'Bold', sz: 12, c: 'muted' }));
  });
  btnS(c, 'Scrie-ne'); add(c, T('Eldad Kids · versiunea 1.0', { st: 'SemiBold', sz: 12, c: 'muted', center: true }), true);
  return s;
}
function buildCommunity2(x, y) {
  const s = screen('Comunitate părinți', x, y, false); const c = body(s, 20, false); c.paddingTop = 58;
  topBar(c, 'Părinți');
  const hero = F('Hero', 'VERTICAL', { r: 30, px: 20, py: 24, gap: 12 }); add(c, hero, true); hero.fills = [gradPaint(HEX.violet, HEX.violetD)]; hero.clipsContent = true;
  deco(hero, 200, 210, -80, wPaint(0.12)); deco(hero, 120, -40, 160, wPaint(0.08));
  const ib = box('Icon', null, 60, 20); ib.fills = [wPaint(0.2)]; ib.appendChild(I(ic.users, 'paper', 30)); hero.appendChild(ib);
  add(hero, wText('Comunitatea părinților Eldad Kids', { f: 'Baloo 2', st: 'ExtraBold', sz: 28, wrap: true, lh: 105 }), true);
  add(hero, wText('Un grup WhatsApp doar pentru părinți: sfaturi, anunțuri despre evenimente și sprijin unul pentru altul.', { st: 'SemiBold', sz: 14, wrap: true, lh: 145 }, 0.92), true);
  sec(c, 'Ce primești');
  const ben = F('Benefits', 'VERTICAL', { fill: 'paper', r: 22, px: 6, py: 4 }); add(c, ben, true);
  [['heart', 'Sfaturi și resurse pentru acasă', 'Idei pentru a vorbi cu copilul despre credință'], ['cal', 'Afli primul de evenimente și tabere', 'Anunțuri și locuri disponibile'], ['users', 'Sprijin și rugăciune între părinți', 'Un loc cald, doar între părinți']].forEach(([k, t, d], i, a) => {
    const r = F('Benefit', 'HORIZONTAL', { px: 10, py: 12, gap: 12, align: 'CENTER' }); add(ben, r, true); if (i < a.length - 1) divider(r);
    const b = box('i', 'violet-soft', 40, 13); b.appendChild(I(ic[k], 'violetD', 20)); r.appendChild(b);
    const tx = F('t', 'VERTICAL', { gap: 2 }); add(r, tx, true); add(tx, T(t, { st: 'ExtraBold', sz: 15, wrap: true }), true); add(tx, T(d, { st: 'SemiBold', sz: 12, c: 'muted', wrap: true }), true);
  });
  const rules = F('Rules', 'HORIZONTAL', { fill: 'cyan-soft', r: 18, px: 14, py: 12, gap: 10 }); add(c, rules, true); rules.appendChild(I(ic.shield, 'cyanD', 20));
  add(rules, T('Grupul e doar pentru adulți. Copiii nu au acces la el din aplicație.', { st: 'SemiBold', sz: 13, wrap: true, lh: 140 }), true);
  const cta = F('CTA', 'HORIZONTAL', { fill: 'pink', r: 26, gap: 10, align: 'CENTER', justify: 'CENTER' }); add(c, cta, true); cta.counterAxisSizingMode = 'FIXED'; cta.resize(350, 56); cta.layoutSizingHorizontal = 'FILL';
  cta.appendChild(I(ic.users, 'paper', 20)); cta.appendChild(T('Intră în grupul WhatsApp', { st: 'ExtraBold', sz: 19, c: 'paper' }));
  add(c, T('Se deschide WhatsApp, în afara aplicației.', { st: 'SemiBold', sz: 12, c: 'muted', center: true }), true);
  return s;
}
function buildContact2(x, y) {
  const s = screen('Contact', x, y, false); const c = body(s, 18, false); c.paddingTop = 58;
  topBar(c, 'Contact');
  titleBlock(c, 'Suntem aici.', 'Scrie-ne despre conținut, evenimente, Shop Kids sau colaborări. Răspundem cât de repede putem.');
  const faq = F('FAQ Hint', 'HORIZONTAL', { fill: 'yellow-soft', r: 18, px: 14, py: 12, gap: 10, align: 'CENTER' }); add(c, faq, true);
  faq.appendChild(I(ic.star, 'yellowD', 18, true)); add(faq, T('Înainte să scrii: poate răspunsul e deja în pagina Despre.', { st: 'SemiBold', sz: 13, wrap: true, lh: 140 }), true); faq.appendChild(I(ic.chev, 'yellowD', 18));
  c.appendChild(T('Subiect', { st: 'Bold', sz: 13 }));
  chips(c, ['Conținut', 'Evenimente', 'Shop Kids', 'Colaborări']);
  const form = F('Form', 'VERTICAL', { gap: 14 }); add(c, form, true);
  input(form, 'Nume', 'Daniel Bran'); input(form, 'Email', 'daniel@exemplu.ro');
  const ml = F('Message', 'VERTICAL', { gap: 8 }); add(form, ml, true); ml.appendChild(T('Mesaj', { st: 'Bold', sz: 13 }));
  const ta = F('Field', 'VERTICAL', { fill: 'paper', r: 16, px: 16, py: 14, stroke: 'border', sw: 1.5 }); add(ml, ta, true); ta.primaryAxisSizingMode = 'FIXED'; ta.resize(350, 130); ta.layoutSizingHorizontal = 'FILL';
  add(ta, T('Scrie-ne pe scurt cu ce te putem ajuta…', { st: 'SemiBold', sz: 15, c: 'muted', wrap: true }), true);
  ml.appendChild(T('Mesajul e pentru adulți. Nu cere date despre copil.', { st: 'SemiBold', sz: 12, c: 'muted' }));
  btnP(c, 'Trimite mesajul');
  return s;
}
async function replaceSmall1() {
  const out = [];
  for (const [name, build] of [['Căutare', buildSearch2], ['Favorite · gol', buildFavEmpty], ['Despre', buildAbout2], ['Comunitate părinți', buildCommunity2], ['Contact', buildContact2]]) {
    const old = frameByName(name); if (!old) { out.push('lipsește ' + name); continue; }
    const p = old.parent, i = p.children.indexOf(old), x = old.x, y = old.y;
    const n = build(x, y); p.insertChild(i, n); n.x = x; n.y = y; old.remove(); out.push(name);
  }
  if (!frameByName('Căutare · fără rezultate')) { const ref = frameByName('Căutare'); if (ref) { placeInSection(ref, buildSearchEmpty(0, 0), true); out.push('Căutare · fără rezultate (nou)'); } }
  report.push('   ' + out.join(', '));
}

// ---------- Ecrane mici, lotul 2: ecranele din Cont (polish prin rândurile comune) ----------
async function replaceAccountScreens() {
  const out = [];
  for (const [name, fn] of [[ACC.safety, buildSafety], [ACC.enroll, buildEnrollments], [ACC.notif, buildNotifications], [ACC.settings, buildSettings], [ACC.profile, buildProfile], [PL.downloads, buildDownloads]]) {
    const old = frameByName(name); if (!old) { out.push('lipsește ' + name); continue; }
    const p = old.parent, i = p.children.indexOf(old), x = old.x, y = old.y;
    const n = fn(); n.paddingTop = 0; const cc = n.children.find(k => k.name === 'Content'); if (cc) { cc.paddingTop = 58; cc.itemSpacing = 20; }
    p.insertChild(i, n); n.x = x; n.y = y; old.remove(); out.push(name);
  }
  report.push('   ' + out.join(', '));
}

// ---------- Ecrane mici, lotul 3 (polish) ----------
function confetti(s) {
  [[16, 96, 'pink', 10], [360, 120, 'cyan', 12], [8, 470, 'yellow', 8], [372, 500, 'violet', 10], [200, 60, 'yellow', 7], [368, 300, 'pink', 6]].forEach(([x, y, col, d]) => {
    const e = figma.createEllipse(); e.name = 'Confetti'; e.resize(d, d); e.fills = [{ type: 'SOLID', color: hx(HEX[col]) }]; s.insertChild(0, e); e.layoutPositioning = 'ABSOLUTE'; e.x = x; e.y = y;
  });
}
function evMini(c, child) {
  const r = F('Event Summary', 'HORIZONTAL', { fill: 'paper', r: 20, px: 10, py: 10, gap: 12, align: 'CENTER' }); add(c, r, true);
  const a = box('Event Art', 'yellow-soft', 64, 14); a.appendChild(I(ic.star, 'yellowD', 24)); r.appendChild(a);
  const tx = F('Info', 'VERTICAL', { gap: 2 }); add(r, tx, true);
  tx.appendChild(T('24 OCT · EVENIMENT COPII', { st: 'ExtraBold', sz: 11, c: 'yellowD' }));
  add(tx, T('Zi de bucurie Eldad Kids', { st: 'ExtraBold', sz: 16, wrap: true }), true);
  tx.appendChild(T(child || 'Sâm. 11:00 · Câmpulung Moldovenesc', { st: 'SemiBold', sz: 12, c: 'muted' }));
  return r;
}
function buildEnroll2(x, y) {
  const s = screen('Eveniment · Înscriere', x, y, false); const c = body(s, 18, false); c.paddingTop = 58;
  topBar(c, 'Înscriere');
  evMini(c);
  c.appendChild(T('DESPRE COPIL', { st: 'ExtraBold', sz: 12, c: 'muted' }));
  const f1 = F('Form', 'VERTICAL', { gap: 14 }); add(c, f1, true);
  input(f1, 'Numele copilului', 'Andrei Bran');
  const ag = F('Age', 'VERTICAL', { gap: 8 }); add(f1, ag, true); ag.appendChild(T('Vârsta', { st: 'Bold', sz: 13 }));
  const ar = F('Ages', 'HORIZONTAL', { gap: 6 }); ar.layoutWrap = 'WRAP'; ar.counterAxisSpacing = 6; add(ag, ar, true);
  for (let a = 4; a <= 12; a++) { const on = a === 7; const ch = box('Age ' + a, on ? 'pink' : 'paper', 34, 17); if (!on) { ch.strokes = [P('border')]; ch.strokeWeight = 1.5; ch.strokeAlign = 'INSIDE'; } ch.appendChild(T(String(a), { st: 'ExtraBold', sz: 14, c: on ? 'paper' : 'ink' })); ar.appendChild(ch); }
  ag.appendChild(T('Evenimentul e pentru 4–12 ani.', { st: 'SemiBold', sz: 12, c: 'muted' }));
  const ml = F('Notes', 'VERTICAL', { gap: 8 }); add(f1, ml, true); ml.appendChild(T('Alergii sau nevoi speciale (opțional)', { st: 'Bold', sz: 13 }));
  const ta = F('Field', 'VERTICAL', { fill: 'paper', r: 16, px: 16, py: 14, stroke: 'border', sw: 1.5 }); add(ml, ta, true); ta.primaryAxisSizingMode = 'FIXED'; ta.resize(350, 84); ta.layoutSizingHorizontal = 'FILL';
  add(ta, T('Ex.: alergie la arahide', { st: 'SemiBold', sz: 15, c: 'muted' }), true);
  c.appendChild(T('PĂRINTE SAU TUTORE', { st: 'ExtraBold', sz: 12, c: 'muted' }));
  const pr = F('Parent', 'HORIZONTAL', { fill: 'paper', r: 20, px: 12, py: 12, gap: 12, align: 'CENTER' }); add(c, pr, true);
  const av = box('Avatar', 'violet-soft', 44, 22); av.appendChild(T('DB', { st: 'ExtraBold', sz: 14, c: 'violetD' })); pr.appendChild(av);
  const pt = F('t', 'VERTICAL', { gap: 1 }); add(pr, pt, true); pt.appendChild(T('Daniel Bran', { st: 'ExtraBold', sz: 15 })); pt.appendChild(T('daniel@exemplu.ro · din contul tău', { st: 'SemiBold', sz: 12, c: 'muted' }));
  pr.appendChild(T('Schimbă', { st: 'ExtraBold', sz: 13, c: 'pink-text' }));
  const f2 = F('Form 2', 'VERTICAL', { gap: 14 }); add(c, f2, true); input(f2, 'Telefon pentru ziua evenimentului', '07xx xxx xxx');
  const cons = F('Consents', 'VERTICAL', { gap: 12, fill: 'paper', r: 18, px: 14, py: 14 }); add(c, cons, true);
  checkRow(cons, 'Sunt părintele sau tutorele copilului', true);
  checkRow(cons, 'Am citit regulile evenimentului', true);
  const bar = bottomBar(s); btnP(bar, 'Trimite înscrierea');
  bar.appendChild(T('Mai sunt 18 locuri · confirmarea vine pe email', { st: 'SemiBold', sz: 12, c: 'muted', center: true })); bar.counterAxisAlignItems = 'CENTER';
  return s;
}
function buildEnrollDone2(x, y) {
  const s = screen('Înscriere confirmată', x, y, true); s.paddingLeft = s.paddingRight = 20; s.paddingTop = 58; s.paddingBottom = 34; s.itemSpacing = 16; s.counterAxisAlignItems = 'CENTER'; s.clipsContent = true;
  confetti(s);
  spacer(s); s.appendChild(successCircle(84));
  titleBlock(s, 'Te așteptăm pe 24 octombrie!', 'Am primit înscrierea lui Andrei. Îți trimitem detaliile finale pe email înainte de eveniment.', true);
  const tk = F('Ticket', 'VERTICAL', { fill: 'paper', r: 24 }); add(s, tk, true); tk.clipsContent = true;
  const th = F('Head', 'HORIZONTAL', { fill: 'yellow-soft', px: 14, py: 12, gap: 12, align: 'CENTER' }); add(tk, th, true);
  const a = box('Event Art', 'paper', 52, 14); a.appendChild(I(ic.star, 'yellowD', 22)); th.appendChild(a);
  const ht = F('t', 'VERTICAL', { gap: 1 }); add(th, ht, true); ht.appendChild(T('Zi de bucurie Eldad Kids', { st: 'ExtraBold', sz: 16 })); ht.appendChild(T('Înscriere confirmată', { st: 'Bold', sz: 12, c: '#2f7a39' }));
  [['cal', 'Sâmbătă, 24 oct · 11:00'], ['pin', 'Centrul Eldad, Câmpulung Moldovenesc'], ['user', 'Andrei Bran · 7 ani']].forEach(([k, t], i, arr) => { const r = F('Fact', 'HORIZONTAL', { px: 14, py: 10, gap: 12, align: 'CENTER' }); add(tk, r, true); if (i < arr.length - 1) divider(r); const bx = box('i', 'soft', 30, 10); bx.appendChild(I(ic[k], 'ink', 15)); r.appendChild(bx); add(r, T(t, { st: 'Bold', sz: 14, wrap: true }), true); });
  const cm = F('Community Hint', 'HORIZONTAL', { fill: 'violet-soft', r: 18, px: 14, py: 12, gap: 10, align: 'CENTER' }); add(s, cm, true); cm.appendChild(I(ic.users, 'violetD', 20)); add(cm, T('Anunțurile despre eveniment apar și în grupul părinților.', { st: 'SemiBold', sz: 13, wrap: true, lh: 140 }), true); cm.appendChild(I(ic.chev, 'violetD', 18));
  spacer(s); const ac = F('Actions', 'VERTICAL', { gap: 12 }); add(s, ac, true); btnP(ac, 'Gata'); btnS(ac, 'Adaugă în calendar');
  return s;
}
function buildForgot2(x, y) {
  const s = screen('Resetare parolă', x, y, true); s.clipsContent = true; const c = body(s, 22); c.paddingTop = 58; c.paddingBottom = 34;
  authBlobs(s);
  const top = F('Top Bar', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(c, top, true); top.appendChild(roundBtn('Înapoi', ic.back, 'ink')); top.appendChild(logo(96)); top.appendChild(fixedSpace(44, 44));
  const ib = box('Icon', 'paper', 72, 24); ib.strokes = [P('border')]; ib.strokeWeight = 1; ib.appendChild(I(ic.lock, 'pink', 32)); c.appendChild(ib);
  titleBlock(c, 'Ai uitat parola?', 'Scrie emailul contului de părinte și îți trimitem un link ca să alegi o parolă nouă.');
  const f = F('Form', 'VERTICAL', { gap: 12 }); add(c, f, true); input(f, 'Email', 'nume@exemplu.ro');
  spacer(c); btnP(c, 'Trimite linkul');
  const r = F('Bottom', 'HORIZONTAL', { justify: 'CENTER' }); add(c, r, true); r.appendChild(T('Mi-am amintit · Înapoi la login', { st: 'ExtraBold', sz: 15, c: 'pink-text' }));
  return s;
}
function buildLinkSent2(x, y) {
  const s = screen('Link trimis', x, y, true); s.clipsContent = true; const c = body(s, 18); c.paddingTop = 58; c.paddingBottom = 34; c.counterAxisAlignItems = 'CENTER';
  authBlobs(s); confetti(s);
  spacer(c);
  const env = box('Icon', 'cyan-soft', 112, 56); env.strokes = [P('paper')]; env.strokeWeight = 6; env.strokeAlign = 'OUTSIDE'; env.appendChild(I(ic.mail, 'cyanD', 50)); c.appendChild(env);
  titleBlock(c, 'Verifică emailul', 'Ți-am trimis un link la daniel@exemplu.ro. Deschide-l de pe acest telefon ca să alegi o parolă nouă.', true);
  const tip = F('Tip', 'HORIZONTAL', { fill: 'paper', r: 16, px: 14, py: 12, gap: 10, align: 'CENTER' }); add(c, tip, true); tip.appendChild(I(ic.alert, 'muted', 18)); add(tip, T('Nu îl găsești? Verifică și folderul Spam.', { st: 'SemiBold', sz: 13, c: 'muted', wrap: true }), true);
  spacer(c);
  const ac = F('Actions', 'VERTICAL', { gap: 12 }); add(c, ac, true); btnP(ac, 'Deschide aplicația de email'); btnS(ac, 'Retrimite linkul (0:45)');
  const r = F('Bottom', 'HORIZONTAL', { justify: 'CENTER' }); add(c, r, true); r.appendChild(T('Ai greșit emailul? Schimbă-l', { st: 'ExtraBold', sz: 14, c: 'pink-text' }));
  return s;
}
function buildAccountCreated2(x, y) {
  const s = screen('04 Cont creat · CTA Comunitate', x, y, true); s.paddingLeft = s.paddingRight = 20; s.paddingTop = 58; s.paddingBottom = 34; s.itemSpacing = 16; s.counterAxisAlignItems = 'CENTER'; s.clipsContent = true;
  confetti(s);
  s.appendChild(logo(120)); spacer(s);
  s.appendChild(successCircle(84));
  titleBlock(s, 'Contul e gata, Daniel!', 'Mai e un pas care face diferența:', true);
  const card = F('Community Card', 'VERTICAL', { r: 28, px: 18, py: 18, gap: 12 }); add(s, card, true); card.fills = [gradPaint(HEX.violet, HEX.violetD)]; card.clipsContent = true; deco(card, 180, 220, -70, wPaint(0.12));
  const hd = F('Head', 'HORIZONTAL', { gap: 12, align: 'CENTER' }); add(card, hd, true);
  const ib = box('Icon', null, 48, 16); ib.fills = [wPaint(0.2)]; ib.appendChild(I(ic.users, 'paper', 24)); hd.appendChild(ib);
  add(hd, wText('Comunitatea părinților Eldad Kids', { f: 'Baloo 2', st: 'ExtraBold', sz: 19, wrap: true, lh: 110 }), true);
  [['heart', 'Sfaturi și resurse pentru acasă'], ['cal', 'Afli primul de evenimente și tabere'], ['users', 'Sprijin și rugăciune între părinți']].forEach(([k, t]) => { const r = F('Benefit', 'HORIZONTAL', { gap: 10, align: 'CENTER' }); add(card, r, true); const b = box('i', null, 28, 9); b.fills = [wPaint(0.18)]; b.appendChild(I(ic[k], 'paper', 15)); r.appendChild(b); add(r, wText(t, { st: 'Bold', sz: 14 }), true); });
  const cta = F('CTA', 'HORIZONTAL', { fill: 'paper', r: 24, gap: 8, align: 'CENTER', justify: 'CENTER' }); add(card, cta, true); cta.counterAxisSizingMode = 'FIXED'; cta.resize(300, 50); cta.layoutSizingHorizontal = 'FILL';
  cta.appendChild(T('Intră în grupul WhatsApp', { st: 'ExtraBold', sz: 17, c: 'violetD' }));
  spacer(s); btnS(s, 'Mai târziu · mergi la aplicație');
  add(s, T('Se deschide WhatsApp. Grupul e doar pentru părinți.', { st: 'SemiBold', sz: 12, c: 'muted', center: true }), true);
  return s;
}
function buildLogout2(x, y) {
  const src = frameByName('Cont'); if (!src) throw new Error('nu găsesc Cont');
  const s = src.clone(); s.name = 'Cont · Ieși din cont'; s.primaryAxisSizingMode = 'FIXED'; s.resize(390, VH); s.clipsContent = true; s.numberOfFixedChildren = 0;
  const scrim = figma.createRectangle(); scrim.name = 'Scrim'; s.appendChild(scrim); scrim.layoutPositioning = 'ABSOLUTE'; scrim.resize(390, VH); scrim.x = 0; scrim.y = 0; scrim.fills = [{ type: 'SOLID', color: hx(HEX.ink), opacity: 0.55 }];
  const d = F('Dialog', 'VERTICAL', { fill: 'paper', px: 22, gap: 14, align: 'CENTER' }); d.paddingTop = 12; d.paddingBottom = 34; d.topLeftRadius = d.topRightRadius = 32;
  s.appendChild(d); d.layoutPositioning = 'ABSOLUTE'; d.counterAxisSizingMode = 'FIXED'; d.resize(390, 100); d.primaryAxisSizingMode = 'AUTO';
  const hd = figma.createRectangle(); hd.name = 'Handle'; hd.resize(44, 5); hd.cornerRadius = 3; hd.fills = [P('border')]; d.appendChild(hd);
  const ib = box('Icon', 'pink-soft', 60, 30); ib.appendChild(I('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>', 'pink-text', 28)); d.appendChild(ib);
  add(d, T('Ieși din cont?', { f: 'Baloo 2', st: 'ExtraBold', sz: 26, center: true, wrap: true }), true);
  add(d, T('Favoritele, descărcările și înscrierile rămân salvate. Te poți întoarce oricând.', { st: 'SemiBold', sz: 14, c: 'muted', center: true, wrap: true, lh: 145 }), true);
  const a = F('Actions', 'VERTICAL', { gap: 10 }); add(d, a, true);
  const danger = F('Danger Button', 'HORIZONTAL', { fill: 'pink-text', r: 26, align: 'CENTER', justify: 'CENTER' }); add(a, danger, true); danger.counterAxisSizingMode = 'FIXED'; danger.resize(346, 52); danger.layoutSizingHorizontal = 'FILL'; danger.appendChild(T('Ieși din cont', { st: 'ExtraBold', sz: 17, c: 'paper' }));
  btnS(a, 'Anulează');
  d.x = 0; d.y = VH - d.height;
  return s;
}
async function replaceSmall3() {
  const out = [];
  for (const [name, build] of [['Eveniment · Înscriere', buildEnroll2], ['Înscriere confirmată', buildEnrollDone2], ['Resetare parolă', buildForgot2], ['Link trimis', buildLinkSent2], ['04 Cont creat · CTA Comunitate', buildAccountCreated2], ['Cont · Ieși din cont', buildLogout2]]) {
    const old = frameByName(name); if (!old) { out.push('lipsește ' + name); continue; }
    const p = old.parent, i = p.children.indexOf(old), x = old.x, y = old.y;
    const n = build(x, y); p.insertChild(i, n); n.x = x; n.y = y; old.remove(); out.push(name);
  }
  report.push('   ' + out.join(', '));
}

// ---------- Starea fără internet ----------
const icOff = { wifiOff: '<path d="M12 20h.01M8.5 16.4a5 5 0 0 1 7 0M5 12.9a10 10 0 0 1 4.2-2.6M19 12.9a10 10 0 0 0-2.3-1.6M2 8.8a15 15 0 0 1 4.2-2.7M22 8.8A15 15 0 0 0 10.7 5"/><path d="m2 2 20 20"/>' };
function offlineBanner() {
  const b = F('Offline Banner', 'HORIZONTAL', { fill: 'ink', r: 20, px: 14, py: 12, gap: 12, align: 'CENTER' });
  const ib = box('Icon', null, 40, 13); ib.fills = [wPaint(0.12)]; ib.appendChild(I(icOff.wifiOff, 'paper', 20)); b.appendChild(ib);
  const t = F('Text', 'VERTICAL', { gap: 2 }); b.appendChild(t); t.layoutGrow = 1;
  t.appendChild(T('Ești offline', { st: 'ExtraBold', sz: 15, c: 'paper' }));
  t.appendChild(T('Poți asculta ce ai descărcat', { st: 'SemiBold', sz: 12, c: 'border' }));
  const go = F('Go', 'HORIZONTAL', { fill: 'paper', r: 16, px: 12, py: 8 }); go.appendChild(T('Descărcări', { st: 'ExtraBold', sz: 13 })); b.appendChild(go);
  return b;
}
function buildHomeOffline() {
  const home = frameByName('Home'); if (!home) throw new Error('nu găsesc Home');
  const s = home.clone(); s.name = 'Home · offline';
  const c = s.children.find(k => k.name === 'Content'); if (!c) { s.remove(); throw new Error('Home nu are stratul Content'); }
  const g = c.children.find(k => k.name === 'Greeting'); const idx = g ? c.children.indexOf(g) + 1 : 1;
  const b = offlineBanner(); c.insertChild(idx, b); b.layoutSizingHorizontal = 'FILL';
  const srch = c.children.find(k => k.name === 'Search'); if (srch) srch.opacity = 0.45;
  for (const n of ['Videos Carousel', 'Products Carousel', 'Event Row', 'Story of the Day', 'Community Banner']) { const k = c.findOne(x => x.name === n); if (k) k.opacity = 0.4; }
  for (const t of c.findAll(x => x.type === 'TEXT' && x.characters === 'Pauză la 1:09')) { t.characters = 'Descărcat · merge offline'; }
  return s;
}
function buildNoInternet() {
  const s = screen('Fără internet', 0, 0, true); s.clipsContent = true; const c = body(s, 18); c.paddingTop = 58; c.counterAxisAlignItems = 'CENTER';
  const mk = (d, x, y, col) => { const e = figma.createEllipse(); e.name = 'Blob'; e.resize(d, d); e.fills = [{ type: 'SOLID', color: hx(HEX[col]) }]; s.insertChild(0, e); e.layoutPositioning = 'ABSOLUTE'; e.x = x; e.y = y; };
  mk(260, 220, -100, 'cyan-soft'); mk(160, -70, 380, 'yellow-soft');
  const hd = F('Header', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(c, hd, true);
  hd.appendChild(T('Video', { f: 'Baloo 2', st: 'ExtraBold', sz: 30 }));
  spacer(c);
  const ill = box('Illustration', 'paper', 120, 60); ill.strokes = [P('border')]; ill.strokeWeight = 1; ill.appendChild(I(icOff.wifiOff, 'cyanD', 54)); c.appendChild(ill);
  titleBlock(c, 'Nu ai conexiune la internet', 'Video-urile și magazinul au nevoie de internet. Între timp, poți asculta ce ai descărcat.', true);
  const dl = F('Offline Downloads', 'VERTICAL', { fill: 'paper', r: 22, px: 6, py: 4 }); add(c, dl, true);
  [['În mașină', '6 cântece · descărcat', 'cyan', icP.car], ['Lupta de la Gabaon', 'Povești biblice · 4:14', 'yellow', ic.music]].forEach(([t, m, tone, svg], i, a) => {
    const r = F('Offline Row', 'HORIZONTAL', { px: 10, py: 10, gap: 12, align: 'CENTER' }); add(dl, r, true); if (i < a.length - 1) divider(r);
    const cv = box(svg === icP.car ? 'Playlist Icon' : 'Cover', TONE[tone][0], 48, 14); cv.appendChild(I(svg, TONE[tone][1], 22)); r.appendChild(cv);
    const tx = F('Info', 'VERTICAL', { gap: 2 }); add(r, tx, true); tx.appendChild(T(t, { st: 'ExtraBold', sz: 15 })); tx.appendChild(T(m, { st: 'SemiBold', sz: 12, c: 'muted' }));
    const pb = box('Play', 'pink', 36, 18); pb.appendChild(I(ic.play, 'paper', 14, true)); r.appendChild(pb);
  });
  spacer(c);
  const ac = F('Actions', 'VERTICAL', { gap: 12 }); add(c, ac, true); btnP(ac, 'Reîncearcă'); btnS(ac, 'Mergi la Descărcări');
  tab(s, 'Video');
  return s;
}
async function buildOfflineScreens() {
  const home = frameByName('Home'); if (!home) throw new Error('nu găsesc Home');
  const out = [];
  for (const [name, build] of [['Home · offline', buildHomeOffline], ['Fără internet', buildNoInternet]]) {
    const old = frameByName(name); const n = build();
    if (old) { const p = old.parent, i = p.children.indexOf(old), x = old.x, y = old.y; p.insertChild(i, n); n.x = x; n.y = y; old.remove(); out.push(name + ' (refăcut)'); }
    else { placeInSection(home, n, true); out.push(name + ' (nou)'); }
  }
  report.push('   ' + out.join(', '));
}

// ---------- Eveniment plin + listă de așteptare ----------
function buildWaitlistDone() {
  const s = screen('Listă de așteptare', 0, 0, true); s.paddingLeft = s.paddingRight = 20; s.paddingTop = 58; s.paddingBottom = 34; s.itemSpacing = 16; s.counterAxisAlignItems = 'CENTER'; s.clipsContent = true;
  confetti(s);
  spacer(s);
  const ib = box('Icon', 'yellow-soft', 88, 44); ib.appendChild(I(ic.clock, 'yellowD', 42)); s.appendChild(ib);
  titleBlock(s, 'Ești pe lista de așteptare', 'Andrei e pe locul 4 pe listă pentru Zi de bucurie Eldad Kids. Te anunțăm imediat ce se eliberează un loc.', true);
  const pos = F('Position', 'HORIZONTAL', { fill: 'paper', r: 22, px: 16, py: 14, gap: 14, align: 'CENTER' }); add(s, pos, true);
  const nb = box('Nr', 'yellow', 56, 18); nb.appendChild(T('4', { f: 'Baloo 2', st: 'ExtraBold', sz: 28 })); pos.appendChild(nb);
  const pt = F('t', 'VERTICAL', { gap: 2 }); add(pos, pt, true); pt.appendChild(T('Locul tău pe listă', { st: 'ExtraBold', sz: 15 })); pt.appendChild(T('Sâm., 24 oct · 11:00 · Câmpulung Moldovenesc', { st: 'SemiBold', sz: 12, c: 'muted' }));
  const steps = F('Steps', 'VERTICAL', { fill: 'paper', r: 22, px: 6, py: 4 }); add(s, steps, true);
  [['alert', 'Primești o notificare și un email', 'Când se eliberează un loc pentru Andrei'], ['clock', 'Ai 24 de ore să confirmi', 'Altfel locul trece la următorul de pe listă'], ['x', 'Poți ieși oricând de pe listă', 'Din Cont → Înscrierile mele']].forEach(([k, t, d], i, a) => {
    const r = F('Step', 'HORIZONTAL', { px: 10, py: 11, gap: 12, align: 'CENTER' }); add(steps, r, true); if (i < a.length - 1) divider(r);
    const b = box('i', 'soft', 34, 11); b.appendChild(I(ic[k], 'ink', 17)); r.appendChild(b);
    const tx = F('t', 'VERTICAL', { gap: 1 }); add(r, tx, true); add(tx, T(t, { st: 'ExtraBold', sz: 14, wrap: true }), true); add(tx, T(d, { st: 'SemiBold', sz: 12, c: 'muted', wrap: true }), true);
  });
  spacer(s);
  const ac = F('Actions', 'VERTICAL', { gap: 12 }); add(s, ac, true); btnP(ac, 'Gata'); btnS(ac, 'Vezi alte evenimente');
  return s;
}
async function buildFullEventScreens() {
  const ref = frameByName('Eveniment · Detaliu'); if (!ref) throw new Error('nu găsesc Eveniment · Detaliu');
  const out = [];
  for (const [name, build] of [['Eveniment · Plin', () => buildEventDetail2(0, 0, true)], ['Listă de așteptare', buildWaitlistDone]]) {
    const old = frameByName(name); const n = build();
    if (old) { const p = old.parent, i = p.children.indexOf(old), x = old.x, y = old.y; p.insertChild(i, n); n.x = x; n.y = y; old.remove(); out.push(name + ' (refăcut)'); }
    else { placeInSection(ref, n, true); out.push(name + ' (nou)'); }
  }
  report.push('   ' + out.join(', '));
}

// ---------- Verificare finală: contrast, ținte de atingere, texte ----------
function auLum(c) { const f = v => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); }
function auRatio(a, b) { const x = auLum(a), y = auLum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
function auBlend(fg, op, bg) { return { r: fg.r * op + bg.r * (1 - op), g: fg.g * op + bg.g * (1 - op), b: fg.b * op + bg.b * (1 - op) }; }
function auBg(node) {
  // urcă prin părinți până la primul fundal opac; amestecă straturile semi-transparente peste el
  const layers = [];
  for (let n = node.parent; n && n.type !== 'PAGE' && n.type !== 'SECTION'; n = n.parent) {
    if (!('fills' in n) || !Array.isArray(n.fills)) continue;
    const vis = n.fills.filter(f => f.visible !== false);
    if (!vis.length) continue;
    const f = vis[vis.length - 1];
    if (f.type === 'IMAGE') return null;
    if (f.type === 'SOLID') { const op = f.opacity == null ? 1 : f.opacity; if (op >= 0.95) { let c = f.color; for (let i = layers.length - 1; i >= 0; i--) c = auBlend(layers[i].c, layers[i].op, c); return c; } layers.push({ c: f.color, op }); continue; }
    if (f.type.indexOf('GRADIENT') === 0) { const st = f.gradientStops; const c = { r: (st[0].color.r + st[st.length - 1].color.r) / 2, g: (st[0].color.g + st[st.length - 1].color.g) / 2, b: (st[0].color.b + st[st.length - 1].color.b) / 2 }; let cc = c; for (let i = layers.length - 1; i >= 0; i--) cc = auBlend(layers[i].c, layers[i].op, cc); return cc; }
  }
  return { r: 1, g: 1, b: 1 };
}
function auDimmed(node, root) { for (let n = node; n && n !== root.parent; n = n.parent) { if ('opacity' in n && n.opacity < 0.9) return true; if (n.visible === false) return true; } return false; }
async function runAudit() {
  const items = { contrast: [], touch: [], diac: [], words: [] };
  const screens = screensOnPage().filter(n => n.type === 'FRAME' && n.name !== 'Audit report' && n.name !== 'Plugin report');
  for (const s of screens) {
    for (const t of s.findAll(n => n.type === 'TEXT')) {
      if (auDimmed(t, s)) continue;
      const ch = t.characters || '';
      if (/[şţŞŢ]/.test(ch)) items.diac.push(s.name + ' › „' + ch.slice(0, 40) + '”');
      if (/\bdesen/i.test(ch)) items.words.push(s.name + ' › „' + ch.slice(0, 40) + '”');
      if (!Array.isArray(t.fills) || !t.fills.length || t.fills[0].type !== 'SOLID') continue;
      const bg = auBg(t); if (!bg) continue;
      const f = t.fills[0]; const fg = auBlend(f.color, f.opacity == null ? 1 : f.opacity, bg);
      const r = auRatio(fg, bg);
      const size = typeof t.fontSize === 'number' ? t.fontSize : 14; const style = t.fontName && t.fontName.style ? t.fontName.style : '';
      const large = size >= 24 || (size >= 18.5 && /Bold|Black/.test(style));
      const need = large ? 3 : 4.5;
      if (r < need - 0.05) items.contrast.push({ s: s.name, t: ch.slice(0, 32), r: r.toFixed(2), need });
    }
    for (const n of s.findAll(k => 'reactions' in k && k.reactions && k.reactions.length)) {
      if (n.width < 44 || n.height < 44) items.touch.push(s.name + ' › ' + n.name + ' (' + Math.round(n.width) + '×' + Math.round(n.height) + ')');
    }
  }
  // raport separat pe canvas
  const old = figma.currentPage.findOne(n => n.name === 'Audit report'); if (old) old.remove();
  const r = F('Audit report', 'VERTICAL', { fill: 'paper', r: 20, px: 24, py: 20, gap: 6, stroke: 'border' }); r.counterAxisSizingMode = 'FIXED'; r.resize(900, 10); r.primaryAxisSizingMode = 'AUTO';
  r.appendChild(T('Verificare finală · ' + screens.length + ' ecrane', { f: 'Baloo 2', st: 'ExtraBold', sz: 24 }));
  const sec2 = (title, list) => { r.appendChild(T(title + ' · ' + list.length, { st: 'ExtraBold', sz: 16, c: list.length ? 'pink-text' : '#2f7a39' })); list.slice(0, 40).forEach(l => add(r, T('• ' + l, { st: 'SemiBold', sz: 12, wrap: true }), true)); if (list.length > 40) r.appendChild(T('… încă ' + (list.length - 40), { st: 'Bold', sz: 12, c: 'muted' })); };
  // contrast: grupat pe text + raport (aceleași elemente apar pe mai multe ecrane)
  const grp = {}; items.contrast.forEach(c => { const k = c.t + ' · ' + c.r + ':1 (min ' + c.need + ')'; (grp[k] = grp[k] || []).push(c.s); });
  sec2('Contrast sub WCAG AA', Object.keys(grp).map(k => k + ' — ' + grp[k].length + ' ecr. (' + grp[k].slice(0, 2).join(', ') + ')'));
  sec2('Ținte de atingere sub 44 px', items.touch);
  sec2('Diacritice cu sedilă (ş/ţ în loc de ș/ț)', items.diac);
  sec2('Texte cu „desen”', items.words);
  figma.currentPage.appendChild(r); r.x = -1700; r.y = -1100;
  report.push('   contrast: ' + Object.keys(grp).length + ' tipuri (' + items.contrast.length + ' texte) · ținte mici: ' + items.touch.length + ' · ş/ţ: ' + items.diac.length + ' · „desen”: ' + items.words.length);
  report.push('   detaliile sunt în cardul „Audit report”, în stânga raportului');
}

// ---------- Nume și cântecul care se redă, schimbate în tot fișierul ----------
const NOW = 'Ce minunat e Dumnezeu';
const NAME_SWAP = [['Maria Popescu', 'Daniel Bran'], ['Contul e gata, Maria!', 'Contul e gata, Daniel!'], ['Maria 👋', 'Daniel 👋'], ['Bună dimineața, Maria', 'Bună dimineața, Daniel'], ['maria@exemplu', 'daniel@exemplu'], ['Andrei Popescu', 'Andrei Bran'], ['lui Andrei Popescu', 'lui Andrei Bran']];
const NOW_CTX = ['Continue Listening', 'Now Playing', 'Kid Now Playing', 'Kid Recent Song', 'Mini Player Dock', 'Mini Player'];
function inNowCtx(t) { for (let n = t.parent; n && n.type !== 'PAGE'; n = n.parent) { if (NOW_CTX.indexOf(n.name) >= 0) return true; if (n.type === 'COMPONENT' && n.id === ID.mini) return true; } return false; }
async function setText(t, v) { if (t.characters === v) return false; await loadFontsOf(t); t.characters = v; return true; }
async function renameEverywhere() {
  let names = 0, songs = 0, rows = 0;
  const pages = figma.root.children.filter(p => p.name === PAGE_NAME || p.name === DS_PAGE || p.name === ST_PAGE);
  for (const pg of pages) {
    await pg.loadAsync();
    for (const t of pg.findAll(n => n.type === 'TEXT')) {
      let v = t.characters, orig = v;
      for (const [a, b] of NAME_SWAP) if (v.indexOf(a) >= 0) v = v.split(a).join(b);
      if (v === 'MP') v = 'DB';
      if (v === 'Siguranța copilului, în mâna ta') v = 'Tu decizi ce vede copilul';
      if (v === '-1:43') { let top = t; while (top.parent && top.parent.type !== 'SECTION' && top.parent.type !== 'PAGE') top = top.parent; if (top.name === 'Player' || top.name.indexOf('App Store') === 0 || top.name.indexOf('Google Play') === 0) v = '-3:21'; }
      if (inNowCtx(t)) {
        if (v === 'Alo, Alo') v = NOW;
        v = v.replace('1:09 / 2:52', '1:09 / 4:30').replace('1:09 din 2:52', '1:09 din 4:30');
        if (v === '2:52') v = '4:30'; if (v === '-1:43') v = '-3:21';
        if (v === 'Eldad Kids · Cântec' || (v === 'Eldad Kids' && t.parent && t.parent.name === 'Titles')) v = 'Eldad Kids · Live';
      }
      if (v !== orig) { try { if (await setText(t, v)) { if (v.indexOf(NOW) >= 0 || /4:30|3:21|Live/.test(v)) songs++; else names++; } } catch (e) { } }
    }
  }
  // titlul lung pe cardul roz de pe Acasă: se poate rupe pe două rânduri
  for (const pg of pages) for (const t of pg.findAll(n => n.type === 'TEXT' && n.characters === NOW && typeof n.fontSize === 'number' && n.fontSize >= 26)) { await loadFontsOf(t); t.fontSize = 24; try { t.layoutSizingHorizontal = 'FILL'; t.textAutoResize = 'HEIGHT'; if (t.parent.name === 'Kid Now Playing') t.textAlignHorizontal = 'CENTER'; } catch (e) { } }
  // rândul marcat „se redă” din Muzică trece pe Ce minunat e Dumnezeu
  const mus = frameByName('Muzică');
  if (mus) {
    const list = mus.findOne(n => n.name === 'Songs');
    if (list) for (const r of list.children) {
      const title = (r.findOne(n => n.type === 'TEXT') || {}).characters;
      if (title === NOW) { r.fills = [P('pink-soft')]; r.name = 'Song Row · se redă'; rows++; }
      else if (r.name === 'Song Row · se redă') { r.fills = [P('paper')]; r.name = 'Song Row'; }
    }
  }
  report.push('   ' + names + ' texte cu numele schimbate · ' + songs + ' texte cu cântecul care se redă · ' + rows + ' rând marcat în Muzică');
}

// ---------- Ținte de atingere de minim 44 px (fără să schimbe aspectul) ----------
async function enlargeTargets() {
  let n = 0;
  const screens = screensOnPage().filter(k => k.type === 'FRAME' && k.name !== 'Audit report' && k.name !== 'Plugin report');
  for (const s of screens) {
    for (const node of s.findAll(k => 'reactions' in k && k.reactions && k.reactions.length)) {
      if (node.width >= 44 && node.height >= 44) continue;
      try {
        if (node.type === 'TEXT') {
          const par = node.parent; if (!par || !('layoutMode' in par) || par.layoutMode === 'NONE') continue;
          const idx = par.children.indexOf(node); const fill = node.layoutSizingHorizontal === 'FILL';
          const w = F('Link · ' + node.characters.slice(0, 30), 'HORIZONTAL', { align: 'CENTER', justify: 'CENTER' });
          par.insertChild(idx, w); w.appendChild(node); if (fill) { w.layoutSizingHorizontal = 'FILL'; node.layoutSizingHorizontal = 'FILL'; }
          const padV = Math.max(0, Math.ceil((44 - node.height) / 2)); const padH = Math.max(0, Math.ceil((44 - node.width) / 2));
          w.paddingTop = w.paddingBottom = padV; w.paddingLeft = w.paddingRight = padH;
          await w.setReactionsAsync(node.reactions); await node.setReactionsAsync([]); n++;
        } else if (node.type === 'FRAME' && node.layoutMode !== 'NONE') {
          const hasFill = Array.isArray(node.fills) && node.fills.some(f => f.visible !== false);
          if (hasFill && node.name === 'Add') { node.resize(Math.max(44, node.width), Math.max(44, node.height)); node.cornerRadius = node.height / 2; n++; continue; }
          const dv = Math.max(0, Math.ceil((44 - node.height) / 2)), dh = Math.max(0, Math.ceil((44 - node.width) / 2));
          if (hasFill) { // butoane cu fundal: crește înălțimea, păstrează forma
            if (node.primaryAxisSizingMode === 'FIXED' || node.counterAxisSizingMode === 'FIXED') node.resize(Math.max(44, node.width), Math.max(44, node.height));
            else { node.paddingTop += dv; node.paddingBottom += dv; node.paddingLeft += dh; node.paddingRight += dh; }
          } else { node.paddingTop += dv; node.paddingBottom += dv; node.paddingLeft += dh; node.paddingRight += dh; }
          n++;
        }
      } catch (e) { }
    }
  }
  report.push('   ' + n + ' ținte de atingere mărite la 44 px');
}

// ---------- Mod carte: povestea pagină cu pagină (swipe ca într-o carte) ----------
const BOOK_SEC = '5 · POVESTE · DETALIU (MOD CARTE)';
const BOOK_SEC_OLD = '5 · MOD CARTE';
const LISTEN = 'Poveste · Ascultă';
const BOOK_PAGES = STORY_PARAS.length; // 7 pagini de text
function bookName(i) { return i === 0 ? 'Poveste · Detaliu' : i > BOOK_PAGES ? 'Carte · Final' : 'Carte · Pagina ' + i; }
function exitBook() {
  // ieșire explicită (nu „Înapoi”: istoricul conține cadrele animației, care avansează singure)
  const dest = frameByName('Povești') || frameByName('Home');
  return { type: 'NODE', destinationId: dest.id, navigation: 'NAVIGATE', transition: { type: 'MOVE_OUT', direction: 'BOTTOM', matchLayers: false, easing: { type: 'EASE_IN' }, duration: 0.3 }, preserveScrollPosition: false };
}
function modeSwitch(active) {
  const sw = F('Mode Switch', 'HORIZONTAL', { fill: '#e2d9c6', r: 22, px: 4, py: 4, gap: 2, align: 'CENTER' });
  [['read', 'Citește', ic.book], ['listen', 'Ascultă', ic.headph]].forEach(([k, l, svg]) => {
    const on = k === active; const it = F('Mode ' + l, 'HORIZONTAL', { fill: on ? 'paper' : null, r: 18, px: 14, py: 9, gap: 6, align: 'CENTER' });
    it.appendChild(I(svg, on ? (k === 'listen' ? 'pink' : 'violetD') : 'muted', 16)); it.appendChild(T(l, { st: on ? 'ExtraBold' : 'Bold', sz: 14, c: on ? 'ink' : 'muted' })); sw.appendChild(it);
  });
  return sw;
}
function buildStoryListen() {
  const st = STORIES[0];
  const s = screen(LISTEN, 0, 0, true); s.fills = [P('#efe7d6')]; s.paddingTop = 54; s.paddingBottom = 30; s.paddingLeft = s.paddingRight = 20; s.itemSpacing = 18; s.clipsContent = true; s.counterAxisAlignItems = 'CENTER';
  const tb = F('Top Bar', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(s, tb, true);
  tb.appendChild(roundBtn('Înapoi', ic.x, 'ink')); tb.appendChild(modeSwitch('listen')); tb.appendChild(roundBtn('Viteză', ic.clock, 'ink'));
  const art = box('Story Art', 'violet-soft', 300, 30, 280); art.appendChild(I(ic.book, 'violetD', 80)); s.appendChild(art);
  const tt = F('Titles', 'VERTICAL', { gap: 4, align: 'CENTER' }); add(s, tt, true);
  add(tt, T(st[0], { f: 'Baloo 2', st: 'ExtraBold', sz: 28, wrap: true, center: true, lh: 105 }), true);
  tt.appendChild(T('Citită cu voce · ' + st[2] + ' · ' + st[5], { st: 'Bold', sz: 13, c: 'muted' }));
  // textul care se citește acum, cu propoziția evidențiată
  const now = F('Now Reading', 'VERTICAL', { fill: 'paper', r: 22, px: 16, py: 14, gap: 6 }); add(s, now, true);
  now.appendChild(T('PAGINA 2 DIN 7 · URMĂREȘTE TEXTUL', { st: 'ExtraBold', sz: 10, c: 'muted' }));
  const line = F('Line', 'VERTICAL', { gap: 2 }); add(now, line, true);
  const hi = F('Highlight', 'HORIZONTAL', { fill: 'pink-soft', r: 8, px: 6, py: 2 }); add(line, hi, true); add(hi, T('Goliat era foarte înalt, purta o armură grea', { st: 'ExtraBold', sz: 16, wrap: true, lh: 140 }), true);
  add(line, T('și îi provoca pe israeliți să trimită un singur om care să lupte cu el.', { st: 'Regular', sz: 16, c: 'muted', wrap: true, lh: 140 }), true);
  const pr = F('Progress', 'VERTICAL', { gap: 6 }); add(s, pr, true);
  const bar = figma.createFrame(); bar.name = 'Bar'; bar.resize(350, 14); bar.fills = []; pr.appendChild(bar); bar.layoutSizingHorizontal = 'FILL';
  const t1 = figma.createRectangle(); t1.resize(350, 6); t1.y = 4; t1.cornerRadius = 3; t1.fills = [P('#d9cfbb')]; bar.appendChild(t1);
  const t2 = figma.createRectangle(); t2.resize(112, 6); t2.y = 4; t2.cornerRadius = 3; t2.fills = [P('pink')]; bar.appendChild(t2);
  const kn = figma.createEllipse(); kn.resize(14, 14); kn.x = 105; kn.fills = [P('pink')]; kn.strokes = [P('paper')]; kn.strokeWeight = 3; bar.appendChild(kn);
  const tm = F('Times', 'HORIZONTAL', { justify: 'SPACE_BETWEEN' }); add(pr, tm, true); tm.appendChild(T('2:15', { st: 'Bold', sz: 12, c: 'muted' })); tm.appendChild(T('-4:45', { st: 'Bold', sz: 12, c: 'muted' }));
  const ct = F('Controls', 'HORIZONTAL', { gap: 28, align: 'CENTER', justify: 'CENTER' }); add(s, ct, true);
  const skip = (lbl, name) => { const b = box(name, 'paper', 52, 26); b.appendChild(T(lbl, { st: 'ExtraBold', sz: 13 })); return b; };
  ct.appendChild(skip('-10', 'Back 10')); const pp = box('Pause', 'pink', 80, 40); pp.appendChild(I(icM.pause, 'paper', 30, true)); ct.appendChild(pp); ct.appendChild(skip('+10', 'Forward 10'));
  spacer(s);
  const tip = F('Tip', 'HORIZONTAL', { fill: 'yellow-soft', r: 16, px: 14, py: 10, gap: 8, align: 'CENTER' }); add(s, tip, true);
  tip.appendChild(I(ic.book, 'yellowD', 16)); add(tip, T('Treci pe „Citește” ca să continui de la aceeași pagină.', { st: 'SemiBold', sz: 12, wrap: true }), true);
  return s;
}
function pageCurl(page, w, h) {
  // colțul paginii „ridicat”, jos în dreapta
  const sh = figma.createRectangle(); sh.name = 'Curl Shadow'; sh.resize(56, 56); sh.rotation = 45; sh.fills = [{ type: 'SOLID', color: hx(HEX.ink), opacity: 0.08 }]; page.appendChild(sh); sh.layoutPositioning = 'ABSOLUTE'; sh.x = w - 6; sh.y = h - 46;
  const c = figma.createRectangle(); c.name = 'Curl'; c.resize(48, 48); c.rotation = 45; c.fills = [{ type: 'GRADIENT_LINEAR', gradientTransform: [[1, 0, 0], [0, 1, 0]], gradientStops: [{ position: 0, color: Object.assign(hx('#ece5d6'), { a: 1 }) }, { position: 1, color: Object.assign(hx('#ffffff'), { a: 1 }) }] }];
  page.appendChild(c); c.layoutPositioning = 'ABSOLUTE'; c.x = w - 2; c.y = h - 36;
}
function bookShell(name, i) {
  const st = STORIES[0];
  const s = screen(name, 0, 0, true); s.fills = [P('#efe7d6')]; s.paddingTop = 54; s.paddingBottom = 30; s.paddingLeft = s.paddingRight = 14; s.itemSpacing = 14; s.clipsContent = true;
  // bara de sus
  const tb = F('Top Bar', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER', px: 6 }); add(s, tb, true);
  tb.appendChild(roundBtn('Înapoi', ic.x, 'ink'));
  tb.appendChild(modeSwitch('read'));
  tb.appendChild(roundBtn('Mărime text', ic.text, 'ink'));
  // teancul de pagini + pagina
  const stack = F('Book', 'VERTICAL', {}); grow(s, stack); stack.layoutMode = 'NONE'; stack.clipsContent = false;
  const W = 362, H = 640 + (VH - 844);
  [[8, 8, '#e2d9c6'], [4, 4, '#ece5d6']].forEach(([dx, dy, col], k) => { const r = figma.createRectangle(); r.name = 'Page Edge ' + k; r.resize(W - 8, H - 4); r.cornerRadius = 22; r.fills = [P(col)]; stack.appendChild(r); r.x = dx + 4; r.y = dy; });
  const page = F('Page', 'VERTICAL', { fill: 'paper', r: 22, px: 24, gap: 18 }); page.paddingTop = 26; page.paddingBottom = 26; stack.appendChild(page); page.primaryAxisSizingMode = 'FIXED'; page.counterAxisSizingMode = 'FIXED'; page.resize(W - 8, H - 8); page.x = 0; page.y = 0; page.clipsContent = true;
  // cotorul cărții, în stânga
  const spine = figma.createRectangle(); spine.name = 'Spine'; spine.resize(18, H - 8); spine.fills = [{ type: 'GRADIENT_LINEAR', gradientTransform: [[1, 0, 0], [0, 1, 0]], gradientStops: [{ position: 0, color: { r: 0.09, g: 0.09, b: 0.11, a: 0.1 } }, { position: 1, color: { r: 0.09, g: 0.09, b: 0.11, a: 0 } }] }]; page.appendChild(spine); spine.layoutPositioning = 'ABSOLUTE'; spine.x = 0; spine.y = 0;
  pageCurl(page, W - 8, H - 8);
  // jos: navigare
  const nav = F('Page Nav', 'HORIZONTAL', { gap: 12, align: 'CENTER', px: 6 }); add(s, nav, true);
  const prev = roundBtn('Prev Page', ic.back, i === 0 ? 'border' : 'ink'); nav.appendChild(prev);
  const mid = F('Progress', 'VERTICAL', { gap: 6, align: 'CENTER' }); add(nav, mid, true);
  const total = BOOK_PAGES + 2;
  mid.appendChild(T(i === 0 ? 'Copertă' : i > BOOK_PAGES ? 'Sfârșit' : 'Pagina ' + i + ' din ' + BOOK_PAGES, { st: 'ExtraBold', sz: 13 }));
  const dots = F('Dots', 'HORIZONTAL', { gap: 5, align: 'CENTER' }); mid.appendChild(dots);
  for (let k = 0; k < total; k++) { const d = figma.createRectangle(); d.resize(k === i ? 18 : 6, 6); d.cornerRadius = 3; d.fills = [P(k === i ? 'pink' : k < i ? 'pink-soft' : '#d9cfbb')]; dots.appendChild(d); }
  const next = box('Next Page', i > BOOK_PAGES ? 'soft' : 'pink', 44, 22); next.appendChild(I(ic.chev, i > BOOK_PAGES ? 'muted' : 'paper', 22)); nav.appendChild(next);
  return { s, page };
}
function buildBookPage(i) {
  const st = STORIES[0];
  const { s, page } = bookShell(bookName(i), i);
  if (i === 0) {
    page.counterAxisAlignItems = 'CENTER'; page.paddingTop = 34;
    const art = box('Story Art', 'violet-soft', 290, 22, 300); art.appendChild(I(ic.book, 'violetD', 80)); page.appendChild(art);
    const tg = F('Tags', 'HORIZONTAL', { gap: 6, justify: 'CENTER' }); page.appendChild(tg); [st[1], st[2], st[3]].forEach(t => tg.appendChild(dTag(t, 'soft', 'ink')));
    add(page, T(st[0], { f: 'Baloo 2', st: 'ExtraBold', sz: 34, wrap: true, center: true, lh: 100 }), true);
    page.appendChild(T(st[5], { st: 'ExtraBold', sz: 14, c: 'pink-text' }));
    spacer(page);
    const hint = F('Swipe Hint', 'HORIZONTAL', { fill: 'yellow-soft', r: 18, px: 14, py: 10, gap: 8, align: 'CENTER' }); page.appendChild(hint);
    hint.appendChild(I('<path d="M9 11V5a2 2 0 0 1 4 0v6"/><path d="M13 9a2 2 0 0 1 4 0v2"/><path d="M17 10a2 2 0 0 1 4 0v4a8 8 0 0 1-8 8h-1a8 8 0 0 1-6.5-3.3L3 15.5a2 2 0 0 1 3-2.6L9 15"/>', 'yellowD', 18));
    hint.appendChild(T('Glisează spre stânga ca să dai pagina', { st: 'Bold', sz: 13 }));
  } else if (i > BOOK_PAGES) {
    page.counterAxisAlignItems = 'CENTER';
    const end = F('The End', 'HORIZONTAL', { gap: 10, align: 'CENTER' }); page.appendChild(end); end.appendChild(I(ic.star, 'yellow', 22, true)); end.appendChild(T('Sfârșit', { f: 'Baloo 2', st: 'ExtraBold', sz: 36 })); end.appendChild(I(ic.star, 'yellow', 22, true));
    const mor = F('Moral', 'VERTICAL', { fill: 'yellow-soft', r: 22, px: 16, py: 16, gap: 6 }); add(page, mor, true);
    mor.appendChild(T('Ce învățăm', { st: 'ExtraBold', sz: 16 }));
    add(mor, T('Curajul adevărat nu vine din cât de puternici suntem noi, ci din încrederea că Dumnezeu este mai mare decât lucrurile care ne sperie.', { st: 'SemiBold', sz: 16, wrap: true, lh: 150 }), true);
    const q = F('Discussion', 'VERTICAL', { gap: 8 }); add(page, q, true); q.appendChild(T('Hai să vorbim', { st: 'ExtraBold', sz: 16 }));
    ['De ce se temeau soldații de Goliat?', 'În ce și-a pus David încrederea?'].forEach((t, k) => { const r = F('Question', 'HORIZONTAL', { gap: 10, align: 'CENTER' }); add(q, r, true); const n = box('Nr', 'violetD', 26, 13); n.appendChild(T(String(k + 1), { st: 'ExtraBold', sz: 12, c: 'paper' })); r.appendChild(n); add(r, T(t, { st: 'Bold', sz: 15, wrap: true }), true); });
    spacer(page);
    const a = F('Actions', 'VERTICAL', { gap: 10 }); add(page, a, true);
    add(a, pillBtn('Story Quiz', 'Joacă jocul poveștii', icE.puzzle, 'pink-soft', 'pink-text'), true);
    const b1 = pillBtn('Read Again', 'Citește din nou', ic.book, 'paper', 'ink'); add(a, b1, true);
    const b2 = pillBtn('Mark Read', 'Am citit povestea', ic.check, 'pink', 'paper'); add(a, b2, true);
  } else {
    const p = STORY_PARAS[i - 1];
    const mkArt = () => { const art = box('Story Art', 'violet-soft', 306, 18, 170); art.appendChild(I(ic.book, 'violetD', 44)); return art; };
    if (i % 2 === 1) add(page, mkArt(), true);
    if (i === 1) {
      const row = F('Drop Cap', 'HORIZONTAL', { gap: 8 }); add(page, row, true);
      const cap = box('Cap', 'pink-soft', 60, 14, 64); cap.appendChild(T(p[0], { f: 'Baloo 2', st: 'ExtraBold', sz: 44, c: 'pink-text' })); row.appendChild(cap);
      add(row, T(p.slice(1).split(' ').slice(0, 7).join(' '), { st: 'SemiBold', sz: 21, wrap: true, lh: 150 }), true);
      add(page, T(p.slice(1).split(' ').slice(7).join(' '), { st: 'Regular', sz: 21, wrap: true, lh: 160 }), true);
    } else add(page, T(p, { st: 'Regular', sz: 21, wrap: true, lh: 160 }), true);
    spacer(page);
    if (i % 2 === 0) add(page, mkArt(), true);
    const pn = F('Page Number', 'HORIZONTAL', { justify: 'CENTER' }); add(page, pn, true); pn.appendChild(T('— ' + i + ' —', { f: 'Baloo 2', st: 'Bold', sz: 15, c: 'muted' }));
  }
  return s;
}
async function buildBookMode() {
  const out = [];
  // secțiunea nouă, sub celelalte (sau cea existentă)
  // vechea pagină „Poveste · Detaliu” (text derulat) e înlocuită de carte
  let removedOld = false;
  for (const f of screensOnPage().filter(k => k.type === 'FRAME' && k.name === 'Poveste · Detaliu' && !k.findOne(n => n.name === 'Book'))) { f.remove(); removedOld = true; }
  let sec = figma.currentPage.children.find(n => n.type === 'SECTION' && (n.name === BOOK_SEC || n.name === BOOK_SEC_OLD));
  if (sec) { sec.name = BOOK_SEC; for (const k of sec.children.slice()) k.remove(); }
  else { const secs = figma.currentPage.children.filter(n => n.type === 'SECTION'); const bottom = Math.max(...secs.map(n => n.y + n.height)); sec = figma.createSection(); sec.name = BOOK_SEC; sec.x = 360; sec.y = bottom + 320; sec.fills = [{ type: 'SOLID', color: hx('#f3f1ec') }]; }
  let x = 80, h = 0;
  for (let i = 0; i <= BOOK_PAGES + 1; i++) { const f = buildBookPage(i); sec.appendChild(f); f.x = x; f.y = 160; x += 470; h = Math.max(h, f.height); out.push(f.name); }
  sec.resizeWithoutConstraints(x, h + 240);
  // ecranul „Ascultă” al poveștii, lângă carte
  const ls = buildStoryListen(); sec.appendChild(ls); ls.x = x; ls.y = 160; x += 470; sec.resizeWithoutConstraints(x, h + 240);
  report.push('   ' + (BOOK_PAGES + 2) + ' pagini + ecranul Ascultă în „' + BOOK_SEC + '”' + (removedOld ? ' · pagina veche cu text derulat a fost scoasă' : ''));
}
async function safeReact(where, node, reactions) { try { await node.setReactionsAsync(reactions); } catch (e) { protoErrors.push(where + ' / ' + node.name + ': ' + String(e && e.message || e).slice(0, 70)); return false; } return true; }
async function bookArtSync() {
  const cv = frameByName(bookName(0)); const src = cv && cv.findOne(k => k.name === 'Story Art');
  if (src && Array.isArray(src.fills) && src.fills.some(f => f.type === 'IMAGE')) for (let i = 1; i <= BOOK_PAGES + 1; i++) { const pg = i > BOOK_PAGES ? frameByName(LISTEN) : frameByName(bookName(i)); const a = pg && pg.findOne(k => k.name === 'Story Art'); if (a) { a.fills = src.fills; a.children.filter(c => c.name === 'icon').forEach(c => { c.visible = false; }); } }
}
async function linkBookMode() {
  const turn = (dir) => ({ type: 'PUSH', direction: dir, matchLayers: false, easing: { type: 'EASE_IN_AND_OUT' }, duration: 0.45 });
  let n = 0;
  for (let i = 0; i <= BOOK_PAGES + 1; i++) {
    const s = frameByName(bookName(i)); if (!s) continue;
    const nx = frameByName(bookName(i + 1)), pv = frameByName(bookName(i - 1));
    const nb = s.findOne(k => k.name === 'Next Page'), pb = s.findOne(k => k.name === 'Prev Page'), page = s.findOne(k => k.name === 'Page');
      if (nx && nb) { await safeReact(s.name, nb, [{ trigger: { type: 'ON_CLICK' }, actions: [{ type: 'NODE', destinationId: nx.id, navigation: 'NAVIGATE', transition: turn('LEFT'), preserveScrollPosition: false }] }]); n++; }
      if (pv && pb) { await safeReact(s.name, pb, [{ trigger: { type: 'ON_CLICK' }, actions: [{ type: 'NODE', destinationId: pv.id, navigation: 'NAVIGATE', transition: turn('RIGHT'), preserveScrollPosition: false }] }]); n++; }
      if (nx && page) { await safeReact(s.name, page, [{ trigger: { type: 'ON_DRAG' }, actions: [{ type: 'NODE', destinationId: nx.id, navigation: 'NAVIGATE', transition: turn('LEFT'), preserveScrollPosition: false }] }]); n++; }
      const close = s.findOne(k => k.name === 'Înapoi');
      if (close && await safeReact(s.name, close, [{ trigger: { type: 'ON_CLICK' }, actions: [exitBook()] }])) n++;
      const toListen = s.findOne(k => k.name === 'Mode Ascultă'); const lsn = frameByName(LISTEN);
      if (toListen && lsn) { await safeReact(s.name, toListen, [{ trigger: { type: 'ON_CLICK' }, actions: [{ type: 'NODE', destinationId: lsn.id, navigation: 'NAVIGATE', transition: { type: 'DISSOLVE', easing: { type: 'EASE_OUT' }, duration: 0.25 }, preserveScrollPosition: false }] }]); n++; }
      const again = s.findOne(k => k.name === 'Read Again'); const cover = frameByName(bookName(0));
      if (again && cover) { await safeReact(s.name, again, [{ trigger: { type: 'ON_CLICK' }, actions: [{ type: 'NODE', destinationId: cover.id, navigation: 'NAVIGATE', transition: turn('RIGHT'), preserveScrollPosition: false }] }]); n++; }
      const done = s.findOne(k => k.name === 'Mark Read'); const pov = frameByName('Povești');
      if (done && pov) { await safeReact(s.name, done, [{ trigger: { type: 'ON_CLICK' }, actions: [navTo(pov)] }]); n++; }

  }
  // intrările: din detaliu și din Modul copil · Citește
  const cover = frameByName(bookName(0));
  if (cover) {
    const up = { type: 'NODE', destinationId: cover.id, navigation: 'NAVIGATE', transition: { type: 'MOVE_IN', direction: 'TOP', matchLayers: false, easing: { type: 'EASE_OUT' }, duration: 0.35 }, preserveScrollPosition: false };
    const lsn = frameByName(LISTEN);
    if (lsn) {
      const toRead = lsn.findOne(k => k.name === 'Mode Citește'); if (toRead && await safeReact(lsn.name, toRead, [{ trigger: { type: 'ON_CLICK' }, actions: [{ type: 'NODE', destinationId: cover.id, navigation: 'NAVIGATE', transition: { type: 'DISSOLVE', easing: { type: 'EASE_OUT' }, duration: 0.25 }, preserveScrollPosition: false }] }])) n++;
      const cl = lsn.findOne(k => k.name === 'Înapoi'); if (cl && await safeReact(lsn.name, cl, [{ trigger: { type: 'ON_CLICK' }, actions: [exitBook()] }])) n++;
    }
    const kr = frameByName('Modul copil · Citește'); if (kr) for (const c of kr.findAll(k => k.name === 'Kid Story').slice(0, 1)) { try { await c.setReactionsAsync([]); } catch (e) { } }
  }
  report.push('   ' + n + ' legături în modul carte (swipe și săgeți)');
}

// ---------- Animația de dat pagina (ca la o carte reală) ----------
// Figma nu are „page curl”, așa că îl construim din cadre intermediare cu Smart Animate:
// pagina curentă devine o imagine care se îngustează spre cotor (perspectivă), se ridică puțin,
// se întunecă, iar dedesubt apare pagina următoare. Cadrele se leagă singure (After delay).
const TURN_SEC = '5b · MOD CARTE · ANIMAȚIE';
function turnName(i, k) { return 'Carte · întoarcere ' + i + '.' + k; }
async function buildPageTurns() {
  let sec = figma.currentPage.children.find(n => n.type === 'SECTION' && n.name === TURN_SEC);
  if (sec) for (const k of sec.children.slice()) k.remove();
  else { const b = figma.currentPage.children.find(n => n.type === 'SECTION' && n.name === BOOK_SEC); if (!b) throw new Error('rulează întâi modul carte'); sec = figma.createSection(); sec.name = TURN_SEC; sec.x = b.x; sec.y = b.y + b.height + 320; sec.fills = [{ type: 'SOLID', color: hx('#f3f1ec') }]; }
  let made = 0, x = 80, row = 0, h = 0;
  for (let i = 0; i <= BOOK_PAGES; i++) {
    const A = frameByName(bookName(i)), B = frameByName(bookName(i + 1)); if (!A || !B) continue;
    const pa = A.findOne(k => k.name === 'Page'), pb = B.findOne(k => k.name === 'Page'); if (!pa || !pb) continue;
    const bytes = await pa.exportAsync({ format: 'PNG', constraint: { type: 'SCALE', value: 2 } });
    const img = figma.createImage(bytes);
    const W = pa.width, H = pa.height, R = 22;
    // [lățime, ridicare, umbrire, umbra marginii]
    const states = [[W, 0, 0, 0], [W * 0.46, 10, 0.28, 0.35], [2, 0, 0.55, 0]];
    states.forEach(([w, lift, shade, edge], k) => {
      const T = A.clone(); T.name = turnName(i, k); T.setPluginData('turn', '1');
      const book = T.findOne(n => n.name === 'Book'); const old = book.findOne(n => n.name === 'Page');
      const under = pb.clone(); book.insertChild(book.children.indexOf(old), under); under.x = old.x; under.y = old.y; old.remove();
      under.findAll(n => 'reactions' in n).forEach(n => { try { n.reactions = []; } catch (e) { } });
      // umbra aruncată de pagina care se ridică, pe pagina de dedesubt
      const es = figma.createRectangle(); es.name = 'Turn Edge'; es.resize(28, H); book.appendChild(es); es.x = under.x + w; es.y = under.y; es.opacity = edge;
      es.fills = [{ type: 'GRADIENT_LINEAR', gradientTransform: [[1, 0, 0], [0, 1, 0]], gradientStops: [{ position: 0, color: { r: 0.09, g: 0.09, b: 0.11, a: 0.6 } }, { position: 1, color: { r: 0.09, g: 0.09, b: 0.11, a: 0 } }] }];
      // pagina care se întoarce: imaginea paginii, întinsă pe lățimea curentă (perspectivă)
      const tp = figma.createRectangle(); tp.name = 'Turning Page'; book.appendChild(tp); tp.resize(Math.max(1, w), H + lift * 2); tp.x = under.x; tp.y = under.y - lift; tp.cornerRadius = R;
      tp.fills = [{ type: 'IMAGE', imageHash: img.hash, scaleMode: 'CROP', imageTransform: [[1, 0, 0], [0, 1, 0]] }];
      // umbrirea pe fața paginii, mai închisă spre cotor
      const sh = figma.createRectangle(); sh.name = 'Turn Shade'; book.appendChild(sh); sh.resize(Math.max(1, w), H + lift * 2); sh.x = tp.x; sh.y = tp.y; sh.cornerRadius = R; sh.opacity = shade;
      sh.fills = [{ type: 'GRADIENT_LINEAR', gradientTransform: [[1, 0, 0], [0, 1, 0]], gradientStops: [{ position: 0, color: { r: 0.09, g: 0.09, b: 0.11, a: 0.7 } }, { position: 1, color: { r: 0.09, g: 0.09, b: 0.11, a: 0.1 } }] }];
      // reflexul de pe muchia care se îndoaie
      const gl = figma.createRectangle(); gl.name = 'Turn Gloss'; book.appendChild(gl); gl.resize(10, H + lift * 2); gl.x = tp.x + Math.max(1, w) - 10; gl.y = tp.y; gl.opacity = shade > 0 && w > 4 ? 0.8 : 0;
      gl.fills = [{ type: 'GRADIENT_LINEAR', gradientTransform: [[1, 0, 0], [0, 1, 0]], gradientStops: [{ position: 0, color: { r: 1, g: 1, b: 1, a: 0 } }, { position: 1, color: { r: 1, g: 1, b: 1, a: 0.9 } }] }];
      sec.appendChild(T); T.x = x + k * 440; T.y = 160 + row * 1000; h = Math.max(h, T.y + T.height); made++;
    });
    row++;
  }
  sec.resizeWithoutConstraints(x + 3 * 440 + 80, h + 160);
  report.push('   ' + made + ' cadre pentru animația paginii (' + (made / 3) + ' întoarceri)');
}
async function linkPageTurns() {
  let n = 0;
  const instant = (dest) => ({ type: 'NODE', destinationId: dest.id, navigation: 'NAVIGATE', transition: null, preserveScrollPosition: false });
  const smart = (dest, ease, d) => ({ type: 'NODE', destinationId: dest.id, navigation: 'NAVIGATE', transition: { type: 'SMART_ANIMATE', easing: { type: ease }, duration: d }, preserveScrollPosition: false });
  for (let i = 0; i <= BOOK_PAGES; i++) {
    const A = frameByName(bookName(i)), B = frameByName(bookName(i + 1));
    const t0 = frameByName(turnName(i, 0)), t1 = frameByName(turnName(i, 1)), t2 = frameByName(turnName(i, 2));
    if (!A || !B || !t0 || !t1 || !t2) continue;
    // swipe pe pagină sau săgeata → începe întoarcerea
    const nb = A.findOne(k => k.name === 'Next Page'), page = A.findOne(k => k.name === 'Page');
    if (nb && await safeReact(A.name, nb, [{ trigger: { type: 'ON_CLICK' }, actions: [smart(t0, 'EASE_OUT', 0.05)] }])) n++;
    if (page && await safeReact(A.name, page, [{ trigger: { type: 'ON_DRAG' }, actions: [smart(t0, 'EASE_OUT', 0.05)] }])) n++;
    for (const t of [t0, t1, t2]) { const x = t.findOne(k => k.name === 'Înapoi'); if (x && await safeReact(t.name, x, [{ trigger: { type: 'ON_CLICK' }, actions: [exitBook()] }])) n++; }
    // cadrele se succed singure: ridicare (ease-in), apoi pagina cade spre cotor (ease-out)
    if (await safeReact(t0.name, t0, [{ trigger: { type: 'AFTER_TIMEOUT', timeout: 0.01 }, actions: [smart(t1, 'EASE_IN', 0.28)] }])) n++;
    if (await safeReact(t1.name, t1, [{ trigger: { type: 'AFTER_TIMEOUT', timeout: 0.01 }, actions: [smart(t2, 'EASE_OUT', 0.24)] }])) n++;
    if (await safeReact(t2.name, t2, [{ trigger: { type: 'AFTER_TIMEOUT', timeout: 0.01 }, actions: [instant(B)] }])) n++;
  }
  report.push('   ' + n + ' legături pentru animația paginii');
}

// ---------- Ecranele la proporția telefonului (20:9) ----------
async function migrateViewport() {
  const d = VH - 844; let n = 0, bars = 0;
  if (!d) { report.push('   înălțimea e deja ' + VH); return; }
  for (const s of screensOnPage().filter(k => k.type === 'FRAME' && k.name !== 'Audit report' && k.name !== 'Plugin report')) {
    if (s.getPluginData('vh') === String(VH)) continue;
    const fixedScreen = s.primaryAxisSizingMode === 'FIXED' && Math.abs(s.height - 844) < 1;
    const kids = s.children;
    const nf = s.numberOfFixedChildren || 0;
    kids.forEach((k, i) => {
      const abs = ('layoutPositioning' in k && k.layoutPositioning === 'ABSOLUTE') || s.layoutMode === 'NONE';
      const isFixed = i >= kids.length - nf;
      if (!abs && !isFixed) return;
      if (Math.abs(k.height - 844) < 1 && Math.abs(k.y) < 1) { k.resize(k.width, VH); return; } // fundal întunecat pe tot ecranul
      if (Math.abs(k.y + k.height - 844) < 2) { k.y += d; bars++; } // bare și ferestre lipite de marginea de jos
    });
    if (fixedScreen) s.resize(s.width, VH);
    s.setPluginData('vh', String(VH)); n++;
  }
  report.push('   ' + n + ' ecrane trecute la ' + VH + ' px · ' + bars + ' bare/ferestre mutate jos');
}

// ---------- Emisiuni: pagina unui episod (lecție, „Știai că?”, atelier, joc) + trimiterea creației ----------
// Propunerea echipei Eldad: fiecare episod are 3 criterii (lecția biblică, cultură generală, craft)
// și un joc de recapitulare. Episodul de probă: „Noe și promisiunea curcubeului”.
const EP_SEC = '6 · EMISIUNI · EPISOD';
const EP = { page: 'Episod · Detaliu', hub: 'Atelier', craft: 'Atelier · Arca din cutie', step: 'Atelier · Pasul 2 din 5', done: 'Atelier · Gata!', send: 'Trimite creația', q: 'Joc · Întrebare', hint: 'Joc · Indiciu', end: 'Joc · Final', kid: 'Modul copil · Acasă · cu Atelier' };
const icE = {
  scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12"/>',
  bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6M10 22h4"/>',
  puzzle: '<path d="M19.4 14.3c.3.6.9 1 1.6 1A2 2 0 0 0 23 13a2 2 0 0 0-2-2c-.7 0-1.3.4-1.6 1H18V7h-5V5.6c.6-.3 1-.9 1-1.6a2 2 0 0 0-4 0c0 .7.4 1.3 1 1.6V7H6v5H4.6c-.3-.6-.9-1-1.6-1a2 2 0 0 0 0 4c.7 0 1.3-.4 1.6-1H6v5h12v-4.7z"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
  volume: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
  rainbow: '<path d="M22 17a10 10 0 0 0-20 0"/><path d="M6 17a6 6 0 0 1 12 0"/><path d="M10 17a2 2 0 0 1 4 0"/>',
  bird: '<path d="M16 7h.01"/><path d="M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.3-2.3L2 20"/><path d="m20 7 2 .5-2 .5"/><path d="M10 18v3M14 17.8V21"/>',
  ship: '<path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.4 19.6 21 13l-9-4-9 4 1.6 6.6"/><path d="M12 9V2M8 5h8"/>',
  fish: '<path d="M6.5 12c.9-4 4.4-6.5 8.5-6.5 3.5 0 6.4 2.6 7 6.5-.6 3.9-3.5 6.5-7 6.5-4.1 0-7.6-2.5-8.5-6.5Z"/><path d="M18 12v.5M6.5 12 2 7v10z"/>',
  lion: '<circle cx="12" cy="12" r="5"/><path d="M12 2v3M4.9 4.9l2.1 2.1M2 12h3M4.9 19.1 7 17M12 22v-3M19.1 19.1 17 17M22 12h-3M19.1 4.9 17 7"/>',
  crown: '<path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zM5 20h14"/>',
};
function epScreen(name, scroll) { const s = screen(name, 0, 0, !scroll); s.setPluginData('vh', String(VH)); return s; }
function epPart(c, n, title, sub, tone, icon) {
  const h = F('Part · ' + title, 'HORIZONTAL', { gap: 10, align: 'CENTER' }); add(c, h, true);
  const b = box('Nr', TONE[tone][0], 34, 12); b.appendChild(I(icon, TONE[tone][1], 18)); h.appendChild(b);
  const t = F('t', 'VERTICAL', { gap: 0 }); add(h, t, true); t.appendChild(T(n + ' · ' + title.toUpperCase(), { st: 'ExtraBold', sz: 11, c: tone === 'pink' ? 'pink-text' : TONE[tone][1] })); t.appendChild(T(sub, { f: 'Baloo 2', st: 'Bold', sz: 20 }));
}
function buildEpisodePage() {
  const s = epScreen(EP.page, true); const c = body(s, 20, false); c.paddingTop = 58;
  topBar(c, 'Episodul 3', [roundBtn('Favorit', ic.heart, 'pink')]);
  const v = videoThumb(350, 197, 22, 64); v.name = 'Episode Video'; add(c, v, true);
  const tg = F('Tags', 'HORIZONTAL', { gap: 6 }); add(c, tg, true); tg.appendChild(dTag('Clubul Curajului', 'violet-soft', 'violetD')); tg.appendChild(dTag('Episodul 3', 'soft', 'ink')); tg.appendChild(dTag('14 min', 'soft', 'ink'));
  add(c, T('Noe și promisiunea curcubeului', { f: 'Baloo 2', st: 'ExtraBold', sz: 28, wrap: true, lh: 105 }), true);
  add(c, T('Noe a ascultat de Dumnezeu chiar când alții râdeau de el. Aflăm cum a construit arca și ce înseamnă curcubeul.', { st: 'SemiBold', sz: 15, c: 'muted', wrap: true, lh: 150 }), true);
  // cele 4 părți ale episodului, ca un drum
  const road = F('Episode Parts', 'HORIZONTAL', { fill: 'paper', r: 22, px: 10, py: 12, justify: 'SPACE_BETWEEN' }); add(c, road, true);
  [['Lecția', ic.book, 'violet', true], ['Știai că?', icE.bulb, 'cyan', true], ['Atelier', icE.scissors, 'yellow', false], ['Joc', icE.puzzle, 'pink', false]].forEach(([l, svg, tone, done]) => {
    const it = F('Part ' + l, 'VERTICAL', { gap: 6, align: 'CENTER' }); road.appendChild(it);
    const b = box('i', done ? TONE[tone][0] : 'soft', 44, 22); b.appendChild(I(svg, done ? TONE[tone][1] : 'muted', 20)); it.appendChild(b);
    if (done) { const ok = box('Done', HEX.success, 16, 8); ok.appendChild(I(ic.check, 'paper', 10)); b.appendChild(ok); ok.layoutPositioning = 'ABSOLUTE'; ok.x = 30; ok.y = -2; }
    it.appendChild(T(l, { st: done ? 'ExtraBold' : 'Bold', sz: 12, c: done ? 'ink' : 'muted' }));
  });
  // 1 · Lecția
  epPart(c, 1, 'Lecția', 'Ce învățăm din Biblie', 'violet', ic.book);
  const ls = F('Lesson Card', 'VERTICAL', { r: 24, px: 18, py: 18, gap: 10 }); add(c, ls, true); ls.fills = [gradPaint(HEX.violet, HEX.violetD)]; ls.clipsContent = true; deco(ls, 160, 230, -60, wPaint(0.1));
  ls.appendChild(wText('IDEEA PRINCIPALĂ', { st: 'ExtraBold', sz: 11 }, 0.85));
  add(ls, wText('Dumnezeu Își ține mereu promisiunile.', { f: 'Baloo 2', st: 'ExtraBold', sz: 24, wrap: true, lh: 108 }), true);
  ls.appendChild(wText('Geneza 9:13', { st: 'Bold', sz: 13 }, 0.85));
  const q = F('Home Question', 'HORIZONTAL', { r: 16, px: 12, py: 10, gap: 8, align: 'CENTER' }); q.fills = [wPaint(0.16)]; add(ls, q, true); q.appendChild(I(ic.users, 'paper', 16)); add(q, wText('Pentru acasă: ce promisiune ai făcut tu azi și cum o ții?', { st: 'SemiBold', sz: 13, wrap: true, lh: 140 }), true);
  // 2 · Știai că?
  epPart(c, 2, 'Știai că?', 'Lucruri uimitoare despre lume', 'cyan', icE.bulb);
  const car = carousel(c, 'Facts');
  [['Curcubeul', 'Apare când lumina soarelui trece prin picăturile de ploaie și se desface în 7 culori.', 'cyan', icE.rainbow], ['Porumbelul', 'Porumbeii își găsesc drumul spre casă chiar și de la sute de kilometri.', 'yellow', icE.bird], ['Arca', 'Arca avea trei etaje și era mai lungă decât un teren de fotbal.', 'pink', icE.ship]].forEach(([t, d, tone, svg]) => {
    const f = F('Fact Card', 'VERTICAL', { fill: TONE[tone][0], r: 22, px: 14, py: 14, gap: 8 }); car.appendChild(f); f.counterAxisSizingMode = 'FIXED'; f.resize(220, 10); f.primaryAxisSizingMode = 'AUTO';
    const b = box('i', 'paper', 44, 14); b.appendChild(I(svg, TONE[tone][1], 22)); f.appendChild(b);
    f.appendChild(T(t, { f: 'Baloo 2', st: 'ExtraBold', sz: 19 })); add(f, T(d, { st: 'SemiBold', sz: 13, wrap: true, lh: 145 }), true);
  });
  // 3 · Atelier
  epPart(c, 3, 'Atelier', 'Lucrăm cu mâinile', 'yellow', icE.scissors);
  const cr = F('Craft Card', 'VERTICAL', { fill: 'paper', r: 24, px: 12, py: 12, gap: 10 }); add(c, cr, true);
  const art = box('Craft Art', 'yellow-soft', 326, 18, 150); add(cr, art, true); const ar = F('Icons', 'HORIZONTAL', { gap: 14, align: 'CENTER' }); art.appendChild(ar); [icE.ship, icE.scissors, icE.rainbow].forEach((svg, i) => ar.appendChild(I(svg, 'yellowD', i === 0 ? 56 : 34)));
  add(cr, T('Arca din cutie de carton', { f: 'Baloo 2', st: 'ExtraBold', sz: 21, wrap: true }), true);
  const mt = F('Meta', 'HORIZONTAL', { gap: 6 }); cr.appendChild(mt); mt.appendChild(dTag('30 min', 'soft', 'ink')); mt.appendChild(dTag('4–10 ani', 'soft', 'ink')); mt.appendChild(dTag('Ușor', 'yellow-soft', 'yellowD'));
  add(cr, pillBtn('Start Craft', 'Începe atelierul', icE.scissors, 'yellow', 'ink'), true);
  // 4 · Joc
  epPart(c, 4, 'Jocul episodului', 'Hai să recapitulăm', 'pink', icE.puzzle);
  const qz = F('Quiz Card', 'HORIZONTAL', { r: 24, px: 16, py: 16, gap: 14, align: 'CENTER' }); add(c, qz, true); qz.fills = [gradPaint(HEX.pink, HEX['pink-text'])]; qz.clipsContent = true; deco(qz, 140, 240, -50, wPaint(0.12));
  const qb = box('Icon', 'paper', 56, 18); qb.appendChild(I(icE.puzzle, 'pink', 28)); qz.appendChild(qb);
  const qt = F('t', 'VERTICAL', { gap: 4 }); add(qz, qt, true); qt.appendChild(wText('5 întrebări, cu voce', { f: 'Baloo 2', st: 'ExtraBold', sz: 19 }));
  const st = F('Stars', 'HORIZONTAL', { gap: 4 }); qt.appendChild(st); for (let k = 0; k < 5; k++) st.appendChild(I(ic.star, 'paper', 16, false));
  const go = F('Play Quiz', 'HORIZONTAL', { fill: 'paper', r: 18, px: 14, py: 9 }); go.appendChild(T('Joacă', { st: 'ExtraBold', sz: 14, c: 'pink-text' })); qz.appendChild(go);
  // Trimite creația (pentru părinți)
  const sb = F('Send Creation Banner', 'VERTICAL', { fill: 'violet-soft', r: 22, px: 16, py: 16, gap: 10 }); add(c, sb, true);
  const sh = F('Head', 'HORIZONTAL', { gap: 10, align: 'CENTER' }); add(sb, sh, true); const sbi = box('i', 'violetD', 40, 13); sbi.appendChild(I(icA.camera, 'paper', 20)); sh.appendChild(sbi);
  add(sh, T('Ai făcut arca? Trimite o poză!', { st: 'ExtraBold', sz: 16, wrap: true }), true);
  add(sb, T('Primele 10 creații trimise apar în episodul următor. Trimite părintele, din grupul WhatsApp al părinților.', { st: 'SemiBold', sz: 13, wrap: true, lh: 145 }), true);
  const sbt = F('Send Row', 'HORIZONTAL', { gap: 8, align: 'CENTER' }); sb.appendChild(sbt); sbt.appendChild(dTag('Pentru părinți', 'paper', 'violetD')); sbt.appendChild(T('Trimite creația →', { st: 'ExtraBold', sz: 14, c: 'violetD' }));
  return s;
}
function craftCard(parent, title, meta, tone, svg, ep) {
  const cd = F('Craft · ' + title, 'VERTICAL', { fill: 'paper', r: 22, px: 10, py: 10, gap: 6 }); parent.appendChild(cd); cd.counterAxisSizingMode = 'FIXED'; cd.resize(169, 10); cd.primaryAxisSizingMode = 'AUTO';
  const a = box('Art', TONE[tone][0], 149, 16, 110); a.appendChild(I(svg, TONE[tone][1], 40)); add(cd, a, true);
  if (ep) { const t = dTag(ep, 'paper', 'ink'); a.appendChild(t); t.layoutPositioning = 'ABSOLUTE'; t.x = 8; t.y = 8; }
  add(cd, T(title, { st: 'ExtraBold', sz: 15, lines: 2, lh: 125 }), true); cd.appendChild(T(meta, { st: 'Bold', sz: 12, c: 'muted' }));
}
function buildCraftHub() {
  const s = epScreen(EP.hub, true); const c = body(s, 20, false); c.paddingTop = 58;
  topBar(c, 'Atelier');
  const hb = F('Intro', 'HORIZONTAL', { r: 26, px: 18, py: 18, gap: 14, align: 'CENTER' }); add(c, hb, true); hb.fills = [gradPaint(HEX.yellow, '#f0a800')]; hb.clipsContent = true; deco(hb, 160, 230, -60, wPaint(0.2));
  const ht = F('Text', 'VERTICAL', { gap: 4 }); add(hb, ht, true); ht.appendChild(T('Creează ceva frumos', { f: 'Baloo 2', st: 'ExtraBold', sz: 24, lh: 105 })); add(ht, T('Lucruri manuale din episoade, pas cu pas, pentru copii și părinți.', { st: 'SemiBold', sz: 13, wrap: true, lh: 140 }), true);
  const ib = box('Icon', 'paper', 56, 18); ib.appendChild(I(icE.scissors, 'yellowD', 28)); hb.appendChild(ib);
  chips(c, ['Toate', 'Din episoade', 'Crăciun', 'Ușoare']);
  const h = sec(c, 'Lucrurile manuale'); h.appendChild(T('4', { st: 'ExtraBold', sz: 14, c: 'muted' }));
  const g = F('Grid', 'HORIZONTAL', { gap: 12 }); g.layoutWrap = 'WRAP'; g.counterAxisSpacing = 14; add(c, g, true);
  craftCard(g, 'Arca din cutie de carton', '30 min · 4–10 ani', 'yellow', icE.ship, 'Ep. 3');
  craftCard(g, 'Curcubeul promisiunii', '20 min · 3–8 ani', 'cyan', icE.rainbow, 'Ep. 3');
  craftCard(g, 'Coroana regelui David', '25 min · 4–10 ani', 'violet', icE.crown, 'Ep. 2');
  craftCard(g, 'Peștișorii din coș', '20 min · 3–8 ani', 'pink', icE.fish, 'Ep. 1');
  const h2 = sec(c, 'Creațiile voastre'); h2.appendChild(T('Episodul 3', { st: 'Bold', sz: 12, c: 'muted' }));
  add(c, T('Alese de echipă din pozele trimise de părinți. Ele apar și în episodul următor.', { st: 'SemiBold', sz: 13, c: 'muted', wrap: true, lh: 140 }), true);
  const gal = F('Gallery', 'HORIZONTAL', { gap: 10 }); gal.layoutWrap = 'WRAP'; gal.counterAxisSpacing = 10; add(c, gal, true);
  [['Ana, 6 ani', 'yellow'], ['David, 8 ani', 'cyan'], ['Maria, 5 ani', 'pink'], ['Luca, 7 ani', 'violet'], ['Sara, 9 ani', 'yellow'], ['Ioan, 4 ani', 'cyan']].forEach(([n, tone]) => {
    const t = F('Creation', 'VERTICAL', { gap: 4 }); gal.appendChild(t); t.counterAxisSizingMode = 'FIXED'; t.resize(110, 10); t.primaryAxisSizingMode = 'AUTO';
    const p = box('Photo', TONE[tone][0], 110, 16, 110); p.appendChild(I(icE.ship, TONE[tone][1], 34)); t.appendChild(p); t.appendChild(T(n, { st: 'Bold', sz: 12, c: 'muted' }));
  });
  return s;
}
function buildCraftDetail() {
  const s = epScreen(EP.craft, true); const c = body(s, 20, false); c.paddingTop = 58;
  topBar(c, 'Atelier', [roundBtn('Favorit', ic.heart, 'pink')]);
  const art = box('Craft Art', 'yellow-soft', 350, 24, 210); add(c, art, true); const ar = F('Icons', 'HORIZONTAL', { gap: 16, align: 'CENTER' }); art.appendChild(ar); [icE.ship, icE.bird, icE.rainbow].forEach((svg, i) => ar.appendChild(I(svg, 'yellowD', i === 0 ? 72 : 40)));
  const tg = F('Tags', 'HORIZONTAL', { gap: 6 }); add(c, tg, true); tg.appendChild(dTag('Din episodul 3', 'violet-soft', 'violetD')); tg.appendChild(dTag('30 min', 'soft', 'ink')); tg.appendChild(dTag('4–10 ani', 'soft', 'ink')); tg.appendChild(dTag('Ușor', 'yellow-soft', 'yellowD'));
  add(c, T('Arca din cutie de carton', { f: 'Baloo 2', st: 'ExtraBold', sz: 30, wrap: true, lh: 102 }), true);
  add(c, T('Construiește-ți propria arcă a lui Noe și umple-o cu animale, două câte două.', { st: 'SemiBold', sz: 15, c: 'muted', wrap: true, lh: 150 }), true);
  sec(c, 'Ai nevoie de');
  const mg = F('Materials', 'HORIZONTAL', { gap: 10 }); mg.layoutWrap = 'WRAP'; mg.counterAxisSpacing = 10; add(c, mg, true);
  [['O cutie de pantofi', icE.ship, 'yellow'], ['Carton colorat', icE.image, 'cyan'], ['Lipici', icE.bulb, 'pink'], ['Foarfecă (cu un adult)', icE.scissors, 'violet'], ['Creioane colorate', ic.star, 'yellow'], ['Animalele din fișa noastră', icE.bird, 'cyan']].forEach(([l, svg, tone]) => {
    const m = F('Material', 'HORIZONTAL', { fill: 'paper', r: 16, px: 10, py: 10, gap: 10, align: 'CENTER' }); mg.appendChild(m); m.resize(170, 54); m.primaryAxisSizingMode = 'FIXED'; m.counterAxisSizingMode = 'AUTO'; m.minHeight = 54;
    const b = box('i', TONE[tone][0], 34, 11); b.appendChild(I(svg, TONE[tone][1], 17)); m.appendChild(b); add(m, T(l, { st: 'Bold', sz: 13, wrap: true }), true);
  });
  const dl = F('Download Sheet', 'HORIZONTAL', { fill: 'cyan-soft', r: 16, px: 14, py: 12, gap: 10, align: 'CENTER' }); add(c, dl, true); dl.appendChild(I(icP.download, 'cyanD', 18)); add(dl, T('Descarcă fișa cu animale de decupat (PDF)', { st: 'Bold', sz: 13, wrap: true }), true);
  sec(c, 'Pașii');
  const steps = F('Steps', 'VERTICAL', { fill: 'paper', r: 22, px: 6, py: 4 }); add(c, steps, true);
  ['Vopsește cutia în maro, ca lemnul', 'Lipește acoperișul din carton', 'Decupează ferestrele', 'Colorează și decupează animalele', 'Așază animalele, două câte două'].forEach((t, i, a) => {
    const r = F('Step', 'HORIZONTAL', { px: 10, py: 11, gap: 12, align: 'CENTER' }); add(steps, r, true); if (i < a.length - 1) divider(r);
    const n = box('Nr', 'yellow', 28, 14); n.appendChild(T(String(i + 1), { st: 'ExtraBold', sz: 13 })); r.appendChild(n); add(r, T(t, { st: 'Bold', sz: 14, wrap: true }), true);
  });
  const sf = F('Safety', 'HORIZONTAL', { fill: 'pink-soft', r: 16, px: 14, py: 12, gap: 10, align: 'CENTER' }); add(c, sf, true); sf.appendChild(I(ic.shield, 'pink-text', 18)); add(sf, T('Foarfeca se folosește doar împreună cu un adult.', { st: 'Bold', sz: 13, wrap: true }), true);
  const bar = bottomBar(s); btnP(bar, 'Începe pas cu pas');
  return s;
}
function buildCraftStep() {
  const s = epScreen(EP.step, false); s.paddingLeft = s.paddingRight = 20; s.paddingTop = 54; s.paddingBottom = 30; s.itemSpacing = 16; s.fills = [P('#fff7dc')];
  const tb = F('Top Bar', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(s, tb, true);
  tb.appendChild(roundBtn('Închide', ic.x, 'ink')); tb.appendChild(T('Pasul 2 din 5', { st: 'ExtraBold', sz: 15 })); tb.appendChild(roundBtn('Ascultă', icE.volume, 'ink'));
  const pr = F('Progress', 'HORIZONTAL', { gap: 6 }); add(s, pr, true);
  for (let k = 0; k < 5; k++) { const r = figma.createRectangle(); r.name = 'Seg'; r.resize(60, 6); r.cornerRadius = 3; r.fills = [P(k < 2 ? 'yellow' : '#efe2b5')]; pr.appendChild(r); r.layoutGrow = 1; }
  const ph = box('Step Photo', 'paper', 350, 28, 320); add(s, ph, true); const ar = F('Icons', 'HORIZONTAL', { gap: 18, align: 'CENTER' }); ph.appendChild(ar); ar.appendChild(I(icE.ship, 'yellowD', 96)); ar.appendChild(I(icE.scissors, 'muted', 40));
  ph.strokes = [P('border')]; ph.strokeWeight = 1;
  add(s, T('Lipește acoperișul', { f: 'Baloo 2', st: 'ExtraBold', sz: 30, wrap: true, lh: 105 }), true);
  add(s, T('Îndoaie cartonul în două, ca un acoperiș de casă, și lipește-l deasupra cutiei. Ține-l apăsat cât numeri până la 10.', { st: 'SemiBold', sz: 17, wrap: true, lh: 155 }), true);
  const tip = F('Tip', 'HORIZONTAL', { fill: 'paper', r: 16, px: 14, py: 12, gap: 10, align: 'CENTER' }); add(s, tip, true); tip.appendChild(I(icE.bulb, 'yellowD', 18)); add(tip, T('Sfat: pune o carte pe acoperiș cât se usucă lipiciul.', { st: 'Bold', sz: 13, wrap: true }), true);
  spacer(s);
  const nav = F('Nav', 'HORIZONTAL', { gap: 12, align: 'CENTER' }); add(s, nav, true);
  nav.appendChild(roundBtn('Pasul anterior', ic.back, 'ink'));
  const nx = pillBtn('Next Step', 'Următorul pas', ic.chev, 'pink', 'paper'); grow(nav, nx); nx.layoutSizingVertical = 'HUG';
  return s;
}
function buildCraftDone() {
  const s = epScreen(EP.done, false); s.paddingLeft = s.paddingRight = 24; s.paddingTop = 58; s.paddingBottom = 34; s.itemSpacing = 18; s.counterAxisAlignItems = 'CENTER';
  spacer(s);
  s.appendChild(stickerCraft('Constructorul arcei', 180, -6, false));
  const g = F('Title', 'VERTICAL', { gap: 6, align: 'CENTER' }); add(s, g, true);
  g.appendChild(T('Sticker nou', { st: 'Bold', sz: 14, c: 'muted' }));
  add(g, T('Constructorul arcei', { f: 'Baloo 2', st: 'ExtraBold', sz: 32, lh: 100, center: true }), true);
  add(g, T('Ai terminat toți cei 5 pași. Stickerul e acum în colecția ta.', { st: 'SemiBold', sz: 15, c: 'muted', center: true, wrap: true, lh: 145 }), true);
  // poza creației: opțională, o adaugă părintele
  const ph = F('Photo Option', 'HORIZONTAL', { fill: 'paper', r: 22, px: 12, py: 12, gap: 12, align: 'CENTER', stroke: 'border', sw: 1 }); add(s, ph, true);
  ph.appendChild(stickerCraft('foto', 56, 0, false, true));
  const pt = F('t', 'VERTICAL', { gap: 2 }); add(ph, pt, true); pt.appendChild(T('Pune poza creației pe sticker', { st: 'ExtraBold', sz: 14 })); add(pt, T('O adaugă un părinte. Poza rămâne doar pe acest telefon.', { st: 'SemiBold', sz: 12, c: 'muted', wrap: true }), true);
  ph.appendChild(I(ic.chev, 'muted', 18));
  spacer(s);
  const a = F('Actions', 'VERTICAL', { gap: 12 }); add(s, a, true);
  btnP(a, 'Vezi colecția');
  const sendB = pillBtn('Send Creation', 'Trimite creația la emisiune', icE.send, 'paper', 'ink'); add(a, sendB, true);
  return s;
}
function buildSendCreation() {
  const s = epScreen(EP.send, true); const c = body(s, 18, false); c.paddingTop = 58;
  topBar(c, 'Trimite creația');
  titleBlock(c, 'Trimite o poză cu creația', 'Primele 10 creații trimise pentru episodul 3 apar în episodul următor.');
  const pk = F('Photo Picker', 'VERTICAL', { fill: 'paper', r: 22, px: 16, py: 20, gap: 12, align: 'CENTER', stroke: 'border', sw: 2 }); add(c, pk, true); pk.dashPattern = [8, 6];
  const pi = box('i', 'violet-soft', 64, 32); pi.appendChild(I(icA.camera, 'violetD', 30)); pk.appendChild(pi);
  pk.appendChild(T('Adaugă o poză cu creația', { st: 'ExtraBold', sz: 16 }));
  const pb = F('Buttons', 'HORIZONTAL', { gap: 10 }); pk.appendChild(pb); pb.appendChild(pillBtn('Take Photo', 'Fă o poză', icA.camera, 'violetD', 'paper')); pb.appendChild(pillBtn('From Gallery', 'Din galerie', icE.image, 'paper', 'ink'));
  const gd = F('Guide', 'HORIZONTAL', { fill: 'cyan-soft', r: 16, px: 14, py: 12, gap: 10 }); add(c, gd, true); gd.appendChild(I(ic.shield, 'cyanD', 18));
  add(gd, T('Fotografiază doar creația, fără fața copilului. În episod apar doar prenumele și vârsta.', { st: 'SemiBold', sz: 13, wrap: true, lh: 140 }), true);
  const f = F('Form', 'VERTICAL', { gap: 14 }); add(c, f, true); input(f, 'Prenumele copilului', 'Andrei');
  const ag = F('Age', 'VERTICAL', { gap: 8 }); add(f, ag, true); ag.appendChild(T('Vârsta', { st: 'Bold', sz: 13 }));
  const ar = F('Ages', 'HORIZONTAL', { gap: 6 }); ar.layoutWrap = 'WRAP'; ar.counterAxisSpacing = 6; add(ag, ar, true);
  for (let a = 3; a <= 12; a++) { const on = a === 7; const ch = box('Age ' + a, on ? 'pink' : 'paper', 34, 17); if (!on) { ch.strokes = [P('border')]; ch.strokeWeight = 1.5; ch.strokeAlign = 'INSIDE'; } ch.appendChild(T(String(a), { st: 'ExtraBold', sz: 14, c: on ? 'paper' : 'ink' })); ar.appendChild(ch); }
  const er = F('Episode Row', 'HORIZONTAL', { fill: 'paper', r: 18, px: 12, py: 12, gap: 12, align: 'CENTER' }); add(c, er, true);
  const eb = box('i', 'violet-soft', 40, 13); eb.appendChild(I(ic.play, 'violetD', 18, true)); er.appendChild(eb);
  const et = F('t', 'VERTICAL', { gap: 1 }); add(er, et, true); et.appendChild(T('EPISODUL', { st: 'ExtraBold', sz: 10, c: 'muted' })); et.appendChild(T('3 · Noe și promisiunea curcubeului', { st: 'ExtraBold', sz: 14 }));
  const cons = F('Consents', 'VERTICAL', { gap: 12, fill: 'paper', r: 18, px: 14, py: 14 }); add(c, cons, true);
  checkRow(cons, 'Sunt părintele sau tutorele copilului', true);
  checkRow(cons, 'Sunt de acord ca poza creației să apară în emisiune, cu prenumele și vârsta copilului', true);
  const bar = bottomBar(s); bar.counterAxisAlignItems = 'CENTER';
  const wa = pillBtn('Send WhatsApp', 'Trimite pe WhatsApp', icE.send, 'pink', 'paper'); add(bar, wa, true);
  bar.appendChild(T('Se deschide grupul părinților, cu mesajul gata scris.', { st: 'SemiBold', sz: 12, c: 'muted', center: true }));
  return s;
}
function quizScreen(name, wrong) {
  const s = epScreen(name, false); s.paddingLeft = s.paddingRight = 20; s.paddingTop = 54; s.paddingBottom = 30; s.itemSpacing = 18; s.fills = [P('#fff0f5')];
  const tb = F('Top Bar', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(s, tb, true);
  tb.appendChild(roundBtn('Închide', ic.x, 'ink'));
  const dots = F('Dots', 'HORIZONTAL', { gap: 6, align: 'CENTER' }); tb.appendChild(dots); for (let k = 0; k < 5; k++) { const d = figma.createRectangle(); d.resize(k === 1 ? 22 : 10, 10); d.cornerRadius = 5; d.fills = [P(k === 0 ? HEX.success : k === 1 ? 'pink' : '#f3c9d8')]; dots.appendChild(d); }
  const sc = F('Stars', 'HORIZONTAL', { gap: 4, align: 'CENTER', fill: 'paper', r: 16, px: 10, py: 6 }); tb.appendChild(sc); sc.appendChild(I(ic.star, 'yellow', 16, true)); sc.appendChild(T('1', { st: 'ExtraBold', sz: 14 }));
  const qc = F('Question', 'VERTICAL', { fill: 'paper', r: 26, px: 18, py: 18, gap: 12 }); add(s, qc, true);
  const qh = F('Head', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(qc, qh, true); qh.appendChild(T('ÎNTREBAREA 2 DIN 5', { st: 'ExtraBold', sz: 11, c: 'pink-text' }));
  const lb = box('Listen Question', 'pink-soft', 40, 20); lb.appendChild(I(icE.volume, 'pink', 20)); qh.appendChild(lb);
  add(qc, T('Ce a trimis Noe din arcă ca să afle dacă s-a uscat pământul?', { f: 'Baloo 2', st: 'ExtraBold', sz: 24, wrap: true, lh: 110 }), true);
  const ans = F('Answers', 'VERTICAL', { gap: 12 }); add(s, ans, true);
  [['Un leu', icE.lion, 'yellow'], ['Un porumbel', icE.bird, 'cyan'], ['Un pește', icE.fish, 'violet']].forEach(([l, svg, tone]) => {
    const bad = wrong && l === 'Un leu';
    const a = F('Answer · ' + l, 'HORIZONTAL', { fill: 'paper', r: 22, px: 12, py: 12, gap: 14, align: 'CENTER', stroke: bad ? 'pink-text' : 'border', sw: bad ? 2.5 : 1.5 }); add(ans, a, true);
    if (bad) a.opacity = 0.75;
    const b = box('Pic', TONE[tone][0], 64, 18); b.appendChild(I(svg, TONE[tone][1], 32)); a.appendChild(b);
    add(a, T(l, { f: 'Baloo 2', st: 'ExtraBold', sz: 22 }), true);
    if (bad) { const x = box('Wrong', 'pink-soft', 32, 16); x.appendChild(I(ic.x, 'pink-text', 16)); a.appendChild(x); }
  });
  if (wrong) {
    const h = F('Hint', 'HORIZONTAL', { fill: 'yellow-soft', r: 20, px: 14, py: 12, gap: 10, align: 'CENTER' }); add(s, h, true);
    const hb = box('i', 'paper', 36, 18); hb.appendChild(I(icE.bulb, 'yellowD', 18)); h.appendChild(hb);
    add(h, T('Aproape! Era o pasăre care s-a întors cu o rămurică de măslin în cioc. Mai încearcă!', { st: 'Bold', sz: 14, wrap: true, lh: 140 }), true);
  }
  spacer(s);
  return s;
}
function buildQuizEnd() {
  const s = epScreen(EP.end, false); s.paddingLeft = s.paddingRight = 20; s.paddingTop = 58; s.paddingBottom = 34; s.itemSpacing = 16; s.counterAxisAlignItems = 'CENTER'; s.clipsContent = true; s.fills = [P('#fff0f5')];
  confetti(s); spacer(s);
  const stk = box('Sticker', 'paper', 150, 75); stk.strokes = [P('yellow')]; stk.strokeWeight = 6; stk.strokeAlign = 'INSIDE'; stk.appendChild(I(icE.rainbow, 'cyanD', 76)); s.appendChild(stk);
  titleBlock(s, 'Ai terminat jocul!', 'Ai răspuns la toate cele 5 întrebări. Ai câștigat stickerul „Curcubeul promisiunii”!', true);
  const rs = F('Stars', 'HORIZONTAL', { gap: 6 }); s.appendChild(rs); for (let k = 0; k < 5; k++) rs.appendChild(I(ic.star, k < 4 ? 'yellow' : '#f3c9d8', 30, true));
  s.appendChild(T('4 răspunsuri din prima, unul cu indiciu', { st: 'Bold', sz: 13, c: 'muted' }));
  const rm = F('Remember', 'VERTICAL', { fill: 'paper', r: 20, px: 16, py: 14, gap: 4 }); add(s, rm, true); rm.appendChild(T('ȚINE MINTE', { st: 'ExtraBold', sz: 11, c: 'violetD' })); add(rm, T('Dumnezeu Își ține mereu promisiunile.', { f: 'Baloo 2', st: 'ExtraBold', sz: 19, wrap: true }), true);
  spacer(s);
  const a = F('Actions', 'VERTICAL', { gap: 12 }); add(s, a, true); btnP(a, 'Înapoi la episod'); btnS(a, 'Joacă din nou');
  return s;
}
function buildKidHomeWithCraft() {
  const src = frameByName(KID.home); if (!src) return null;
  const s = src.clone(); s.name = EP.kid;
  const tiles = s.findAll(n => n.name && n.name.indexOf('Kid Tile ') === 0);
  const last = tiles[tiles.length - 1]; if (!last) return s;
  const t = last.clone(); t.name = 'Kid Tile Creează'; last.parent.insertChild(last.parent.children.indexOf(last) + 1, t);
  t.fills = [P('pink-soft')];
  return s;
}
async function fixKidCraftTile(s) {
  const t = s && s.findOne(n => n.name === 'Kid Tile Creează'); if (!t) return;
  const txts = t.findAll(n => n.type === 'TEXT'); for (const x of txts) await loadFontsOf(x);
  if (txts[0]) txts[0].characters = 'Creează'; if (txts[1]) txts[1].characters = 'Lucruri manuale din episoade';
  const ib = t.findOne(n => n.name === 'Icon'); if (ib) { ib.children.forEach(k => k.remove()); ib.appendChild(I(icE.scissors, 'pink', 38)); }
  t.findAll(n => n.name === 'Deco').forEach(d => { d.fills = [{ type: 'SOLID', color: hx(HEX.pink), opacity: 0.22 }]; });
  const go = t.findOne(n => n.name === 'Go'); if (go) { go.children.forEach(k => k.remove()); go.appendChild(I(ic.chev, 'pink', 20)); }
}
async function buildEpisodeScreens() {
  let sec = figma.currentPage.children.find(n => n.type === 'SECTION' && n.name === EP_SEC);
  if (sec) for (const k of sec.children.slice()) k.remove();
  else { const secs = figma.currentPage.children.filter(n => n.type === 'SECTION'); const bottom = Math.max(...secs.map(n => n.y + n.height)); sec = figma.createSection(); sec.name = EP_SEC; sec.x = 360; sec.y = bottom + 320; sec.fills = [{ type: 'SOLID', color: hx('#f3f1ec') }]; }
  const frames = [buildEpisodePage(), buildCraftHub(), buildCraftDetail(), buildCraftStep(), buildCraftDone(), buildSendCreation(), quizScreen(EP.q, false), quizScreen(EP.hint, true), buildQuizEnd()];
  const kh = buildKidHomeWithCraft(); if (kh) { await fixKidCraftTile(kh); frames.push(kh); }
  let x = 80, h = 0; for (const f of frames) { sec.appendChild(f); f.x = x; f.y = 160; x += 470; h = Math.max(h, f.height); }
  sec.resizeWithoutConstraints(x, h + 240);
  report.push('   ' + frames.length + ' ecrane în „' + EP_SEC + '”');
}
async function linkEpisode() {
  if (!frameByName(EP.page)) return;
  await link(EP.page, byName('Start Craft'), EP.craft);
  await link(EP.page, byName('Craft Card'), EP.craft);
  await link(EP.page, byName('Quiz Card'), EP.q);
  await link(EP.page, byName('Send Creation Banner'), EP.send);
  await link(EP.page, byName('Part Atelier'), EP.hub);
  await link(EP.hub, byName('Craft · Arca din cutie de carton'), EP.craft);
  await link(EP.craft, 'Începe pas cu pas', EP.step);
  await link(EP.step, byName('Next Step'), EP.done);
  await link(EP.step, byName('Închide'), EP.craft);
  await link(EP.step, byName('Pasul anterior'), EP.craft);
  await link(EP.done, byName('Send Creation'), EP.send);
  await link(EP.done, byName('Photo Option'), EP.send);
  if (frameByName('Stickerele mele')) await link(EP.done, 'Vezi colecția', 'Stickerele mele');
  await link(EP.send, byName('Send WhatsApp'), WHATSAPP_URL);
  await link(EP.q, byName('Answer · Un leu'), EP.hint);
  await link(EP.q, byName('Answer · Un porumbel'), EP.end);
  await link(EP.q, byName('Închide'), EP.page);
  await link(EP.hint, byName('Answer · Un porumbel'), EP.end);
  await link(EP.hint, byName('Închide'), EP.page);
  await link(EP.end, 'Înapoi la episod', EP.page);
  await link(EP.end, 'Joacă din nou', EP.q);
  await link(EP.kid, byName('Kid Tile Creează'), EP.hub);
}

// ---------- Jocuri biblice (v2, „carte ilustrată”) ----------
// Ilustrațiile reale ale poveștilor sunt piesele jocului; interfața stă liniștită în jurul lor.
// Fără gradienți, cercuri decorative sau iconițe folosite ca ilustrații. Un singur accent (roz),
// doar pentru acțiunea principală. Stickerele sunt decupate din acuarele, ca stickerele adevărate.
// Același design ca restul aplicației; în Modul copil doar accesul e restrâns.
const GM_SEC = '7 · JOCURI BIBLICE';
const GM = { hub: 'Jocuri', pick: 'Joc · Știi povestea?', q: 'Quiz · Întrebare', wrong: 'Quiz · Indiciu', right: 'Quiz · Corect', end: 'Quiz · Final', guess: 'Joc · Ce poveste e asta?', memo: 'Joc · Memorie biblică', verse: 'Joc · Versetul săptămânii', stickers: 'Stickerele mele' };
const ILL = {
  david: { key: 'ill/david-si-goliat', title: 'David și uriașul Goliat', face: [0.27, 0.08, 0.3], detail: [0.18, 0.36, 0.26] },
  daniel: { key: 'ill/daniel-in-groapa-cu-lei', title: 'Daniel în groapa cu lei', face: [0.25, 0.12, 0.45], detail: [0.45, 0.45, 0.35] },
  furtuna: { key: 'ill/isus-potoleste-furtuna', title: 'Isus potolește furtuna', face: [0.25, 0.15, 0.45], detail: [0.05, 0.55, 0.35] },
  samuel: { key: 'ill/samuel-aude-glasul-lui-dumnezeu', title: 'Samuel Îl ascultă pe Dumnezeu', face: [0.28, 0.15, 0.42], detail: [0.55, 0.1, 0.35] },
  painile: { key: 'ill/isus-hraneste-cinci-mii-de-oameni', title: 'Isus hrănește mulțimea', face: [0.28, 0.12, 0.42], detail: [0.35, 0.6, 0.3] },
  zacheu: { key: 'ill/zacheu-se-schimba', title: 'Zacheu și întâlnirea cu Isus', face: [0.28, 0.1, 0.42], detail: [0.6, 0.05, 0.35] },
};
const PAPER_LINE = '#ece6da';
const icG = {
  medal: '<circle cx="12" cy="15" r="6"/><path d="m8.2 9.8-3.7-6.8h5l2.5 4.5M15.8 9.8l3.7-6.8h-5L12 7.5"/>',
  quote: '<path d="M3 21c3 0 7-1 7-8V5H3v8h4c0 3-2 5-4 5zM14 21c3 0 7-1 7-8V5h-7v8h4c0 3-2 5-4 5z"/>',
};
const _imgCache = {};
function illHash(key) { if (typeof ASSETS === 'undefined' || !ASSETS[key]) return null; return _imgCache[key] || (_imgCache[key] = figma.createImage(figma.base64Decode(ASSETS[key])).hash); }
/** Umple un nod cu ilustrația; `crop` = [x, y, latura] din imagine (0–1), pentru detalii. */
function art(node, ill, crop) {
  const h = illHash(ill.key); if (!h) { node.fills = [P('soft')]; return node; }
  const [x, y, sz] = crop || [0, 0, 1];
  const ar = node.height / node.width; // păstrează proporția nodului
  node.fills = [{ type: 'IMAGE', imageHash: h, scaleMode: 'CROP', imageTransform: [[sz, 0, x], [0, sz * ar, y]] }];
  return node;
}
function artBox(name, ill, w, h, r, crop) { const b = figma.createRectangle(); b.name = name; b.resize(w, h); b.cornerRadius = r; art(b, ill, crop); return b; }
/** Sticker decupat: cerc cu margine albă groasă, ușor rotit. */
function sticker(name, ill, size, rot, locked) {
  const f = figma.createFrame(); f.name = 'Sticker · ' + name; f.resize(size, size); f.cornerRadius = size / 2; f.fills = [P('paper')]; f.clipsContent = true;
  f.strokes = [P(PAPER_LINE)]; f.strokeWeight = 1; f.strokeAlign = 'INSIDE';
  const pad = Math.round(size * 0.08); const e = figma.createEllipse(); e.name = 'Art'; e.resize(size - pad * 2, size - pad * 2); e.x = pad; e.y = pad; art(e, ill, ill.face); f.appendChild(e);
  if (locked) { e.opacity = 0.18; const l = I(ic.lock, 'muted', Math.round(size * 0.22)); f.appendChild(l); l.x = (size - l.width) / 2; l.y = (size - l.height) / 2; }
  f.rotation = rot || 0; return f;
}
/** Stickerul unui atelier: lucrul manual (sau poza creației, dacă părintele a adăugat-o). */
function stickerCraft(name, size, rot, locked, photo) {
  const f = figma.createFrame(); f.name = 'Sticker · ' + name; f.resize(size, size); f.cornerRadius = size / 2; f.fills = [P('paper')]; f.clipsContent = false;
  f.strokes = [P(PAPER_LINE)]; f.strokeWeight = 1; f.strokeAlign = 'INSIDE';
  const pad = Math.round(size * 0.08); const inner = box('Art', photo ? '#d8b98c' : 'yellow-soft', size - pad * 2, (size - pad * 2) / 2); f.appendChild(inner); inner.x = pad; inner.y = pad;
  inner.appendChild(I(icE.ship, photo ? 'paper' : 'yellowD', Math.round(size * 0.42)));
  if (locked) { inner.opacity = 0.2; const l = I(ic.lock, 'muted', Math.round(size * 0.22)); f.appendChild(l); l.x = (size - l.width) / 2; l.y = (size - l.height) / 2; }
  if (photo && !locked) { const b = box('Photo Badge', 'ink', Math.round(size * 0.3), Math.round(size * 0.15)); b.appendChild(I(icA.camera, 'paper', Math.round(size * 0.15))); f.appendChild(b); b.x = size - b.width + 2; b.y = size - b.height + 2; }
  f.rotation = rot || 0; return f;
}
function gmScreen(name, scroll) { const s = screen(name, 0, 0, !scroll); s.setPluginData('vh', String(VH)); return s; }
function hairline(f) { f.strokes = [P('border')]; f.strokeWeight = 1; f.strokeAlign = 'INSIDE'; return f; }
function pageTitle(c, title, sub) { const g = F('Title', 'VERTICAL', { gap: 4 }); add(c, g, true); g.appendChild(T(title, { f: 'Baloo 2', st: 'ExtraBold', sz: 34, lh: 100 })); if (sub) add(g, T(sub, { st: 'SemiBold', sz: 15, c: 'muted', wrap: true, lh: 145 }), true); }
function starRow(n, of, size) { const r = F('Stars', 'HORIZONTAL', { gap: 3 }); for (let k = 0; k < of; k++) r.appendChild(I(ic.star, k < n ? 'yellow' : '#e7e0d2', size || 14, true)); return r; }
function closeOnArt(parent) { const b = box('Închide', 'paper', 44, 22); b.appendChild(I(ic.x, 'ink', 20)); parent.appendChild(b); return b; }

function quizQ(name, state) {
  const s = gmScreen(name, false); s.itemSpacing = -28; s.clipsContent = true;
  // ilustrația pe toată lățimea, cu X, progresul și stelele peste ea
  const hero = figma.createFrame(); hero.name = 'Hero'; hero.resize(390, 318); hero.clipsContent = true; s.appendChild(hero); hero.layoutSizingHorizontal = 'FILL';
  const a = artBox('Story Art', ILL.david, 390, 318, 0, [0, 0, 1]); hero.appendChild(a);
  const x = closeOnArt(hero); x.x = 20; x.y = 54;
  const pr = F('Progress', 'HORIZONTAL', { gap: 5 }); hero.appendChild(pr); pr.primaryAxisSizingMode = 'FIXED'; pr.resize(206, 6); pr.x = 76; pr.y = 73;
  for (let k = 0; k < 5; k++) { const r = figma.createRectangle(); r.name = 'Seg'; r.resize(36, 6); r.cornerRadius = 3; r.fills = [k < 2 || (k === 2 && state === 'right') ? P('paper') : { type: 'SOLID', color: WHITE, opacity: 0.45 }]; pr.appendChild(r); r.layoutGrow = 1; }
  const sc = F('Score', 'HORIZONTAL', { fill: 'paper', r: 22, px: 12, py: 0, gap: 5, align: 'CENTER' }); sc.resize(10, 44); sc.counterAxisSizingMode = 'FIXED'; sc.primaryAxisSizingMode = 'AUTO'; hero.appendChild(sc); sc.appendChild(I(ic.star, 'yellow', 18, true)); sc.appendChild(T(state === 'right' ? '3' : '2', { st: 'ExtraBold', sz: 15 })); sc.x = 390 - 20 - 58; sc.y = 54;
  const tag = F('Story Tag', 'HORIZONTAL', { fill: 'paper', r: 14, px: 10, py: 6, gap: 6, align: 'CENTER' }); hero.appendChild(tag); tag.appendChild(I(ic.book, 'pink-text', 14)); tag.appendChild(T('David și uriașul Goliat', { st: 'ExtraBold', sz: 12 })); tag.x = 20; tag.y = 318 - 28 - 14 - 30;
  // foaia cu întrebarea
  const c = F('Content', 'VERTICAL', { fill: 'warm', px: 20, gap: 16 }); c.paddingTop = 24; c.paddingBottom = 30; c.topLeftRadius = c.topRightRadius = 28; s.appendChild(c); c.layoutSizingHorizontal = 'FILL'; c.layoutSizingVertical = 'FILL';
  const qh = F('Head', 'HORIZONTAL', { gap: 12, align: 'MIN' }); add(c, qh, true);
  const qt = F('t', 'VERTICAL', { gap: 4 }); add(qh, qt, true); qt.appendChild(T('Întrebarea 3 din 5', { st: 'ExtraBold', sz: 13, c: 'pink-text' }));
  add(qt, T('Ce a luat David cu el când a mers spre Goliat?', { f: 'Baloo 2', st: 'ExtraBold', sz: 25, wrap: true, lh: 108 }), true);
  const lb = box('Listen Question', 'paper', 44, 22); hairline(lb); lb.appendChild(I(icE.volume, 'ink', 20)); qh.appendChild(lb);
  const ans = F('Answers', 'VERTICAL', { gap: 10 }); add(c, ans, true);
  [['A', 'O sabie și un scut', 'wrong'], ['B', 'O praștie și cinci pietre', 'right'], ['C', 'Armura regelui Saul', 'wrong2']].forEach(([letter, l, kind]) => {
    const picked = (state === 'wrong' && kind === 'wrong') || (state === 'right' && kind === 'right');
    const good = kind === 'right'; const col = good ? HEX.success : 'pink-text';
    const r = F('Answer · ' + l, 'HORIZONTAL', { fill: picked ? (good ? '#e9f6ea' : 'pink-soft') : 'paper', r: 20, px: 12, py: 12, gap: 12, align: 'CENTER' }); add(ans, r, true);
    r.strokes = [P(picked ? col : PAPER_LINE)]; r.strokeWeight = picked ? 2 : 1; r.strokeAlign = 'INSIDE';
    if (state === 'right' && !good) r.opacity = 0.45;
    const lt = box('Letter', picked ? col : 'soft', 36, 12); lt.appendChild(picked ? I(good ? ic.check : ic.x, 'paper', 18) : T(letter, { f: 'Baloo 2', st: 'ExtraBold', sz: 17, lh: 100 })); r.appendChild(lt);
    add(r, T(l, { st: 'ExtraBold', sz: 16, wrap: true }), true);
    if (picked) r.appendChild(T(good ? 'Corect' : 'Mai încearcă', { st: 'ExtraBold', sz: 12, c: good ? '#2f7a39' : 'pink-text' }));
  });
  if (state === 'wrong') {
    const h = F('Hint', 'HORIZONTAL', { fill: 'yellow-soft', r: 20, px: 14, py: 14, gap: 12, align: 'MIN' }); add(c, h, true);
    const hi = box('i', 'paper', 36, 12); hi.appendChild(I(icE.bulb, 'yellowD', 18)); h.appendChild(hi);
    const hx2 = F('t', 'VERTICAL', { gap: 4 }); add(h, hx2, true);
    add(hx2, T('Uită-te la mâna lui David.', { st: 'ExtraBold', sz: 15, wrap: true }), true);
    add(hx2, T('Armura și sabia regelui erau prea grele pentru el. A luat ce știa să folosească de când păzea oile.', { st: 'SemiBold', sz: 14, wrap: true, lh: 145 }), true);
  }
  if (state === 'right') {
    const h = F('Feedback', 'VERTICAL', { gap: 4 }); add(c, h, true);
    const hr = F('r', 'HORIZONTAL', { gap: 8, align: 'CENTER' }); h.appendChild(hr); hr.appendChild(T('Exact!', { f: 'Baloo 2', st: 'ExtraBold', sz: 22, c: '#2f7a39', lh: 100 })); const plus = F('Plus', 'HORIZONTAL', { fill: 'yellow-soft', r: 10, px: 8, py: 3, gap: 4, align: 'CENTER' }); plus.appendChild(I(ic.star, 'yellow', 13, true)); plus.appendChild(T('+1 stea', { st: 'ExtraBold', sz: 12 })); hr.appendChild(plus);
    add(h, T('David nu s-a încrezut în arme, ci în Dumnezeu. A ales cinci pietre netede din pârâu.', { st: 'SemiBold', sz: 15, wrap: true, lh: 150 }), true);
    spacer(c); btnP(c, 'Următoarea întrebare');
  } else {
    spacer(c);
    const ft = F('Footer', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(c, ft, true);
    const hb = F('Hint Button', 'HORIZONTAL', { fill: 'paper', r: 22, px: 14, py: 11, gap: 6, align: 'CENTER', stroke: 'border', sw: 1 }); hb.appendChild(I(icE.bulb, 'yellowD', 16)); hb.appendChild(T(state === 'wrong' ? 'Indiciu folosit' : 'Vreau un indiciu', { st: 'ExtraBold', sz: 14 })); if (state === 'wrong') hb.opacity = 0.5; ft.appendChild(hb);
    ft.appendChild(T('Citește din nou povestea', { st: 'ExtraBold', sz: 14, c: 'pink-text' }));
  }
  return s;
}
function buildQuizDone() {
  const s = gmScreen(GM.end, false); s.paddingLeft = s.paddingRight = 24; s.paddingTop = 58; s.paddingBottom = 34; s.itemSpacing = 18; s.counterAxisAlignItems = 'CENTER';
  spacer(s);
  s.appendChild(sticker('David', ILL.david, 190, -6));
  const g = F('Title', 'VERTICAL', { gap: 6, align: 'CENTER' }); add(s, g, true);
  g.appendChild(T('Sticker nou', { st: 'Bold', sz: 14, c: 'muted' }));
  add(g, T('Micul păstor', { f: 'Baloo 2', st: 'ExtraBold', sz: 36, lh: 100, center: true }), true);
  g.appendChild(starRow(4, 5, 22));
  add(g, T('Patru răspunsuri din prima și unul cu un indiciu.', { st: 'SemiBold', sz: 14, c: 'muted', center: true, wrap: true }), true);
  const rm = F('Remember', 'VERTICAL', { gap: 6, px: 8 }); add(s, rm, true); rm.strokes = [P(PAPER_LINE)]; rm.strokeTopWeight = 1; rm.strokeBottomWeight = 0; rm.strokeLeftWeight = 0; rm.strokeRightWeight = 0; rm.paddingTop = 16;
  add(rm, T('„Domnul nu izbăvește nici prin sabie, nici prin suliță.”', { f: 'Baloo 2', st: 'Bold', sz: 20, wrap: true, center: true, lh: 125 }), true);
  add(rm, T('1 Samuel 17:47', { st: 'Bold', sz: 13, c: 'muted', center: true }), true);
  spacer(s);
  const a = F('Actions', 'VERTICAL', { gap: 12 }); add(s, a, true); btnP(a, 'Pune-l în colecție'); btnS(a, 'Alt joc');
  return s;
}
// --- Jocuri (v3): fiecare joc are cardul lui, cu o mică imagine a felului în care se joacă ---
GM.passage = 'Citește din Biblie · Psalmul 23';
const PSALM23 = [
  'Domnul este Păstorul meu: nu voi duce lipsă de nimic.',
  'El mă paște în pășuni verzi și mă duce la ape de odihnă;',
  'îmi înviorează sufletul și mă povățuiește pe cărări drepte, din pricina Numelui Său.',
  'Chiar dacă ar fi să umblu prin valea umbrei morții, nu mă tem de niciun rău, căci Tu ești cu mine. Toiagul și nuiaua Ta mă mângâie.',
  'Tu îmi întinzi masa în fața potrivnicilor mei; îmi ungi capul cu untdelemn și paharul meu este plin de dat peste el.',
  'Da, fericirea și îndurarea mă vor însoți în toate zilele vieții mele și voi locui în Casa Domnului până la sfârșitul zilelor mele.',
];
function gameTile(name, bg, w, h) { const f = F('Game · ' + name, 'VERTICAL', { fill: bg, r: 28, px: 14, py: 14, gap: 10 }); f.primaryAxisSizingMode = 'FIXED'; f.counterAxisSizingMode = 'FIXED'; f.resize(w, h); f.clipsContent = true; return f; }
function tileText(f, title, sub) { const t = F('Text', 'VERTICAL', { gap: 2 }); add(f, t, true); add(t, T(title, { f: 'Baloo 2', st: 'ExtraBold', sz: 20, wrap: true, lh: 105 }), true); add(t, T(sub, { st: 'SemiBold', sz: 12, c: 'ink', wrap: true, lh: 135 }), true); t.children[1].opacity = 0.7; return t; }
function quizPreview(w) {
  const p = figma.createFrame(); p.name = 'Preview'; p.resize(w, 210); p.fills = []; p.clipsContent = false;
  const a = artBox('Art', ILL.david, w, 150, 20, [0.12, 0.02, 0.7]); p.appendChild(a);
  [['O sabie', false, 112], ['O praștie', true, 150]].forEach(([l, good, y], i) => {
    const pill = F('Pill', 'HORIZONTAL', { fill: good ? '#e9f6ea' : 'paper', r: 14, px: 10, py: 7, gap: 6, align: 'CENTER' }); p.appendChild(pill);
    pill.strokes = [P(good ? HEX.success : PAPER_LINE)]; pill.strokeWeight = good ? 2 : 1; pill.strokeAlign = 'INSIDE';
    pill.appendChild(T(l, { st: 'ExtraBold', sz: 12 })); if (good) pill.appendChild(I(ic.check, HEX.success, 12));
    pill.x = i ? w - 92 : 8; pill.y = y + 20; pill.rotation = i ? -3 : 2;
  });
  return p;
}
function lensPreview(w) {
  const p = figma.createFrame(); p.name = 'Preview'; p.resize(w, 104); p.fills = []; p.clipsContent = false;
  const d = 92; const lens = figma.createEllipse(); lens.name = 'Lens'; lens.resize(d, d); art(lens, ILL.daniel, ILL.daniel.detail); lens.strokes = [P('ink')]; lens.strokeWeight = 5; lens.strokeAlign = 'INSIDE'; p.appendChild(lens); lens.x = 6; lens.y = 2;
  const hd = figma.createRectangle(); hd.name = 'Handle'; hd.resize(14, 44); hd.cornerRadius = 7; hd.fills = [P('ink')]; hd.rotation = 40; p.appendChild(hd); hd.x = 84; hd.y = 84;
  return p;
}
function memoryPreview(w) {
  const p = figma.createFrame(); p.name = 'Preview'; p.resize(w, 104); p.fills = []; p.clipsContent = false;
  const mk = (x, rot, ill) => { const c = figma.createFrame(); c.resize(58, 76); c.cornerRadius = 12; c.fills = [P(ill ? 'paper' : 'pink')]; c.clipsContent = true; if (ill) { const a = artBox('Art', ill, 50, 68, 9, ill.face); c.appendChild(a); a.x = 4; a.y = 4; } else { const st = I(ic.star, 'paper', 18, true); c.appendChild(st); st.x = 20; st.y = 29; } p.appendChild(c); c.x = x; c.y = 14; c.rotation = rot; };
  mk(4, 10, null); mk(46, 0, ILL.furtuna); mk(90, -10, ILL.furtuna);
  return p;
}

// --- Jocuri (v4): mai mult conținut pe fiecare ecran, fără „împreună cu părinții” ---
function statTile(parent, value, label, tone) {
  const t = F('Stat', 'VERTICAL', { fill: TONE[tone][0], r: 18, px: 12, py: 12, gap: 2 }); grow(parent, t); t.layoutSizingVertical = 'HUG';
  t.appendChild(T(value, { f: 'Baloo 2', st: 'ExtraBold', sz: 24, lh: 105, c: tone === 'pink' ? 'pink-text' : TONE[tone][1] })); add(t, T(label, { st: 'Bold', sz: 12, wrap: true, lh: 130 }), true);
}
function progressBar(w, frac, color, track) { const b = figma.createFrame(); b.name = 'Bar'; b.resize(w, 6); b.cornerRadius = 3; b.fills = [P(track || PAPER_LINE)]; const f = figma.createRectangle(); f.resize(Math.max(6, w * frac), 6); f.cornerRadius = 3; f.fills = [P(color)]; b.appendChild(f); return b; }
/** Un cuvânt de completat în verset: gol (contur roz) sau completat (verde). */
function verseSlot(word, filled, sz) {
  const b = F(filled ? 'Filled · ' + word : 'Blank', 'HORIZONTAL', { r: 12, px: 10, py: 0, align: 'CENTER', justify: 'CENTER', fill: filled ? '#e9f6ea' : 'pink-soft' });
  b.resize(10, Math.round(sz * 1.25)); b.counterAxisSizingMode = 'FIXED'; b.primaryAxisSizingMode = 'AUTO';
  b.strokes = [P(filled ? HEX.success : 'pink')]; b.strokeWeight = 2; b.strokeAlign = 'INSIDE';
  if (filled) b.appendChild(T(word, { f: 'Baloo 2', st: 'ExtraBold', sz, c: '#2f7a39', lh: 100 }));
  else { const sp = figma.createFrame(); sp.name = 'Space'; sp.resize(Math.round(sz * 2.4), 4); sp.fills = []; b.appendChild(sp); }
  return b;
}
function verseLine(parent, parts, sz, color) {
  const w = F('Sentence', 'HORIZONTAL', { gap: Math.round(sz * 0.28), align: 'CENTER' }); w.layoutWrap = 'WRAP'; w.counterAxisSpacing = Math.round(sz * 0.3); add(parent, w, true);
  parts.forEach(p => { if (typeof p === 'string') w.appendChild(T(p, { f: 'Baloo 2', st: 'ExtraBold', sz, lh: 110, c: color || 'ink' })); else w.appendChild(verseSlot(p.word, p.filled, sz)); });
  return w;
}
function buildGamesHub() {
  // Același schelet ca tab-urile din aplicație (Povești, Video): etichetă mică + titlu 30, margini 20,
  // 22 px între secțiuni, carduri cu raza 22 și contur fin, titluri de secțiune cu link „Vezi tot”.
  const s = gmScreen(GM.hub, true); const c = body(s, 22, false); c.paddingTop = 58;
  const hd = F('Header', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(c, hd, true);
  const ht = F('Titles', 'VERTICAL', {}); hd.appendChild(ht); ht.appendChild(T('3 jocuri și versetul săptămânii', { st: 'Bold', sz: 13, c: 'muted' })); ht.appendChild(T('Jocuri', { f: 'Baloo 2', st: 'ExtraBold', sz: 30, lh: 120 }));
  const sb = iconBtn('star', 'ink', 'Stickere'); sb.children.forEach(k => k.remove()); sb.appendChild(I(icG.medal, 'ink', 22)); hd.appendChild(sb);
  // continuă jocul (ca „Continuă să citești” din Povești)
  const cont = F('Continue Game', 'HORIZONTAL', { fill: 'paper', r: 22, px: 12, py: 12, gap: 14, align: 'CENTER', stroke: 'border', sw: 1 }); add(c, cont, true);
  cont.appendChild(artBox('Cover', ILL.david, 72, 72, 16, ILL.david.face));
  const ct = F('Text', 'VERTICAL', { gap: 4 }); add(cont, ct, true);
  ct.appendChild(T('CONTINUĂ JOCUL', { st: 'ExtraBold', sz: 11, c: 'pink-text' }));
  add(ct, T('David și uriașul Goliat', { st: 'ExtraBold', sz: 16, lines: 1 }), true);
  const pr = F('Progress', 'HORIZONTAL', { gap: 8, align: 'CENTER' }); add(ct, pr, true);
  const bar = progressBar(120, 0.4, 'pink', 'soft'); pr.appendChild(bar); bar.layoutGrow = 1; pr.appendChild(T('3 din 5', { st: 'Bold', sz: 12, c: 'muted' }));
  const go = box('Go', 'pink', 40, 20); go.appendChild(I(ic.chev, 'paper', 20)); cont.appendChild(go);
  // jocurile: un card mare pentru jocul principal, apoi două carduri mai mici, fiecare cu felul lui de joc
  sec(c, 'Alege un joc');
  const games = F('Games', 'VERTICAL', { gap: 12 }); add(c, games, true);
  const qz = F('Game · Quiz', 'VERTICAL', { fill: 'paper', r: 28, stroke: 'border', sw: 1 }); add(games, qz, true); qz.clipsContent = true;
  const qa = figma.createFrame(); qa.name = 'Preview'; qa.resize(350, 176); qa.clipsContent = true; qa.fills = []; qz.appendChild(qa); qa.layoutSizingHorizontal = 'FILL';
  qa.appendChild(artBox('Art', ILL.david, 350, 176, 0, [0, 0.06, 1]));
  const qtag = dTag('6 povești', 'paper', 'ink'); qa.appendChild(qtag); qtag.x = 12; qtag.y = 12;
  const qp = F('Answers', 'HORIZONTAL', { gap: 6, align: 'CENTER' }); qa.appendChild(qp); qp.x = 12; qp.y = 132;
  [['O sabie', false], ['O praștie', true], ['O armură', false]].forEach(([l, good]) => { const pill = F('Pill', 'HORIZONTAL', { fill: good ? '#e9f6ea' : 'paper', r: 14, px: 11, py: 7, gap: 5, align: 'CENTER', stroke: good ? HEX.success : PAPER_LINE, sw: good ? 2 : 1 }); pill.appendChild(T(l, { st: 'ExtraBold', sz: 13 })); if (good) pill.appendChild(I(ic.check, HEX.success, 13)); qp.appendChild(pill); });
  const qi = F('Info', 'HORIZONTAL', { px: 16, py: 14, gap: 12, align: 'CENTER' }); add(qz, qi, true);
  const qx = F('Text', 'VERTICAL', { gap: 2 }); add(qi, qx, true); qx.appendChild(T('Știi povestea?', { f: 'Baloo 2', st: 'ExtraBold', sz: 22, lh: 110 })); add(qx, T('5 întrebări din fiecare poveste, citite cu voce', { st: 'SemiBold', sz: 13, c: 'muted', wrap: true, lh: 135 }), true);
  const qb = F('Play', 'HORIZONTAL', { fill: 'pink', r: 22, px: 18, py: 12, gap: 6, align: 'CENTER' }); qb.appendChild(I(ic.play, 'paper', 13, true)); qb.appendChild(T('Joacă', { st: 'ExtraBold', sz: 15, c: 'paper' })); qi.appendChild(qb);
  // celelalte jocuri: carduri făcute la fel ca cel de sus, într-un rând care se derulează (unul întreg + o parte din următorul)
  const grid = carousel(games, 'Games Slider');
  const tile = (name, tone, tag, title, sub, preview) => {
    const t = F('Game · ' + name, 'VERTICAL', { fill: 'paper', r: 28, stroke: 'border', sw: 1 }); t.resize(232, 10); t.counterAxisSizingMode = 'FIXED'; t.primaryAxisSizingMode = 'AUTO'; t.clipsContent = true; grid.appendChild(t);
    const pv = figma.createFrame(); pv.name = 'Preview'; pv.resize(232, 150); pv.fills = [P(TONE[tone][0])]; pv.clipsContent = true; t.appendChild(pv); pv.layoutSizingHorizontal = 'FILL'; preview(pv);
    const tg = dTag(tag, 'paper', 'ink'); pv.appendChild(tg); tg.x = 12; tg.y = 12;
    const info = F('Info', 'HORIZONTAL', { px: 16, py: 14, gap: 10, align: 'CENTER' }); add(t, info, true);
    const tx = F('Text', 'VERTICAL', { gap: 2 }); add(info, tx, true); add(tx, T(title, { f: 'Baloo 2', st: 'ExtraBold', sz: 20, lh: 110, lines: 1 }), true); add(tx, T(sub, { st: 'SemiBold', sz: 13, c: 'muted', lines: 1 }), true);
    const pb = box('Play', 'pink', 44, 22); pb.appendChild(I(ic.play, 'paper', 15, true)); info.appendChild(pb);
    return t;
  };
  tile('Guess', 'cyan', '12 detalii', 'Ce poveste e?', 'Ghicește după detaliu', pv => {
    const lens = figma.createEllipse(); lens.name = 'Lens'; lens.resize(104, 104); art(lens, ILL.daniel, ILL.daniel.detail); lens.strokes = [P('ink')]; lens.strokeWeight = 6; lens.strokeAlign = 'INSIDE'; pv.appendChild(lens); lens.x = 58; lens.y = 14;
    const hd2 = figma.createRectangle(); hd2.name = 'Handle'; hd2.resize(15, 46); hd2.cornerRadius = 8; hd2.fills = [P('ink')]; hd2.rotation = 40; pv.appendChild(hd2); hd2.x = 144; hd2.y = 106;
  });
  tile('Memory', 'yellow', '6 perechi', 'Memorie', 'Găsește perechile', pv => {
    const mk = (x, rot, ill) => { const cd = figma.createFrame(); cd.resize(64, 84); cd.cornerRadius = 13; cd.fills = [ill ? P('paper') : gradPaint(HEX.violet, HEX.violetD)]; cd.clipsContent = true; if (ill) { const a = artBox('Art', ill, 54, 74, 9, ill.face); cd.appendChild(a); a.x = 5; a.y = 5; } else { const q = T('?', { f: 'Baloo 2', st: 'ExtraBold', sz: 24, c: 'paper', lh: 100 }); cd.appendChild(q); q.x = 25; q.y = 30; } pv.appendChild(cd); cd.x = x; cd.y = 42; cd.rotation = rot; };
    mk(38, 8, null); mk(86, 0, ILL.furtuna); mk(134, -8, ILL.furtuna);
  });

  // versetul săptămânii, ca „Povestea zilei” (card violet)
  sec(c, 'Versetul săptămânii', '24–30 nov.');
  const vs = F('Verse Feature', 'VERTICAL', { r: 28, px: 16, py: 16, gap: 12 }); add(c, vs, true); vs.fills = [gradPaint(HEX.violet, HEX.violetD)]; vs.clipsContent = true;
  const va = artBox('Story Art', ILL.david, 318, 150, 20, [0, 0.4, 0.62]); vs.appendChild(va); va.layoutSizingHorizontal = 'FILL';
  vs.appendChild(wText('PSALMUL 23:1', { st: 'ExtraBold', sz: 11 }, 0.9));
  add(vs, wText('„Domnul este Păstorul meu: nu voi duce lipsă de nimic.”', { f: 'Baloo 2', st: 'ExtraBold', sz: 23, wrap: true, lh: 108 }), true);
  const steps = F('Steps', 'HORIZONTAL', { gap: 6 }); vs.appendChild(steps);
  [['Citit', true], ['Completat', false], ['Din memorie', false]].forEach(([l, done]) => { const g = F('Step', 'HORIZONTAL', { r: 10, px: 9, py: 4, gap: 4, align: 'CENTER' }); g.fills = [wPaint(done ? 0.95 : 0.2)]; if (done) g.appendChild(I(ic.check, 'violetD', 12)); g.appendChild(T(l, { st: 'ExtraBold', sz: 12, c: done ? 'violetD' : 'paper' })); steps.appendChild(g); });
  const acts = F('Actions', 'HORIZONTAL', { gap: 10 }); add(vs, acts, true);
  const b1 = pillBtn('Learn Verse', 'Învață versetul', icG.quote, 'paper', 'violetD'); b1.strokes = []; grow(acts, b1); b1.layoutSizingVertical = 'HUG';
  const b2 = F('Read Passage', 'HORIZONTAL', { r: 24, px: 16, py: 13, gap: 8, align: 'CENTER', justify: 'CENTER' }); b2.fills = [wPaint(0.2)]; b2.appendChild(I(ic.book, 'paper', 18)); b2.appendChild(wText('Psalmul 23', { st: 'ExtraBold', sz: 15 })); acts.appendChild(b2);
  // atelierul: lucrul manual început și stickerul lui
  sec(c, 'Atelier', 'Toate');
  const at = F('Craft Progress', 'HORIZONTAL', { fill: 'paper', r: 22, px: 12, py: 12, gap: 14, align: 'CENTER', stroke: 'border', sw: 1 }); add(c, at, true);
  at.appendChild(stickerCraft('Constructorul arcei', 72, -5, true));
  const atx = F('Text', 'VERTICAL', { gap: 4 }); add(at, atx, true);
  atx.appendChild(T('ATELIERUL DIN EPISODUL 3', { st: 'ExtraBold', sz: 11, c: 'yellowD' }));
  add(atx, T('Arca din cutie de carton', { st: 'ExtraBold', sz: 16, lines: 1 }), true);
  const apr = F('Progress', 'HORIZONTAL', { gap: 8, align: 'CENTER' }); add(atx, apr, true); const abar = progressBar(120, 0.4, 'yellow', 'soft'); apr.appendChild(abar); abar.layoutGrow = 1; apr.appendChild(T('pasul 2 din 5', { st: 'Bold', sz: 12, c: 'muted' }));
  add(atx, T('Termină pașii și primești stickerul atelierului.', { st: 'SemiBold', sz: 12, c: 'muted', wrap: true }), true);
  // colecția
  const sh = sec(c, 'Colecția ta', 'Vezi toate'); sh.name = 'Section · Colecția ta';
  const col = F('Collection', 'HORIZONTAL', { fill: 'paper', r: 22, px: 14, py: 14, gap: 14, align: 'CENTER', stroke: 'border', sw: 1 }); add(c, col, true);
  const sr = F('Stickers Row', 'HORIZONTAL', { gap: -12, align: 'CENTER' }); col.appendChild(sr);
  [[ILL.david, -8], [ILL.furtuna, 5], [ILL.daniel, -4], [ILL.painile, 6]].forEach(([ill, rot]) => sr.appendChild(sticker(ill.title, ill, 56, rot)));
  const cx = F('Text', 'VERTICAL', { gap: 6 }); add(col, cx, true); cx.appendChild(T('4 din 12', { f: 'Baloo 2', st: 'ExtraBold', sz: 18 })); const cb = progressBar(100, 4 / 12, 'yellow', 'soft'); cx.appendChild(cb); cb.layoutSizingHorizontal = 'FILL';
  add(c, T('Fără reclame, cumpărături sau clasamente.', { st: 'SemiBold', sz: 12, c: 'muted', center: true }), true);
  return s;
}
function buildVerseGame() {
  const s = gmScreen(GM.verse, true); const c = body(s, 20, false); c.paddingTop = 54; c.paddingBottom = 34;
  const tb = F('Top Bar', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(c, tb, true);
  const x = box('Închide', 'paper', 44, 22); hairline(x); x.appendChild(I(ic.x, 'ink', 20)); tb.appendChild(x);
  const tt = F('Title', 'VERTICAL', { align: 'CENTER' }); tb.appendChild(tt); tt.appendChild(T('Versetul săptămânii', { st: 'ExtraBold', sz: 15 })); tt.appendChild(T('24–30 noiembrie', { st: 'Bold', sz: 12, c: 'muted' }));
  const lb = box('Ascultă', 'paper', 44, 22); hairline(lb); lb.appendChild(I(icE.volume, 'ink', 20)); tb.appendChild(lb);
  const steps = F('Steps', 'HORIZONTAL', { gap: 6 }); add(c, steps, true);
  [['Citește', 'done'], ['Completează', 'now'], ['Din memorie', 'next']].forEach(([l, st], i) => {
    const it = F('Step ' + (i + 1), 'VERTICAL', { gap: 6 }); grow(steps, it); it.layoutSizingVertical = 'HUG';
    const r = figma.createRectangle(); r.name = 'Bar'; r.resize(100, 5); r.cornerRadius = 3; r.fills = [P(st === 'next' ? PAPER_LINE : st === 'now' ? 'pink' : 'ink')]; it.appendChild(r); r.layoutSizingHorizontal = 'FILL';
    it.appendChild(T((i + 1) + '. ' + l, { st: st === 'now' ? 'ExtraBold' : 'Bold', sz: 12, c: st === 'next' ? 'muted' : 'ink' }));
  });
  // versetul, cu două cuvinte de completat (unul deja pus)
  const card = F('Verse Card', 'VERTICAL', { fill: 'paper', r: 26, px: 18, py: 20, gap: 14 }); hairline(card); add(c, card, true);
  verseLine(card, ['Domnul', 'este', { word: 'Păstorul', filled: true }, 'meu:', 'nu', 'voi', 'duce', { word: 'lipsă', filled: false }, 'de', 'nimic.'], 28);
  const ref = F('Ref', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(card, ref, true); ref.appendChild(T('Psalmul 23:1', { st: 'Bold', sz: 14, c: 'muted' })); ref.appendChild(T('1 din 2 cuvinte', { st: 'ExtraBold', sz: 13, c: '#2f7a39' }));
  c.appendChild(T('Ce cuvânt lipsește?', { st: 'ExtraBold', sz: 15 }));
  const bank = F('Word Bank', 'HORIZONTAL', { gap: 10 }); bank.layoutWrap = 'WRAP'; bank.counterAxisSpacing = 10; add(c, bank, true);
  [['Păstorul', 'used'], ['lipsă', ''], ['frică', ''], ['Împăratul', ''], ['nimic', '']].forEach(([w, st]) => { const ch = F('Word · ' + w, 'HORIZONTAL', { fill: st === 'used' ? 'soft' : 'paper', r: 18, px: 18, py: 12 }); if (st !== 'used') hairline(ch); ch.appendChild(T(w, { f: 'Baloo 2', st: 'ExtraBold', sz: 20, c: st === 'used' ? 'muted' : 'ink' })); if (st === 'used') ch.opacity = 0.5; bank.appendChild(ch); });
  // ce înseamnă
  const mean = F('Meaning', 'HORIZONTAL', { fill: 'violet-soft', r: 22, px: 14, py: 14, gap: 12 }); add(c, mean, true);
  mean.appendChild(artBox('Thumb', ILL.david, 64, 64, 16, [0, 0.45, 0.42]));
  const mt = F('Text', 'VERTICAL', { gap: 4 }); add(mean, mt, true); mt.appendChild(T('Ce înseamnă?', { st: 'ExtraBold', sz: 15 }));
  add(mt, T('Un păstor își duce oile la iarbă și la apă și le apără de pericole. David spune că așa are Dumnezeu grijă de el.', { st: 'SemiBold', sz: 13, wrap: true, lh: 145 }), true);
  // cum se învață, pe pași
  const how = F('How', 'VERTICAL', { gap: 10 }); add(c, how, true); how.appendChild(T('Cum îl înveți în 3 pași', { st: 'ExtraBold', sz: 15 }));
  [['Citește-l de câteva ori, cu voce tare.', true], ['Completează cuvintele care lipsesc.', false], ['Spune-l fără să te uiți. Primești stickerul versetului.', false]].forEach(([t, done], i) => {
    const r = F('How ' + (i + 1), 'HORIZONTAL', { gap: 10, align: 'CENTER' }); add(how, r, true);
    const n = box('Nr', done ? 'ink' : 'paper', 26, 13); if (!done) hairline(n); n.appendChild(done ? I(ic.check, 'paper', 13) : T(String(i + 1), { st: 'ExtraBold', sz: 12 })); r.appendChild(n);
    add(r, T(t, { st: 'SemiBold', sz: 14, wrap: true, lh: 140, c: done ? 'muted' : 'ink' }), true);
  });
  const rd = F('Read Passage', 'HORIZONTAL', { fill: 'paper', r: 22, px: 12, py: 12, gap: 12, align: 'CENTER' }); hairline(rd); add(c, rd, true);
  rd.appendChild(artBox('Thumb', ILL.david, 52, 52, 14, [0, 0.45, 0.42]));
  const rt = F('Text', 'VERTICAL', { gap: 2 }); add(rd, rt, true); rt.appendChild(T('Citește tot Psalmul 23', { st: 'ExtraBold', sz: 15 })); rt.appendChild(T('Pasajul din care vine versetul', { st: 'SemiBold', sz: 12, c: 'muted' }));
  rd.appendChild(I(ic.chev, 'muted', 20));
  return s;
}
function buildPassage() {
  const s = gmScreen(GM.passage, true); s.itemSpacing = -28;
  const hero = figma.createFrame(); hero.name = 'Hero'; hero.resize(390, 280); hero.clipsContent = true; s.appendChild(hero); hero.layoutSizingHorizontal = 'FILL';
  hero.appendChild(artBox('Story Art', ILL.david, 390, 280, 0, [0, 0.3, 0.72]));
  const tb = F('Top Bar', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); hero.appendChild(tb); tb.primaryAxisSizingMode = 'FIXED'; tb.resize(350, 44); tb.x = 20; tb.y = 54;
  tb.appendChild(roundBtn('Înapoi', ic.back, 'ink')); const rt = F('Right', 'HORIZONTAL', { gap: 8 }); tb.appendChild(rt); rt.appendChild(roundBtn('Mărime text', ic.text, 'ink'));
  const c = F('Content', 'VERTICAL', { fill: 'warm', px: 24, gap: 18 }); c.paddingTop = 26; c.paddingBottom = 40; c.topLeftRadius = c.topRightRadius = 28; s.appendChild(c); c.layoutSizingHorizontal = 'FILL';
  const tt = F('Title', 'VERTICAL', { gap: 4 }); add(c, tt, true); tt.appendChild(T('Psalmul 23', { f: 'Baloo 2', st: 'ExtraBold', sz: 34, lh: 100 })); add(tt, T('Un psalm scris de David, păstorul care a ajuns rege', { st: 'SemiBold', sz: 14, c: 'muted', wrap: true }), true);
  // ascultă pasajul
  const au = F('Listen Bar', 'HORIZONTAL', { fill: 'paper', r: 22, px: 10, py: 10, gap: 12, align: 'CENTER' }); hairline(au); add(c, au, true);
  const pl = box('Play', 'pink', 44, 22); pl.appendChild(I(ic.play, 'paper', 18, true)); au.appendChild(pl);
  const at = F('t', 'VERTICAL', { gap: 6 }); add(au, at, true); at.appendChild(T('Ascultă pasajul', { st: 'ExtraBold', sz: 14 })); const ab = progressBar(200, 0, 'pink'); at.appendChild(ab); ab.layoutSizingHorizontal = 'FILL';
  au.appendChild(T('2:40', { st: 'Bold', sz: 12, c: 'muted' }));
  const txt = F('Passage', 'VERTICAL', { gap: 12 }); add(c, txt, true);
  PSALM23.forEach((v, i) => {
    const row = F('Verse ' + (i + 1), 'HORIZONTAL', { gap: 10, px: i === 0 ? 12 : 0, py: i === 0 ? 10 : 0, r: 14, fill: i === 0 ? 'pink-soft' : null }); add(txt, row, true);
    row.appendChild(T(String(i + 1), { f: 'Baloo 2', st: 'ExtraBold', sz: 15, c: 'pink-text' }));
    const vt = F('t', 'VERTICAL', { gap: 4 }); add(row, vt, true);
    add(vt, T(v, { sz: 19, wrap: true, lh: 160, st: i === 0 ? 'SemiBold' : 'Regular' }), true);
    if (i === 0) vt.appendChild(T('Versetul săptămânii', { st: 'ExtraBold', sz: 12, c: 'pink-text' }));
  });
  // cuvinte mai grele, explicate
  const gl = F('Glossary', 'VERTICAL', { fill: 'paper', r: 22, px: 16, py: 14, gap: 10 }); hairline(gl); add(c, gl, true);
  gl.appendChild(T('Cuvinte de știut', { f: 'Baloo 2', st: 'ExtraBold', sz: 19 }));
  [['Pășuni', 'locuri cu iarbă, unde mănâncă oile'], ['Toiag', 'bățul lung cu care păstorul își conduce oile'], ['Îndurare', 'bunătatea lui Dumnezeu, chiar când greșim']].forEach(([w, d]) => { const r = F('Word', 'VERTICAL', { gap: 1 }); add(gl, r, true); r.appendChild(T(w, { st: 'ExtraBold', sz: 15 })); add(r, T(d, { st: 'SemiBold', sz: 14, c: 'muted', wrap: true }), true); });
  // gândește-te
  const talk = F('Think', 'VERTICAL', { gap: 10 }); add(c, talk, true);
  talk.appendChild(T('Gândește-te', { f: 'Baloo 2', st: 'ExtraBold', sz: 20 }));
  ['Ce face un păstor pentru oile lui?', 'Cum are Dumnezeu grijă de tine?', 'Ce îți amintește versetul 4 când ți-e frică?'].forEach((q, i) => {
    const r = F('Question', 'HORIZONTAL', { gap: 10 }); add(talk, r, true); r.appendChild(T(String(i + 1) + '.', { st: 'ExtraBold', sz: 15, c: 'violetD' })); add(r, T(q, { st: 'SemiBold', sz: 15, wrap: true, lh: 145 }), true);
  });
  btnP(c, 'Am citit pasajul');
  add(c, T('Traducerea Dumitru Cornilescu', { st: 'SemiBold', sz: 12, c: 'muted', center: true }), true);
  return s;
}
function buildStoryPick() {
  const s = gmScreen(GM.pick, true); const c = body(s, 22, false); c.paddingTop = 58;
  topBar(c, '');
  pageTitle(c, 'Știi povestea?', 'Alege o poveste. Termină jocul și primești stickerul ei.');
  const st = F('Stats', 'HORIZONTAL', { gap: 10 }); add(c, st, true); statTile(st, '2 / 6', 'povești terminate', 'pink'); statTile(st, '13', 'stele adunate', 'yellow'); statTile(st, '2', 'stickere', 'violet');
  const g = F('Grid', 'HORIZONTAL', { gap: 12 }); g.layoutWrap = 'WRAP'; g.counterAxisSpacing = 20; add(c, g, true);
  const got = { david: 5, daniel: 3, furtuna: 0, samuel: 5, painile: 0, zacheu: 0 };
  Object.keys(ILL).forEach(k => {
    const ill = ILL[k]; const card = F('Story Quiz · ' + ill.title, 'VERTICAL', { gap: 8 }); g.appendChild(card); card.counterAxisSizingMode = 'FIXED'; card.resize(169, 10); card.primaryAxisSizingMode = 'AUTO';
    const a = artBox('Art', ill, 169, 169, 22); card.appendChild(a);
    if (got[k] === 5) { const sk = sticker(ill.title, ill, 46, 8); card.appendChild(sk); sk.layoutPositioning = 'ABSOLUTE'; sk.x = 118; sk.y = 118; }
    add(card, T(ill.title, { st: 'ExtraBold', sz: 15, wrap: true, lh: 125 }), true);
    const meta = F('Meta', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(card, meta, true);
    meta.appendChild(got[k] ? starRow(got[k], 5, 13) : T('Nejucată', { st: 'Bold', sz: 12, c: 'muted' }));
    meta.appendChild(T(got[k] === 5 ? 'Gata' : got[k] ? 'Continuă' : 'Joacă', { st: 'ExtraBold', sz: 12, c: got[k] === 5 ? '#2f7a39' : 'pink-text' }));
  });
  return s;
}
function buildGuessGame() {
  const s = gmScreen(GM.guess, false); s.paddingLeft = s.paddingRight = 20; s.paddingTop = 54; s.paddingBottom = 30; s.itemSpacing = 16;
  const tb = F('Top Bar', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(s, tb, true);
  const x = box('Închide', 'paper', 44, 22); hairline(x); x.appendChild(I(ic.x, 'ink', 20)); tb.appendChild(x);
  const pr = F('Progress', 'VERTICAL', { gap: 4, align: 'CENTER' }); tb.appendChild(pr); pr.appendChild(T('Detaliul 2 din 6', { st: 'ExtraBold', sz: 14 })); pr.appendChild(progressBar(120, 2 / 6, 'cyanD'));
  const sc = F('Score', 'HORIZONTAL', { fill: 'paper', r: 16, px: 10, py: 6, gap: 4, align: 'CENTER' }); hairline(sc); tb.appendChild(sc); sc.appendChild(I(ic.star, 'yellow', 16, true)); sc.appendChild(T('1', { st: 'ExtraBold', sz: 14 }));
  add(s, T('Din ce poveste e acest detaliu?', { f: 'Baloo 2', st: 'ExtraBold', sz: 26, wrap: true, lh: 105 }), true);
  const wrap = figma.createFrame(); wrap.name = 'Detail'; wrap.resize(350, 270); wrap.fills = []; wrap.clipsContent = false; s.appendChild(wrap); wrap.layoutSizingHorizontal = 'FILL';
  wrap.appendChild(artBox('Art', ILL.daniel, 350, 270, 26, ILL.daniel.detail));
  const zoom = F('Zoom', 'HORIZONTAL', { fill: 'paper', r: 16, px: 10, py: 6, gap: 6, align: 'CENTER' }); wrap.appendChild(zoom); zoom.x = 12; zoom.y = 12; zoom.appendChild(I(ic.search, 'ink', 14)); zoom.appendChild(T('Mărit de 3 ori', { st: 'Bold', sz: 12 }));
  const opts = F('Options', 'VERTICAL', { gap: 10 }); add(s, opts, true);
  [ILL.david, ILL.daniel, ILL.furtuna].forEach(ill => {
    const r = F('Option · ' + ill.title, 'HORIZONTAL', { fill: 'paper', r: 20, px: 10, py: 10, gap: 12, align: 'CENTER' }); hairline(r); add(opts, r, true);
    r.appendChild(artBox('Thumb', ill, 48, 48, 14, ill.face)); add(r, T(ill.title, { st: 'ExtraBold', sz: 16, wrap: true }), true);
  });
  const hint = F('Hint Button', 'HORIZONTAL', { gap: 6, align: 'CENTER', justify: 'CENTER' }); add(s, hint, true); hint.appendChild(I(icE.bulb, 'yellowD', 16)); hint.appendChild(T('Arată mai mult din imagine', { st: 'ExtraBold', sz: 14, c: 'yellowD' }));
  return s;
}
function buildMemoryGame() {
  const s = gmScreen(GM.memo, false); s.paddingLeft = s.paddingRight = 20; s.paddingTop = 54; s.paddingBottom = 30; s.itemSpacing = 14;
  const tb = F('Top Bar', 'HORIZONTAL', { justify: 'SPACE_BETWEEN', align: 'CENTER' }); add(s, tb, true);
  const x = box('Închide', 'paper', 44, 22); hairline(x); x.appendChild(I(ic.x, 'ink', 20)); tb.appendChild(x);
  const tt = F('Title', 'VERTICAL', { align: 'CENTER' }); tb.appendChild(tt); tt.appendChild(T('Memorie', { st: 'ExtraBold', sz: 15 })); tt.appendChild(T('Găsește perechile', { st: 'SemiBold', sz: 12, c: 'muted' }));
  const re = box('Reîncepe', 'paper', 44, 22); hairline(re); re.appendChild(I('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>', 'ink', 20)); tb.appendChild(re);
  // perechile găsite, ca mici stickere; cele rămase sunt locuri goale
  const tr = F('Pairs Tracker', 'HORIZONTAL', { fill: 'paper', r: 22, px: 14, py: 12, gap: 12, align: 'CENTER', stroke: 'border', sw: 1 }); add(s, tr, true);
  const tx = F('Text', 'VERTICAL', { gap: 2 }); add(tr, tx, true); tx.appendChild(T('2 din 6 perechi', { f: 'Baloo 2', st: 'ExtraBold', sz: 18, lh: 110 })); tx.appendChild(T('9 încercări · 1:24', { st: 'SemiBold', sz: 12, c: 'muted' }));
  const slots = F('Slots', 'HORIZONTAL', { gap: 6, align: 'CENTER' }); tr.appendChild(slots);
  [ILL.david, ILL.furtuna, null, null, null, null].forEach((ill, i) => { if (ill) { slots.appendChild(sticker(ill.title, ill, 30, i ? 6 : -6)); return; } const e = figma.createEllipse(); e.name = 'Empty'; e.resize(30, 30); e.fills = [P('soft')]; e.strokes = [P('border')]; e.strokeWeight = 1.5; e.dashPattern = [3, 3]; slots.appendChild(e); });
  const grid = F('Board', 'HORIZONTAL', { gap: 10 }); grid.layoutWrap = 'WRAP'; grid.counterAxisSpacing = 10; add(s, grid, true);
  const order = ['david', null, 'furtuna', null, 'daniel', null, null, 'daniel', 'david', null, 'furtuna', null];
  const found = { david: true, furtuna: true }; const short = { david: 'David', furtuna: 'Furtuna', daniel: 'Daniel' };
  order.forEach((k, i) => {
    const w = 110, h = 124;
    if (!k) {
      const b = figma.createFrame(); b.name = 'Card ' + (i + 1); b.resize(w, h); b.cornerRadius = 18; b.fills = [gradPaint(HEX.violet, HEX.violetD)]; b.clipsContent = true;
      const inner = figma.createRectangle(); inner.resize(w - 14, h - 14); inner.x = 7; inner.y = 7; inner.cornerRadius = 13; inner.fills = []; inner.strokes = [{ type: 'SOLID', color: WHITE, opacity: 0.4 }]; inner.strokeWeight = 1.5; inner.dashPattern = [4, 4]; b.appendChild(inner);
      const m = figma.createEllipse(); m.resize(44, 44); m.fills = [{ type: 'SOLID', color: WHITE, opacity: 0.18 }]; b.appendChild(m); m.x = (w - 44) / 2; m.y = (h - 44) / 2;
      const q = T('?', { f: 'Baloo 2', st: 'ExtraBold', sz: 26, c: 'paper', lh: 100 }); b.appendChild(q); q.x = (w - q.width) / 2; q.y = (h - q.height) / 2;
      grid.appendChild(b); return;
    }
    const f = F('Card ' + (i + 1) + ' · ' + short[k], 'VERTICAL', { fill: 'paper', r: 18, px: 6, py: 6, gap: 4, align: 'CENTER' }); f.primaryAxisSizingMode = 'FIXED'; f.counterAxisSizingMode = 'FIXED'; f.resize(w, h); f.clipsContent = true;
    const im = artBox('Art', ILL[k], w - 12, h - 12 - 22, 13, ILL[k].face); f.appendChild(im);
    f.appendChild(T(short[k], { st: 'ExtraBold', sz: 12, c: found[k] ? '#2f7a39' : 'ink' }));
    f.strokes = [P(found[k] ? HEX.success : 'pink')]; f.strokeWeight = found[k] ? 2 : 3; f.strokeAlign = 'INSIDE';
    if (found[k]) { im.opacity = 0.6; const ok = box('Found', HEX.success, 24, 12); ok.appendChild(I(ic.check, 'paper', 14)); f.appendChild(ok); ok.layoutPositioning = 'ABSOLUTE'; ok.x = w - 34; ok.y = 10; }
    grid.appendChild(f);
  });
  const fb = F('Match Feedback', 'HORIZONTAL', { fill: '#e9f6ea', r: 22, px: 12, py: 12, gap: 12, align: 'CENTER' }); add(s, fb, true);
  fb.appendChild(sticker(ILL.daniel.title, ILL.daniel, 48, -6));
  const ft = F('t', 'VERTICAL', { gap: 2 }); add(fb, ft, true); ft.appendChild(T('Ai găsit perechea: Daniel', { st: 'ExtraBold', sz: 14, c: '#2f7a39' })); add(ft, T('Dumnezeu a închis gura leilor, iar Daniel a fost în siguranță.', { st: 'SemiBold', sz: 13, wrap: true, lh: 140 }), true);
  return s;
}
function buildStickers() {
  const s = gmScreen(GM.stickers, true); const c = body(s, 22, false); c.paddingTop = 58;
  topBar(c, '');
  pageTitle(c, 'Colecția ta', 'Stickere din povești, jocuri, versete și atelier.');
  const pr = F('Progress', 'VERTICAL', { gap: 8 }); add(c, pr, true);
  const ph = F('Head', 'HORIZONTAL', { justify: 'SPACE_BETWEEN' }); add(pr, ph, true); ph.appendChild(T('4 din 12 stickere', { st: 'ExtraBold', sz: 15 })); ph.appendChild(T('Încă 8 de găsit', { st: 'Bold', sz: 13, c: 'muted' }));
  const b = progressBar(350, 4 / 12, 'yellow'); add(pr, b, true);
  const nw = F('Newest', 'HORIZONTAL', { fill: 'yellow-soft', r: 22, px: 16, py: 16, gap: 16, align: 'CENTER' }); add(c, nw, true);
  nw.appendChild(sticker('Micul păstor', ILL.david, 88, -6));
  const nt = F('t', 'VERTICAL', { gap: 4 }); add(nw, nt, true); nt.appendChild(T('Cel mai nou', { st: 'Bold', sz: 12, c: 'yellowD' })); nt.appendChild(T('Micul păstor', { f: 'Baloo 2', st: 'ExtraBold', sz: 22, lh: 105 })); add(nt, T('Din quiz-ul poveștii „David și uriașul Goliat”, azi.', { st: 'SemiBold', sz: 13, wrap: true, lh: 140 }), true);
  // [sticker, nume, câștigat, rotire, cum se câștigă]
  const groups = [
    ['Povești', 'Câte unul pentru fiecare quiz terminat.', [[ILL.david, 'Micul păstor', true, -6], [ILL.furtuna, 'Liniștea din furtună', true, 4], [ILL.daniel, 'Prietenul leilor', false, 0, 'Termină quiz-ul despre Daniel'], [ILL.samuel, 'Glasul din noapte', false, 0, 'Termină quiz-ul despre Samuel'], [ILL.painile, 'Cinci pâini', false, 0, 'Termină quiz-ul despre pâini'], [ILL.zacheu, 'Zacheu din copac', false, 0, 'Termină quiz-ul despre Zacheu']]],
    ['Jocuri', 'Pentru memorie și „Ce poveste e asta?”.', [[ILL.daniel, 'Ochi de vultur', true, -3], [ILL.painile, 'Memorie bună', true, 7]]],
    ['Versete', 'Pentru fiecare verset spus din memorie.', [[ILL.david, 'Psalmul 23', false, 0, 'Spune versetul din memorie'], [ILL.samuel, 'Vorbește, Doamne', false, 0, 'Versetul de săptămâna viitoare']]],
  ];
  const item = (grid, stk, n, earned, hint) => {
    const it = F('Item', 'VERTICAL', { gap: 6, align: 'CENTER' }); grid.appendChild(it); it.counterAxisSizingMode = 'FIXED'; it.resize(104, 10); it.primaryAxisSizingMode = 'AUTO';
    it.appendChild(stk);
    add(it, T(n, { st: earned ? 'ExtraBold' : 'Bold', sz: 12, c: earned ? 'ink' : 'muted', center: true, wrap: true }), true);
    if (!earned && hint) add(it, T(hint, { st: 'SemiBold', sz: 11, c: 'muted', center: true, wrap: true, lh: 130 }), true);
  };
  groups.forEach(([title, sub, items]) => {
    const h = F('Group Head', 'VERTICAL', { gap: 2 }); add(c, h, true); h.appendChild(T(title, { f: 'Baloo 2', st: 'Bold', sz: 21 })); h.appendChild(T(sub, { st: 'SemiBold', sz: 13, c: 'muted' }));
    const grid = F('Grid', 'HORIZONTAL', { gap: 14 }); grid.layoutWrap = 'WRAP'; grid.counterAxisSpacing = 18; add(c, grid, true);
    items.forEach(([ill, n, earned, rot, hint]) => item(grid, sticker(n, ill, 88, earned ? rot : 0, !earned), n, earned, hint));
  });
  // atelierul: stickerul e lucrul manual; cu o poză adăugată de părinte, devine creația copilului
  const h = F('Group Head', 'VERTICAL', { gap: 2 }); add(c, h, true); h.appendChild(T('Atelier', { f: 'Baloo 2', st: 'Bold', sz: 21 })); add(h, T('Pentru fiecare lucru manual terminat. Cu o poză a creației, stickerul devine chiar creația ta.', { st: 'SemiBold', sz: 13, c: 'muted', wrap: true, lh: 140 }), true);
  const grid = F('Grid', 'HORIZONTAL', { gap: 14 }); grid.layoutWrap = 'WRAP'; grid.counterAxisSpacing = 18; add(c, grid, true);
  item(grid, stickerCraft('Constructorul arcei', 88, 0, true), 'Constructorul arcei', false, 'Termină atelierul Arca din cutie');
  item(grid, stickerCraft('Coroana regelui', 88, 0, true), 'Coroana regelui', false, 'Atelierul din episodul 2');
  return s;
}

async function addGameEntries() {
  const out = [];
  for (const name of ['Home', '05 Home · CTA după login']) {
    const h = frameByName(name); const c = h && h.children.find(k => k.name === 'Content'); if (!c) continue;
    const old = c.findOne(n => n.name === 'Games Banner'); const g = c.findOne(n => n.name === 'Explore Grid');
    const idx = old ? c.children.indexOf(old) : g ? c.children.indexOf(g) + 1 : 6; if (old) old.remove();
    const b = F('Games Banner', 'HORIZONTAL', { fill: 'paper', r: 24, px: 14, py: 14, gap: 14, align: 'CENTER' }); hairline(b); c.insertChild(idx, b); b.layoutSizingHorizontal = 'FILL';
    const st = F('Stickers', 'HORIZONTAL', { gap: -16, align: 'CENTER' }); b.appendChild(st); [[ILL.david, -8], [ILL.daniel, 6]].forEach(([ill, r]) => st.appendChild(sticker(ill.title, ill, 54, r)));
    const t = F('t', 'VERTICAL', { gap: 2 }); b.appendChild(t); t.layoutGrow = 1; t.appendChild(T('Jocuri biblice', { f: 'Baloo 2', st: 'ExtraBold', sz: 19 })); t.appendChild(T('Quiz, memorie și versete din povești', { st: 'SemiBold', sz: 12, c: 'muted' }));
    b.appendChild(I(ic.chev, 'muted', 20)); out.push(name);
  }
  const fin = frameByName('Carte · Final'); const acts = fin && fin.findOne(n => n.name === 'Actions');
  if (acts && !acts.findOne(n => n.name === 'Story Quiz')) { const b = pillBtn('Story Quiz', 'Joacă jocul poveștii', icE.puzzle, 'pink-soft', 'pink-text'); acts.insertChild(0, b); b.layoutSizingHorizontal = 'FILL'; out.push('finalul cărții'); }
  report.push('   intrări în jocuri: ' + (out.join(', ') || 'existau deja'));
}
/** Ecranul „Atelier · Gata!” din episod, refăcut cu stickerul atelierului (fără să refacem tot episodul). */
async function refreshCraftDone() {
  if (!frameByName(EP.done)) { report.push('   episodul nu e construit; rulează modul „episode”'); return; }
  for (const [name, build] of [[EP.craft, buildCraftDetail], [EP.done, buildCraftDone]]) {
    const old = frameByName(name); if (!old) continue;
    const p = old.parent, i = p.children.indexOf(old), x = old.x, y = old.y; const n = build(); p.insertChild(i, n); n.x = x; n.y = y; old.remove();
  }
  report.push('   Atelier: lista „Ai nevoie de” reparată; finalul dă stickerul atelierului');
}
async function buildGameScreens() {
  if (typeof ASSETS === 'undefined' || !ASSETS['ill/david-si-goliat']) throw new Error('lipsesc ilustrațiile: rulează tools/build.py');
  let sec = figma.currentPage.children.find(n => n.type === 'SECTION' && n.name === GM_SEC);
  if (sec) for (const k of sec.children.slice()) k.remove();
  else { const secs = figma.currentPage.children.filter(n => n.type === 'SECTION'); const bottom = Math.max(...secs.map(n => n.y + n.height)); sec = figma.createSection(); sec.name = GM_SEC; sec.x = 360; sec.y = bottom + 320; sec.fills = [{ type: 'SOLID', color: hx('#f3f1ec') }]; }
  const frames = [buildGamesHub(), buildStoryPick(), quizQ(GM.q, ''), quizQ(GM.wrong, 'wrong'), quizQ(GM.right, 'right'), buildQuizDone(), buildGuessGame(), buildMemoryGame(), buildVerseGame(), buildPassage(), buildStickers()];
  let x = 80, h = 0; for (const f of frames) { sec.appendChild(f); f.x = x; f.y = 160; x += 470; h = Math.max(h, f.height); }
  sec.resizeWithoutConstraints(x, h + 240);
  report.push('   ' + frames.length + ' ecrane în „' + GM_SEC + '”, cu ilustrațiile reale');
}
async function linkGames() {
  if (!frameByName(GM.hub)) return;
  for (const h of ['Home', '05 Home · CTA după login']) await link(h, byName('Games Banner'), GM.hub);
  await link('Carte · Final', byName('Story Quiz'), GM.q);
  await link(GM.hub, byName('Game · Quiz'), GM.pick);
  await link(GM.hub, byName('Game · Guess'), GM.guess);
  await link(GM.hub, byName('Game · Memory'), GM.memo);
  await link(GM.hub, byName('Stickere'), GM.stickers);
  await link(GM.hub, byName('Collection'), GM.stickers);
  await link(GM.hub, 'Vezi toate', GM.stickers);
  await link(GM.hub, byName('Learn Verse'), GM.verse);
  if (frameByName('Atelier · Arca din cutie')) await link(GM.hub, byName('Craft Progress'), 'Atelier · Arca din cutie');
  if (frameByName('Atelier')) await link(GM.hub, 'Toate', 'Atelier');
  await link(GM.hub, byName('Read Passage'), GM.passage);
  await link(GM.verse, byName('Read Passage'), GM.passage);
  await link(GM.passage, 'Am citit pasajul', GM.hub);
  await link(GM.hub, byName('Continue Game'), GM.q);
  await link(GM.pick, byName('Story Quiz · David și uriașul Goliat'), GM.q);
  await link(GM.q, byName('Answer · O sabie și un scut'), GM.wrong);
  await link(GM.q, byName('Answer · Armura regelui Saul'), GM.wrong);
  await link(GM.q, byName('Answer · O praștie și cinci pietre'), GM.right);
  await link(GM.wrong, byName('Answer · O praștie și cinci pietre'), GM.right);
  await link(GM.right, 'Următoarea întrebare', GM.end);
  for (const n of [GM.q, GM.wrong, GM.right, GM.guess, GM.memo, GM.verse]) await link(n, byName('Închide'), GM.hub);
  await link(GM.end, 'Pune-l în colecție', GM.stickers);
  await link(GM.end, 'Alt joc', GM.hub);
}

// ---------- main ----------
async function main() {
  const page = figma.root.children.find(p => p.name === PAGE_NAME);
  if (!page) { figma.closePlugin('Nu găsesc pagina „' + PAGE_NAME + '”. Rulează pluginul în fișierul Eldad Kids App.'); return; }
  await figma.setCurrentPageAsync(page);
  [LOGO, BP, BS, IN, SET, SONG, MP] = await Promise.all([ID.logo, ID.bp, ID.bs, ID.input, ID.tabs, ID.song, ID.mini].map(id => figma.getNodeByIdAsync(id)));
  if (!BP || !IN || !SET || !LOGO) { figma.closePlugin('Lipsesc componentele de bază. Rulează pluginul în fișierul Eldad Kids App.'); return; }
  for (const k in VAR_IDS) V[k] = await figma.variables.getVariableByIdAsync(VAR_IDS[k]);
  BORDER = (await figma.variables.getLocalVariablesAsync('COLOR')).find(v => v.name === 'border') || null;
  for (const [f, s] of [['Nunito', 'Regular'], ['Nunito', 'SemiBold'], ['Nunito', 'Bold'], ['Nunito', 'ExtraBold'], ['Baloo 2', 'Bold'], ['Baloo 2', 'ExtraBold']]) await figma.loadFontAsync({ family: f, style: s });
  // fonturile instanțelor clonate
  K.bp = propKey(BP, 'Etichetă'); K.bs = propKey(BS, 'Etichetă'); K.iL = propKey(IN, 'Etichetă'); K.iT = propKey(IN, 'Text'); K.iE = propKey(IN, 'Ochi');

  if (MODE === 'build') {
    await step('Contrast (buton 19px, tab activ, texte pe roz, cerc succes)', fixContrast);
    await step('Banner comunitate cu X', homeBannerClose);
    await step('Povești – pagină completă', () => replace(ID.povesti, buildPovesti));
    await step('Desene – pagină completă', () => replace(ID.desene, buildDesene));
    await step('Poveste · Detaliu – text complet', () => replace(ID.story, buildStory));
    await step('Shop Kids – 8 produse + stoc epuizat', () => replace(ID.shop, buildShop));
    await step('Eveniment · Detaliu – complet', () => replace(ID.evDetail, buildEventDetail));
    await step('Onboarding 2', () => onboarding('Onboarding 2 · Povești', 1, 'Povești de citit și de ascultat', 'Povești biblice pe înțelesul copiilor, cu întrebări pentru discuția în familie.', [['yellow', 'book', 84, -8], ['violet', 'heart', 104, 0], ['cyan', 'headph', 84, 8]]));
    await step('Onboarding 3', () => onboarding('Onboarding 3 · Comunitate', 2, 'O comunitate pentru părinți', 'Resurse pentru acasă, evenimente și tabere, într-un grup WhatsApp doar pentru părinți.', [['pink', 'users', 84, -8], ['violet', 'cal', 104, 0], ['yellow', 'star', 84, 8]]));
    await step('Login · eroare', loginError);
    await step('Register · erori', registerErrors);
    await step('Resetare parolă', forgotPassword);
    await step('Link trimis', linkSent);
    await step('Home · se încarcă', homeLoading);
    await step('Căutare', searchScreen);
    await step('Shop · eroare', shopError);
    await step('Cont · Ieși din cont', logoutDialog);
    await step('Favorite · gol', favorites);
    await step('Înscriere confirmată', enrollConfirmed);
    await step('Despre', aboutScreen);
    await step('Aranjare pe canvas', arrange);
  } else if (MODE === 'fix') {
    await step('Bara „Ascultă povestea” (Poveste · Detaliu)', fixAudioBar);
    await step('Eticheta COMPONENTE mutată mai sus', fixComponentsLabel);
    await step('Favorite: text fără emoji', fixFavoritesCopy);
    await step('Onboarding 2–3: logo la aceeași mărime ca Welcome', fixOnboardingLogos);
    await step('Acasă: salut fără repetiție („Bună dimineața, Daniel 👋”)', fixGreeting);
    await step('Titlurile de rând mutate deasupra numelor de ecran', fixRowLabels);
  } else if (MODE === 'kid') {
    await step('Ecranele Modului copil (setare, acasă, părinte, pauză)', buildKidScreens);
    await step('Cont: rândul „Modul copil”', addKidRowToCont);
    await step('Coperțile reale', applyCovers);
    await step('Bare de jos fixe la derulare', fixedBars);
    await step('Legături de prototip (cu Modul copil)', buildPrototype);
  } else if (MODE === 'games') {
    await step('Jocuri biblice: 10 ecrane (stil carte ilustrată)', buildGameScreens);
    await step('Intrări: cardul de pe Acasă și „Joacă jocul poveștii”', addGameEntries);
    await step('Atelierul dă sticker (ecranul de final din episod)', refreshCraftDone);
    await step('Coperțile reale', applyCovers);
    await step('Bare de jos fixe la derulare', fixedBars);
    await step('Legături de prototip (cu jocurile)', buildPrototype);
  } else if (MODE === 'episode') {
    await step('Episodul de probă: pagina, atelierul, jocul, trimiterea creației', buildEpisodeScreens);
    await step('Bare de jos fixe la derulare', fixedBars);
    await step('Legături de prototip (cu episodul)', buildPrototype);
  } else if (MODE === 'viewport') {
    await step('Ecranele la 390 × ' + VH + ' (20:9)', migrateViewport);
    await step('Cartea refăcută la noua înălțime', buildBookMode);
    await step('Coperțile reale', applyCovers);
    await step('Ilustrația pe toate paginile', bookArtSync);
    await step('Animația de dat pagina', buildPageTurns);
    await step('Legături de prototip', buildPrototype);
  } else if (MODE === 'book') {
    await step('Mod carte: copertă, 7 pagini, final', buildBookMode);
    await step('Coperțile reale', applyCovers);
    await step('Ilustrația pe toate paginile', bookArtSync);
    await step('Animația de dat pagina (cadre Smart Animate)', buildPageTurns);
    await step('Legături de prototip (cu modul carte și animația)', buildPrototype);
  } else if (MODE === 'a11y') {
    await step('Ținte de atingere de minim 44 px', enlargeTargets);
    await step('Verificare finală (nu modifică nimic)', runAudit);
  } else if (MODE === 'rename') {
    await step('Daniel Bran și „Ce minunat e Dumnezeu” în tot fișierul', renameEverywhere);
    await step('Coperțile reale (pentru noul cântec)', applyCovers);
    await step('Verificare finală (nu modifică nimic)', runAudit);
  } else if (MODE === 'audit') {
    await step('Verificare finală (nu modifică nimic)', runAudit);
  } else if (MODE === 'waitlist') {
    await step('Eveniment plin și listă de așteptare', buildFullEventScreens);
    await step('Secțiuni potrivite după ecrane', fitSections);
    await step('Coperțile reale', applyCovers);
    await step('Bare de jos fixe la derulare', fixedBars);
    await step('Legături de prototip', buildPrototype);
  } else if (MODE === 'offline') {
    await step('Starea fără internet: Home · offline și Fără internet', buildOfflineScreens);
    await step('Secțiuni potrivite după ecrane', fitSections);
    await step('Coperțile reale', applyCovers);
    await step('Legături de prototip', buildPrototype);
  } else if (MODE === 'small3') {
    await step('Ecrane mici, lotul 3 (polish)', replaceSmall3);
    await step('Secțiuni potrivite după ecrane', fitSections);
    await step('Coperțile reale', applyCovers);
    await step('Bare de jos fixe la derulare', fixedBars);
    await step('Legături de prototip', buildPrototype);
  } else if (MODE === 'small2') {
    await step('Ecranele din Cont refăcute (polish)', replaceAccountScreens);
    await step('Secțiuni potrivite după ecrane', fitSections);
    await step('Coperțile reale', applyCovers);
    await step('Bare de jos fixe la derulare', fixedBars);
    await step('Legături de prototip', buildPrototype);
  } else if (MODE === 'small1') {
    await step('Ecrane mici, lotul 1 (polish)', replaceSmall1);
    await step('Secțiuni potrivite după ecrane', fitSections);
    await step('Bare de jos fixe la derulare', fixedBars);
    await step('Legături de prototip', buildPrototype);
  } else if (MODE === 'kid3') {
    await step('Modul copil refăcut (polish)', replaceKidScreens);
    await step('Secțiuni potrivite după ecrane', fitSections);
    await step('Coperțile reale', applyCovers);
    await step('Bare de jos fixe la derulare', fixedBars);
    await step('Legături de prototip', buildPrototype);
  } else if (MODE === 'shop2') {
    await step('Shop Kids, Evenimente, Eveniment · Detaliu refăcute (polish)', replaceShopEvents);
    await step('Secțiuni potrivite după ecrane', fitSections);
    await step('Coperțile reale', applyCovers);
    await step('Bare de jos fixe la derulare', fixedBars);
    await step('Legături de prototip', buildPrototype);
  } else if (MODE === 'auth2') {
    await step('Welcome, Onboarding, Login, Register refăcute (polish)', replaceAuthScreens);
    await step('Secțiuni potrivite după ecrane', fitSections);
    await step('Legături de prototip', buildPrototype);
  } else if (MODE === 'account2') {
    await step('Cont refăcut (polish)', replaceCont);
    await step('Secțiuni potrivite după ecrane', fitSections);
    await step('Bare de jos fixe la derulare', fixedBars);
    await step('Legături de prototip', buildPrototype);
  } else if (MODE === 'video2') {
    await step('Video + Player video refăcute (polish)', replaceVideoScreens);
    await step('Secțiuni potrivite după ecrane', fitSections);
    await step('Coperțile reale', applyCovers);
    await step('Bare de jos fixe la derulare', fixedBars);
    await step('Legături de prototip', buildPrototype);
  } else if (MODE === 'story') {
    await step('Poveste · Detaliu refăcut (polish)', replaceStory);
    await step('Secțiuni potrivite după ecrane', fitSections);
    await step('Coperțile reale', applyCovers);
    await step('Bare de jos fixe la derulare', fixedBars);
    await step('Legături de prototip', buildPrototype);
  } else if (MODE === 'stories') {
    await step('Povești refăcut (polish)', replacePovesti);
    await step('Secțiuni potrivite după ecrane', fitSections);
    await step('Coperțile reale', applyCovers);
    await step('Bare de jos fixe la derulare', fixedBars);
    await step('Legături de prototip', buildPrototype);
  } else if (MODE === 'music') {
    await step('Muzică refăcut + Player nou', replaceMuzica);
    await step('Secțiuni potrivite după ecrane', fitSections);
    await step('Coperțile reale', applyCovers);
    await step('Bare de jos fixe la derulare', fixedBars);
    await step('Legături de prototip (cu Player)', buildPrototype);
  } else if (MODE === 'home2') {
    if (!frameByName('Home · se încarcă') || !frameByName('05 Home · CTA după login') || frameByName('05 Home · CTA după login').findOne(n => n.name === 'Continue Listening') == null) await step('Variantele lui Acasă aliniate', alignHomeVariants);
    await step('Cercurile de pe dale, estompate', softenDeco);
    await step('Coperțile reale', applyCovers);
    await step('Legături de prototip', buildPrototype);
  } else if (MODE === 'home') {
    await step('Acasă refăcut (polish)', replaceHome);
    await step('Secțiuni potrivite după ecrane', fitSections);
    await step('Coperțile reale', applyCovers);
    await step('Bare de jos fixe la derulare', fixedBars);
    await step('Legături de prototip', buildPrototype);
  } else if (MODE === 'store') {
    await step('Pagina Store Pack pregătită', stReset);
    await step('Iconița aplicației: 3 variante + previzualizări', stIcons);
    await step('Ecran de pornire iOS / Android și feature graphic', stSplash);
    await step('Capturi App Store și Google Play', stShots);
    await step('Deschid pagina Store Pack', stShow);
  } else if (MODE === 'system') {
    await step('Variabile: nuanțe închise, succes, noapte, spațiere și raze', dsVariables);
    await step('Stiluri de text Eldad/…', dsTextStyles);
    await step('Copertă și principii', dsCover);
    await step('Culori (cu contrast)', dsColors);
    await step('Tipografie', dsType);
    await step('Spațiere și raze', dsSpacing);
    await step('Iconițe', dsIcons);
    await step('Componente cu stări: Button, Input, Chip, Toggle, Checkbox, Radio, Badge, Icon Button', dsComponents);
    await step('Componentele din aplicație, la un loc', dsAppComponents);
    await step('Aranjare pe pagină', dsLayout);
  } else if (MODE === 'playlists') {
    await step('Ecranele: Playlist, Temporizator de somn, Descărcările mele', buildPlaylistScreens);
    await step('Playlisturile pe Acasă și în Muzică, rândul din Cont', addPlaylistsToScreens);
    await step('Cardurile de playlist la înălțimea corectă', repairPlaylistRows);
    await step('Coperțile reale', applyCovers);
    await step('Bare de jos fixe la derulare', fixedBars);
    await step('Legături de prototip (cu playlisturi)', buildPrototype);
  } else if (MODE === 'account') {
    await step('Ecranele din Cont: Siguranță, Înscrieri, Notificări, Setări, Profil', buildAccountScreens);
    await step('Cont: rândul „Setări” și profilul apăsabil', addSettingsRowToCont);
    await step('Bare de jos fixe la derulare', fixedBars);
    await step('Legături de prototip (cu ecranele din Cont)', buildPrototype);
  } else if (MODE === 'kid2') {
    await step('Player: butonul de jos arată pauză', fixPlayerPauseIcon);
    await step('Nota Video fără emoji (săgeată)', fixArrowGlyph);
    await step('Ecranele copilului: Ascultă, Privește, Citește, Video', buildKidContent);
    await step('Coperțile reale', applyCovers);
    await step('Bare de jos fixe la derulare', fixedBars);
    await step('Legături de prototip (Modul copil complet)', buildPrototype);
  } else if (MODE === 'polish') {
    await step('Player: butonul de jos arată pauză', fixPlayerPauseIcon);
    await step('Nota Video fără emoji (săgeată)', fixArrowGlyph);
  } else if (MODE === 'video') {
    await step('Tabul „Desene” devine „Video”', renameTabToVideo);
    await step('Ecranele Video și Player video', buildVideoScreens);
    await step('Acasă: dala și caruselul Video', updateHomeForVideo);
    await step('Coperțile reale (inclusiv cele 4 videoclipuri)', applyCovers);
    await step('Bare de jos fixe la derulare', fixedBars);
    await step('Legături de prototip (cu Video)', buildPrototype);
  } else if (MODE === 'prototype') {
    await step('Repar ecranul Acasă (decolorat)', repairHomeOpacity);
    await step('Spațiu mai mare între secțiuni', spaceSections);
    await step('Bare de jos fixe la derulare', fixedBars);
    await step('Legături de prototip între ecrane (tranziții push / estompare)', buildPrototype);
  } else if (MODE === 'sections') {
    await step('Rânduri transformate în secțiuni Figma', makeSections);
  } else if (MODE === 'covers') {
    await step('Coperți reale (cântece, povești, desene, eveniment, Shop)', applyCovers);
  }

  // raport pe canvas
  const old = figma.currentPage.findOne(n => n.name === 'Plugin report'); if (old) old.remove();
  const r = F('Plugin report', 'VERTICAL', { fill: 'paper', r: 20, px: 24, py: 20, gap: 6, stroke: 'border' });
  r.appendChild(T('Raport Eldad Kids App Builder', { f: 'Baloo 2', st: 'ExtraBold', sz: 22 }));
  report.forEach(l => r.appendChild(T(l, { st: 'SemiBold', sz: 14, c: l.startsWith('EROARE') ? 'pink-text' : 'ink' })));
  figma.currentPage.appendChild(r); r.x = -700; r.y = -1100;
  const fails = report.filter(l => l.startsWith('EROARE')).length;
  figma.viewport.scrollAndZoomIntoView([r]);
  figma.closePlugin(fails ? `Gata, cu ${fails} pași eșuați – vezi „Plugin report”.` : (MODE === 'build' ? 'Gata! Toate ecranele au fost construite.' : 'Gata! Modificările au fost aplicate.'));
}

main().catch(e => figma.closePlugin('Eroare: ' + (e && e.message ? e.message : String(e))));
