/* =====================================================================
   PIMP IT — page catalogue
   ===================================================================== */
(function () {
  'use strict';

  const { PRODUCTS, SOON, SIZE_FOR, SUPPORT_LABEL, money, cardHTML } = window.CATALOG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  let filter = 'all';
  let current = null;     // produit affiché dans la fiche
  let chosenColor = null;
  let chosenSize = null;

  /* ---------------- grille ---------------- */
  function render() {
    const list = PRODUCTS.filter((p) => filter === 'all' || p.support === filter);
    $('#shopGrid').innerHTML = list.map((p) => cardHTML(p)).join('');
    $('#empty').hidden = list.length > 0;
    $('#count').textContent = `${list.length} pièce${list.length > 1 ? 's' : ''}`;
    window.PIMP.mountStaticGarments($('#shopGrid'));
  }

  $('#supportChips').addEventListener('click', (e) => {
    const b = e.target.closest('[data-support]');
    if (!b) return;
    filter = b.dataset.support;
    $$('#supportChips .chip').forEach((c) => c.classList.toggle('on', c === b));
    render();
  });

  /* ---------------- pistes ---------------- */
  function renderSoon() {
    $('#soonGrid').innerHTML = SOON.map((s) => `
      <article class="soon-card">
        <span class="tag">À l’étude</span>
        <div class="g garment" data-garment="tee" data-color="#111112"
             data-print="${s.print}" data-print-color="#EDEEF0"></div>
        <h4>${s.name}</h4>
        <p>${s.note}</p>
      </article>`).join('');
    window.PIMP.mountStaticGarments($('#soonGrid'));
  }

  /* ---------------- fiche produit ---------------- */
  function openSheet(ref) {
    const p = PRODUCTS.find((x) => x.ref === ref);
    if (!p) return;
    current = p;
    chosenColor = p.color;
    chosenSize = SIZE_FOR[p.support][Math.min(2, SIZE_FOR[p.support].length - 1)];

    $('#sheetRef').textContent = p.ref;
    $('#sheetSupport').textContent = SUPPORT_LABEL[p.support];
    $('#sheetName').textContent = p.name;
    $('#sheetPrice').textContent = money(p.price);
    $('#sheetDesc').textContent = p.desc;
    $('#sheetColorName').textContent = colorName(chosenColor);
    $('#sheetSizeName').textContent = chosenSize;

    $('#sheetColors').innerHTML = p.colors.map((c) => `
      <button class="sw ${c === chosenColor ? 'on' : ''}" data-scolor="${c}"
        style="background:${c}" aria-label="${colorName(c)}"></button>`).join('');

    $('#sheetSizes').innerHTML = SIZE_FOR[p.support].map((s) => `
      <button class="sz ${s === chosenSize ? 'on' : ''}" data-ssize="${s}">${s}</button>`).join('');

    $('#sheetGarment').innerHTML = `<div class="garment" data-garment="${p.support}"
      data-color="${chosenColor}" data-print="${p.print}" data-print-color="${p.printColor}"></div>`;
    window.PIMP.mountStaticGarments($('#sheetGarment'));

    $('#sheetCustom').href = `index.html?design=${p.print}&support=${p.support}#customize`;
    $('#sheet').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeSheet() {
    $('#sheet').hidden = true;
    document.body.style.overflow = '';
  }

  function colorName(hex) {
    const map = { '#111112': 'Noir', '#0E0E0F': 'Noir', '#1B1B1D': 'Anthracite',
      '#FFFFFF': 'Blanc', '#F2F2F0': 'Écru', '#B8B8B4': 'Gris chiné', '#D9D5C8': 'Sable',
      '#EDEDE9': 'Naturel' };
    return map[hex.toUpperCase()] || map[hex] || 'Coloris';
  }

  document.addEventListener('click', (e) => {
    const card = e.target.closest('.card');
    if (card && card.dataset.ref && !e.target.closest('[data-close]')) {
      openSheet(card.dataset.ref);
      return;
    }
    if (e.target.closest('[data-close]')) { closeSheet(); return; }

    const sc = e.target.closest('[data-scolor]');
    if (sc) {
      chosenColor = sc.dataset.scolor;
      $$('#sheetColors .sw').forEach((b) => b.classList.toggle('on', b === sc));
      $('#sheetColorName').textContent = colorName(chosenColor);
      $('#sheetGarment').innerHTML = `<div class="garment" data-garment="${current.support}"
        data-color="${chosenColor}" data-print="${current.print}" data-print-color="${current.printColor}"></div>`;
      window.PIMP.mountStaticGarments($('#sheetGarment'));
      return;
    }

    const ss = e.target.closest('[data-ssize]');
    if (ss) {
      chosenSize = ss.dataset.ssize;
      $$('#sheetSizes .sz').forEach((b) => b.classList.toggle('on', b === ss));
      $('#sheetSizeName').textContent = chosenSize;
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !$('#sheet').hidden) closeSheet();
  });

  $('#sheetAdd').addEventListener('click', () => {
    if (!current) return;
    window.Cart.add({
      ref: current.ref, name: current.name, price: current.price,
      size: chosenSize, color: chosenColor, art: null
    });
    toast(`${current.name} · ${chosenSize} ajouté au panier`);
  });

  $('#cartBtn').addEventListener('click', () => {
    const n = window.Cart.count();
    toast(n ? `${n} article${n > 1 ? 's' : ''} dans le panier` : 'Ton panier est vide');
  });

  $('.burger').addEventListener('click', () => $('#mobmenu').classList.toggle('on'));

  /* ---------------- toast ---------------- */
  let t;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('on');
    clearTimeout(t);
    t = setTimeout(() => el.classList.remove('on'), 2600);
  }

  /* ---------------- démarrage ---------------- */
  render();
  renderSoon();
  window.Cart.paint();

  /* ouverture directe d'une fiche : shop.html?p=PIMP-TEE-01 */
  const p = new URLSearchParams(location.search).get('p');
  if (p) openSheet(p);
})();
