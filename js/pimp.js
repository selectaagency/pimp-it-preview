(function () {
'use strict';
/* =====================================================================
   PIMP IT — logique de la maquette
   ===================================================================== */
const { VB, GARMENTS, ZONES, PRINTS } = window.PIMP;

/* ---------------- catalogue (partagé avec la page shop) ---------------- */
const { PRODUCTS } = window.CATALOG;

const GARMENT_COLORS = [
  { hex:'#111112', name:'Noir' },
  { hex:'#FFFFFF', name:'Blanc' },
  { hex:'#B8B8B4', name:'Gris chiné' },
  { hex:'#D9D5C8', name:'Sable' }
];

/* Le stock réel de flex : mettre stock:false quand la couleur est épuisée.
   Seules les couleurs en stock sont sélectionnables. */
const FLEX_COLORS = [
  { hex:'#FFFFFF', name:'Blanc',  stock:true  },
  { hex:'#111112', name:'Noir',   stock:true  },
  { hex:'#C9CDD4', name:'Argent', stock:true  },
  { hex:'#D8B23C', name:'Or',     stock:false },
  { hex:'#B3202A', name:'Rouge',  stock:true  },
  { hex:'#2E4B8F', name:'Bleu',   stock:false }
];

const PRICE_BASE = { tee:34, hoodie:69, cap:29, tote:24 };
const SUPPORT_NAME = { tee:'T-shirt', hoodie:'Sweat', cap:'Casquette', tote:'Tote bag' };

/* ---------------- état ---------------- */
const state = {
  support: 'tee',
  garmentColor: '#111112',
  flexColor: '#FFFFFF',
  size: 'M',
  face: 'front',
  art: null,          // { kind:'preset'|'upload', key|img, widthPct, x, y, rot }
  uploadImg: null
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------------- shop ---------------- */
function renderShop(filter = 'all') {
  const list = PRODUCTS.filter((p) => filter === 'all' || p.cat === filter).slice(0, 8);
  $('#shopGrid').innerHTML = list.map((p) => window.CATALOG.cardHTML(p, { quick: false })).join('');
  window.PIMP.mountStaticGarments($('#shopGrid'));
}

/* sur l'accueil, cliquer une carte ouvre la fiche dans le shop */
$('#shopGrid').addEventListener('click', (e) => {
  const card = e.target.closest('.card');
  if (card) location.href = `shop.html?p=${card.dataset.ref}`;
});

/* ---------------- configurateur : rendu ---------------- */
const stage = $('#stage');
const garmentHost = $('#garmentHost');
const artEl = $('#art');
const artImg = $('#artImg');
const printZone = $('#printZone');

function zone() {
  return (ZONES[state.support] && ZONES[state.support][state.face]) || ZONES.tee.front;
}
function zonePct() {
  const z = zone();
  return { w: (z.w / VB.w) * 100, h: (z.h / VB.h) * 100, cx: ((z.x + z.w / 2) / VB.w) * 100, cy: ((z.y + z.h / 2) / VB.h) * 100 };
}

function drawGarment() {
  garmentHost.innerHTML = `<svg viewBox="0 0 ${VB.w} ${VB.h}" xmlns="http://www.w3.org/2000/svg">${GARMENTS[state.support](state.garmentColor)}</svg>`;
  const z = zone();
  printZone.style.left = (z.x / VB.w) * 100 + '%';
  printZone.style.top = (z.y / VB.h) * 100 + '%';
  printZone.style.width = (z.w / VB.w) * 100 + '%';
  printZone.style.height = (z.h / VB.h) * 100 + '%';
}

function drawArt() {
  if (!state.art) { artEl.classList.add('empty'); updateZoneReadout(); return; }
  artEl.classList.remove('empty');
  const a = state.art;
  artEl.style.left = a.x + '%';
  artEl.style.top = a.y + '%';
  artEl.style.width = a.widthPct + '%';
  artEl.style.transform = `translate(-50%,-50%) rotate(${a.rot}deg)`;
  if (a.kind === 'preset') {
    artEl.style.color = state.flexColor;
    artImg.removeAttribute('src');
    artImg.style.display = 'none';
    let holder = artEl.querySelector('.preset-svg');
    if (!holder) { holder = document.createElement('div'); holder.className = 'preset-svg'; artEl.insertBefore(holder, artImg); }
    holder.innerHTML = PRINTS[a.key];
    holder.style.display = 'block';
  } else {
    const holder = artEl.querySelector('.preset-svg');
    if (holder) holder.style.display = 'none';
    artImg.style.display = 'block';
  }
  updateZoneReadout();
}

function updateZoneReadout() {
  const zp = zonePct();
  const cm = state.art ? Math.round((state.art.widthPct / zp.w) * 30) : 0;
  $('#sizeLabel').textContent = state.art ? `${cm} cm` : '—';
}

function placeArtInZone() {
  if (!state.art) return;
  const zp = zonePct();
  state.art.x = zp.cx;
  state.art.y = zp.cy;
}

/* ---------------- configurateur : visuel ---------------- */
function setPreset(key) {
  const zp = zonePct();
  state.art = state.art && state.art.kind === 'preset' && state.art.key === key
    ? state.art
    : { kind: 'preset', key, widthPct: zp.w * 0.78, x: zp.cx, y: zp.cy, rot: 0 };
  if (!state.art.widthPct) state.art.widthPct = zp.w * 0.78;
  $$('.preset').forEach((b) => b.classList.toggle('on', b.dataset.preset === key));
  $('#visuelName').textContent = 'PIMP IT';
  $('#fileNote').classList.remove('warn');
  $('#fileNote').textContent = 'Visuel fourni par PIMP IT — modifiable en taille, angle et couleur.';
  drawArt();
  syncSliders();
  revealHint();
}

function setUpload(img) {
  state.uploadImg = img;
  const zp = zonePct();
  state.art = { kind: 'upload', widthPct: zp.w * 0.78, x: zp.cx, y: zp.cy, rot: 0 };
  $$('.preset').forEach((b) => b.classList.remove('on'));
  $('#visuelName').textContent = 'Mon fichier';
  applySilhouette();
  drawArt();
  syncSliders();
  revealHint();
}

/* transforme l'image importée en une seule couleur (comme un flex) */
function applySilhouette() {
  const img = state.uploadImg;
  if (!img) return;
  const max = 900;
  const ratio = Math.min(1, max / Math.max(img.width, img.height));
  const w = Math.max(1, Math.round(img.width * ratio));
  const h = Math.max(1, Math.round(img.height * ratio));
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0, w, h);

  let data;
  try { data = ctx.getImageData(0, 0, w, h); } catch (e) { showRaw(img); return; }

  /* détection de complexité : beaucoup de teintes = pas de flex simple */
  const seen = new Set();
  const px = data.data;
  for (let i = 0; i < px.length; i += 4 * 7) {
    if (px[i + 3] < 40) continue;
    seen.add(((px[i] >> 4) << 8) | ((px[i + 1] >> 4) << 4) | (px[i + 2] >> 4));
    if (seen.size > 240) break;
  }

  const rgb = hexToRgb(state.flexColor);
  for (let i = 0; i < px.length; i += 4) {
    if (px[i + 3] < 40) { px[i + 3] = 0; continue; }
    px[i] = rgb.r; px[i + 1] = rgb.g; px[i + 2] = rgb.b; px[i + 3] = 255;
  }
  ctx.putImageData(data, 0, 0);
  artImg.src = c.toDataURL('image/png');
  artImg.style.display = 'block';
  const holder = artEl.querySelector('.preset-svg');
  if (holder) holder.style.display = 'none';

  const note = $('#fileNote');
  if (seen.size > 240) {
    note.classList.add('warn');
    note.textContent = 'Image complexe détectée (photo ou dégradé) : le flex ne garde que les aplats. Un contrôle humain est prévu avant production.';
  } else {
    note.classList.remove('warn');
    note.textContent = `Aperçu en une seule couleur. Le fichier d’origine (${img.width}×${img.height} px) est conservé pour la production.`;
  }
}

function showRaw(img) { artImg.src = img.src; artImg.style.display = 'block'; }

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16) };
}

/* ---------------- interactions scène ---------------- */
function revealHint() { setTimeout(() => $('#hint').classList.add('gone'), 2200); }

(function dragArt() {
  let start = null;
  const onDown = (e) => {
    if (!state.art || e.target.id === 'grip') return;
    start = { px: e.clientX, py: e.clientY, x: state.art.x, y: state.art.y };
    artEl.classList.add('dragging');
    $('#stageWrap').classList.add('dragging');
    artEl.setPointerCapture(e.pointerId);
  };
  const onMove = (e) => {
    if (!start) return;
    const r = stage.getBoundingClientRect();
    state.art.x = clamp(start.x + ((e.clientX - start.px) / r.width) * 100, 4, 96);
    state.art.y = clamp(start.y + ((e.clientY - start.py) / r.height) * 100, 4, 96);
    drawArt();
  };
  const onUp = () => { start = null; artEl.classList.remove('dragging'); $('#stageWrap').classList.remove('dragging'); };
  artEl.addEventListener('pointerdown', onDown);
  artEl.addEventListener('pointermove', onMove);
  artEl.addEventListener('pointerup', onUp);
  artEl.addEventListener('pointercancel', onUp);

  /* poignée de redimensionnement */
  let rs = null;
  const grip = $('#grip');
  grip.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    rs = { px: e.clientX, w: state.art.widthPct };
    grip.setPointerCapture(e.pointerId);
  });
  grip.addEventListener('pointermove', (e) => {
    if (!rs) return;
    const r = stage.getBoundingClientRect();
    state.art.widthPct = clamp(rs.w + ((e.clientX - rs.px) / r.width) * 100 * 1.6, 4, 96);
    syncSliders();
    drawArt();
  });
  grip.addEventListener('pointerup', () => { rs = null; });
})();

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function syncSliders() {
  if (!state.art) { $('#scaleRange').value = 46; $('#scalePct').textContent = '46'; return; }
  const zp = zonePct();
  const pct = Math.round(10 + ((state.art.widthPct / zp.w - 0.18) / 0.9) * 90);
  const v = clamp(pct, 10, 100);
  $('#scaleRange').value = v;
  $('#scalePct').textContent = v;
}

/* ---------------- contrôles ---------------- */
function buildControls() {
  /* supports */
  $('#supports').innerHTML = Object.keys(SUPPORT_NAME).map((k) => `
    <button class="support ${k === state.support ? 'on' : ''}" data-support="${k}">
      <svg viewBox="0 0 ${VB.w} ${VB.h}">${GARMENTS[k]('#8E8E8A')}</svg>
      <span>${SUPPORT_NAME[k]}</span>
    </button>`).join('');

  /* couleurs support */
  $('#garmentColors').innerHTML = GARMENT_COLORS.map((c) => `
    <button class="sw ${c.hex === state.garmentColor ? 'on' : ''}" data-gcolor="${c.hex}"
      style="background:${c.hex}" title="${c.name}" aria-label="${c.name}"></button>`).join('');

  /* tailles */
  const sizes = state.support === 'cap' || state.support === 'tote' ? ['Unique']
    : state.support === 'hoodie' ? ['S', 'M', 'L', 'XL', 'XXL'] : ['XS', 'S', 'M', 'L', 'XL'];
  $('#sizes').innerHTML = sizes.map((s) => `<button class="sz ${s === state.size ? 'on' : ''}" data-size="${s}">${s}</button>`).join('');

  /* presets */
  $('#presets').innerHTML = Object.keys(PRINTS).map((k) => `
    <button class="preset" data-preset="${k}" title="${k}" style="color:#111">${PRINTS[k]}</button>`).join('');

  /* couleurs flex */
  $('#flexColors').innerHTML = FLEX_COLORS.map((c) => `
    <button class="sw ${c.hex === state.flexColor ? 'on' : ''} ${c.stock ? '' : 'out'}" data-fcolor="${c.hex}"
      data-stock="${c.stock}" style="background:${c.hex}" title="${c.name}${c.stock ? '' : ' — épuisé'}"
      aria-label="${c.name}"></button>`).join('');

  $('#supportName').textContent = SUPPORT_NAME[state.support];
  $('#refLine').textContent = `PIMP-${state.support.toUpperCase()}-CUSTOM`;
}

document.addEventListener('click', (e) => {
  const t = e.target.closest('button');
  if (!t) return;

  /* filtres shop */
  if (t.dataset.filter) {
    $$('.chip').forEach((c) => c.classList.toggle('on', c === t));
    renderShop(t.dataset.filter);
  }

  /* ajout panier depuis une carte */
  if (t.dataset.add) {
    addToCart(PRODUCTS.find((p) => p.ref === t.dataset.add));
  }

  /* ---- configurateur ---- */
  if (t.dataset.support) {
    state.support = t.dataset.support;
    if (['cap', 'tote'].includes(state.support)) state.size = 'Unique';
    else if (state.size === 'Unique') state.size = 'M';
    buildControls();
    drawGarment();
    placeArtInZone();
    drawArt();
    syncSliders();
    updatePrice();
  }
  if (t.dataset.gcolor) {
    state.garmentColor = t.dataset.gcolor;
    $$('[data-gcolor]').forEach((b) => b.classList.toggle('on', b === t));
    $('#garmentColorName').textContent = GARMENT_COLORS.find((c) => c.hex === t.dataset.gcolor).name;
    drawGarment(); drawArt();
  }
  if (t.dataset.size) {
    state.size = t.dataset.size;
    $$('[data-size]').forEach((b) => b.classList.toggle('on', b === t));
    $('#sizeName').textContent = state.size;
  }
  if (t.dataset.preset) setPreset(t.dataset.preset);
  if (t.dataset.fcolor) {
    if (t.dataset.stock === 'false') { toast('Cette couleur est momentanément épuisée'); return; }
    state.flexColor = t.dataset.fcolor;
    $$('[data-fcolor]').forEach((b) => b.classList.toggle('on', b === t));
    $('#flexColorName').textContent = FLEX_COLORS.find((c) => c.hex === t.dataset.fcolor).name;
    if (state.art && state.art.kind === 'upload') applySilhouette();
    drawArt();
  }
  if (t.dataset.face) {
    state.face = t.dataset.face;
    $$('.face').forEach((b) => b.classList.toggle('on', b === t));
    drawGarment();
    placeArtInZone();
    drawArt();
  }
});

/* sliders + outils */
$('#scaleRange').addEventListener('input', (e) => {
  if (!state.art) setPreset('flame');
  const zp = zonePct();
  const v = +e.target.value;
  state.art.widthPct = zp.w * (0.18 + (v / 100) * 0.9);
  $('#scalePct').textContent = v;
  drawArt();
});
$('#rotateLeft').addEventListener('click', () => { if (state.art) { state.art.rot -= 15; drawArt(); } });
$('#rotateRight').addEventListener('click', () => { if (state.art) { state.art.rot += 15; drawArt(); } });
$('#centerArt').addEventListener('click', () => { if (state.art) { placeArtInZone(); drawArt(); } });
$('#removeArt').addEventListener('click', () => {
  state.art = null; state.uploadImg = null;
  $$('.preset').forEach((b) => b.classList.remove('on'));
  $('#visuelName').textContent = 'Aucun';
  $('#fileNote').classList.remove('warn');
  $('#fileNote').textContent = 'PNG, JPG ou SVG — 5 Mo max. Le flex ne rend que les aplats : pas de photo, pas de dégradé.';
  drawArt(); syncSliders();
});

/* import de fichier */
$('#uploadBtn').addEventListener('click', () => $('#fileInput').click());
$('#fileInput').addEventListener('change', (e) => {
  const f = e.target.files[0];
  if (!f) return;
  if (f.size > 5 * 1024 * 1024) { toast('Fichier trop lourd (5 Mo max)'); return; }
  const img = new Image();
  img.onload = () => setUpload(img);
  img.src = URL.createObjectURL(f);
});

/* prix */
function updatePrice() {
  $('#price').textContent = PRICE_BASE[state.support];
}
updatePrice();

/* ---------------- panier + fiche technique ---------------- */
function addToCart(p) {
  window.Cart.add({ ref: p.ref, name: p.name, price: p.price, size: 'M', color: p.color, art: null });
  toast(`${p.name} ajouté au panier`);
}

$('.burger').addEventListener('click', () => $('#mobmenu').classList.toggle('on'));
$$('#mobmenu a').forEach((a) => a.addEventListener('click', () => $('#mobmenu').classList.remove('on')));

$('#cartBtn').addEventListener('click', () => {
  const n = window.Cart.count();
  toast(n ? `${n} article${n > 1 ? 's' : ''} dans le panier` : 'Ton panier est vide');
});
$('#addToCart').addEventListener('click', () => {
  if (!state.art) { toast('Ajoute d’abord un visuel'); return; }
  window.Cart.add({
    ref: `PIMP-${state.support.toUpperCase()}-CUSTOM`, name: 'Pièce personnalisée',
    price: +$('#price').textContent, size: state.size, color: state.garmentColor,
    art: state.art.kind === 'preset' ? state.art.key : 'fichier client'
  });
  toast('Pièce personnalisée ajoutée au panier');
});

function specObject() {
  const zp = zonePct();
  const cm = Math.round((state.art.widthPct / zp.w) * 30);
  return {
    reference: `PIMP-${state.support.toUpperCase()}-CUSTOM-${Date.now().toString().slice(-5)}`,
    support: SUPPORT_NAME[state.support],
    taille: state.size,
    couleur_support: GARMENT_COLORS.find((c) => c.hex === state.garmentColor).name,
    couleur_flex: FLEX_COLORS.find((c) => c.hex === state.flexColor).name,
    face: state.face === 'front' ? 'avant' : 'dos',
    visuel: state.art ? (state.art.kind === 'preset' ? `PIMP IT / ${state.art.key}` : 'fichier client') : null,
    largeur_cm: cm,
    position_pct: state.art ? { x: +state.art.x.toFixed(1), y: +state.art.y.toFixed(1) } : null,
    rotation_deg: state.art ? state.art.rot : 0,
    fichier_original: state.art && state.art.kind === 'upload' && state.uploadImg
      ? `${state.uploadImg.width}×${state.uploadImg.height} px` : null,
    prix_eur: +$('#price').textContent
  };
}

$('#exportBtn').addEventListener('click', () => {
  if (!state.art) { toast('Ajoute d’abord un visuel'); return; }
  const spec = specObject();
  const pre = $('#spec');
  pre.textContent = JSON.stringify(spec, null, 2);
  pre.classList.add('on');
  pre.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  const blob = new Blob([JSON.stringify(spec, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${spec.reference}.json`;
  a.click();
});

/* ---------------- toast ---------------- */
let toastT;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => el.classList.remove('on'), 2600);
}
window.toast = toast;

/* ---------------- démarrage ---------------- */
renderShop();
buildControls();
drawGarment();
drawArt();
window.PIMP.mountStaticGarments(document);

/* arrivée depuis une fiche du shop : ?design=flame&support=hoodie */
const params = new URLSearchParams(location.search);
const d = params.get('design');
const sup = params.get('support');
if (sup && SUPPORT_NAME[sup]) {
  state.support = sup;
  state.size = ['cap', 'tote'].includes(sup) ? 'Unique' : 'M';
  buildControls(); drawGarment();
}
if (d && PRINTS[d]) setPreset(d);
updatePrice();

})();
