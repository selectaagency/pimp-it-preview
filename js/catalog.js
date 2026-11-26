/* =====================================================================
   PIMP IT — catalogue commun aux pages (accueil, shop, configurateur)
   Pour ajouter une création : copier un bloc et changer les valeurs.
   ===================================================================== */

const PRODUCTS = [
  {
    ref: 'PIMP-TEE-01', name: 'Chrome Flammes', price: 34, cat: 'textile', support: 'tee',
    color: '#111112', print: 'flame', printColor: '#EDEEF0', badge: 'Édition 01',
    desc: 'Flamme chromée en flex argent, pressée sur un tee noir épais. Notre première pièce.',
    colors: ['#111112', '#FFFFFF', '#B8B8B4']
  },
  {
    ref: 'PIMP-HOO-02', name: 'Tribal Argent', price: 69, cat: 'textile', support: 'hoodie',
    color: '#1B1B1D', print: 'tribal', printColor: '#C9CDD4', badge: '',
    desc: 'Motif tribal découpé au plotter, sweat molletonné, coupe droite.',
    colors: ['#1B1B1D', '#0E0E0F', '#B8B8B4']
  },
  {
    ref: 'PIMP-TEE-03', name: 'Étoile Chrome', price: 34, cat: 'textile', support: 'tee',
    color: '#F2F2F0', print: 'star', printColor: '#111112', badge: '',
    desc: 'Étoile pleine en flex noir sur tee blanc. Le contraste le plus net de la collection.',
    colors: ['#F2F2F0', '#111112', '#D9D5C8']
  },
  {
    ref: 'PIMP-CAP-04', name: 'Casquette Bolt', price: 29, cat: 'accessoire', support: 'cap',
    color: '#111112', print: 'bolt', printColor: '#EDEEF0', badge: 'Nouveau',
    desc: 'Éclair centré sur le front, casquette à visière plate, fermeture réglable.',
    colors: ['#111112', '#D9D5C8']
  },
  {
    ref: 'PIMP-TOT-05', name: 'Tote Flamme', price: 24, cat: 'accessoire', support: 'tote',
    color: '#EDEDE9', print: 'flame', printColor: '#111112', badge: '',
    desc: 'Coton épais, anses longues, flamme noire. Passe en machine à 30°.',
    colors: ['#EDEDE9', '#111112']
  },
  {
    ref: 'PIMP-TEE-06', name: 'Gris Chiné', price: 34, cat: 'textile', support: 'tee',
    color: '#B8B8B4', print: 'star', printColor: '#111112', badge: '',
    desc: 'Étoile noire sur gris chiné. La pièce la plus discrète de la sélection.',
    colors: ['#B8B8B4', '#111112', '#F2F2F0']
  },
  {
    ref: 'PIMP-HOO-07', name: 'Noir sur Noir', price: 72, cat: 'textile', support: 'hoodie',
    color: '#0E0E0F', print: 'tribal', printColor: '#2C2C30', badge: 'Limité',
    desc: 'Flex noir mat sur sweat noir : le motif ne se voit qu’à la lumière. Tirage court.',
    colors: ['#0E0E0F']
  },
  {
    ref: 'PIMP-TOT-08', name: 'Tote Chrome Bolt', price: 24, cat: 'accessoire', support: 'tote',
    color: '#111112', print: 'bolt', printColor: '#C9CDD4', badge: '',
    desc: 'Éclair argent sur tote noir. Le compagnon des jours chargés.',
    colors: ['#111112']
  },
  {
    ref: 'PIMP-TEE-09', name: 'Typo PIMP IT', price: 34, cat: 'textile', support: 'tee',
    color: '#111112', print: 'typo', printColor: '#EDEEF0', badge: 'Signature',
    desc: 'Le logo de la maison, plein torse, en flex blanc. La base de toute garde-robe.',
    colors: ['#111112', '#F2F2F0', '#B8B8B4']
  },
  {
    ref: 'PIMP-TEE-10', name: 'Sable Flammes', price: 34, cat: 'textile', support: 'tee',
    color: '#D9D5C8', print: 'flame', printColor: '#111112', badge: '',
    desc: 'Flamme noire sur sable. Une version plus douce du motif signature.',
    colors: ['#D9D5C8', '#F2F2F0']
  },
  {
    ref: 'PIMP-HOO-11', name: 'Sweat Étoile', price: 69, cat: 'textile', support: 'hoodie',
    color: '#F2F2F0', print: 'star', printColor: '#111112', badge: '',
    desc: 'Étoile noire, sweat écru. Passe partout, se porte large.',
    colors: ['#F2F2F0', '#B8B8B4']
  },
  {
    ref: 'PIMP-CAP-12', name: 'Casquette Tribal', price: 29, cat: 'accessoire', support: 'cap',
    color: '#D9D5C8', print: 'tribal', printColor: '#111112', badge: '',
    desc: 'Motif tribal sur casquette sable, visière plate.',
    colors: ['#D9D5C8', '#111112']
  }
];

/* pistes non encore produites : elles servent à donner des idées */
const SOON = [
  { name: 'Chrome liquide', note: 'Motif métal fondu, à l’étude pour le printemps', print: 'flame' },
  { name: 'Typo découpée', note: 'Grandes lettres évidées, dos du sweat', print: 'typo' },
  { name: 'Tribal manche', note: 'Motif qui remonte sur la manche, 2 passages de flex', print: 'tribal' }
];

const SIZE_FOR = {
  tee: ['XS', 'S', 'M', 'L', 'XL'],
  hoodie: ['S', 'M', 'L', 'XL', 'XXL'],
  cap: ['Unique'],
  tote: ['Unique']
};

const SUPPORT_LABEL = { tee: 'T-shirt', hoodie: 'Sweat', cap: 'Casquette', tote: 'Tote bag' };

function money(n) { return `${n} €`; }

/* carte produit, réutilisée sur l'accueil et sur la page shop */
function cardHTML(p, opts = {}) {
  return `<article class="card" data-ref="${p.ref}">
    <div class="shot">
      ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
      <div class="garment" data-garment="${p.support}" data-color="${p.color}"
           data-print="${p.print}" data-print-color="${p.printColor}"></div>
      <span class="see">Voir la pièce</span>
    </div>
    <div class="meta"><h4>${p.name}</h4><span class="price">${money(p.price)}</span></div>
    <div class="sizes">${SUPPORT_LABEL[p.support]} · ${SIZE_FOR[p.support].join(' · ')}</div>
    ${opts.quick === false ? '' : `<button class="quick" data-open="${p.ref}">Voir la pièce</button>`}
  </article>`;
}

window.CATALOG = { PRODUCTS, SOON, SIZE_FOR, SUPPORT_LABEL, money, cardHTML };
