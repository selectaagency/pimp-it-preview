/* =====================================================================
   PIMP IT — silhouettes de produits + visuels (SVG, 100 % dessiné)
   ===================================================================== */

const VB = { w: 400, h: 460 };

/* dégradé commun : donne du volume au tissu sans effet photo */
const GRAD = `<defs><linearGradient id="fab" x1="0" y1="0" x2="1" y2="0">
  <stop offset="0" stop-color="#000" stop-opacity=".14"/>
  <stop offset=".28" stop-color="#000" stop-opacity="0"/>
  <stop offset=".62" stop-color="#fff" stop-opacity=".09"/>
  <stop offset=".86" stop-color="#000" stop-opacity=".05"/>
  <stop offset="1" stop-color="#000" stop-opacity=".16"/>
</linearGradient></defs>`;

const GARMENTS = {
  tee: (c) => `${GRAD}
    <path d="M165 40 C172 62 184 70 200 70 C216 70 228 62 235 40 L292 54 L356 130
             C360 142 356 154 346 160 L312 188 L312 378 C312 388 306 393 296 393
             L104 393 C94 393 88 388 88 378 L88 188 L54 160 C44 154 40 142 44 130
             L108 54 Z" fill="${c}"/>
    <path d="M165 40 C172 62 184 70 200 70 C216 70 228 62 235 40 L292 54 L356 130
             C360 142 356 154 346 160 L312 188 L312 378 C312 388 306 393 296 393
             L104 393 C94 393 88 388 88 378 L88 188 L54 160 C44 154 40 142 44 130
             L108 54 Z" fill="url(#fab)"/>
    <path d="M165 40 C172 62 184 70 200 70 C216 70 228 62 235 40" fill="none" stroke="#000" stroke-opacity=".24" stroke-width="4"/>
    <path d="M44 132 C48 146 56 158 66 164 M356 132 C352 146 344 158 334 164"
          fill="none" stroke="#000" stroke-opacity=".12" stroke-width="3"/>
    <path d="M88 372 L312 372" stroke="#000" stroke-opacity=".12" stroke-width="3"/>`,

  hoodie: (c) => `${GRAD}
    <path d="M200 12 C246 12 266 44 266 80 C266 106 240 116 200 116 C160 116 134 106 134 80 C134 44 154 12 200 12 Z" fill="${c}"/>
    <path d="M200 12 C246 12 266 44 266 80 C266 106 240 116 200 116 C160 116 134 106 134 80 C134 44 154 12 200 12 Z" fill="#000" opacity=".07"/>
    <path d="M200 12 C246 12 266 44 266 80 C266 106 240 116 200 116 C160 116 134 106 134 80 C134 44 154 12 200 12 Z" fill="none" stroke="#000" stroke-opacity=".16" stroke-width="3"/>

    <path d="M150 66 L292 80 L362 158 C368 172 364 186 352 192 L316 218 L316 388
             C316 398 310 403 300 403 L100 403 C90 403 84 398 84 388 L84 218 L48 192
             C36 186 32 172 38 158 L108 80 L250 66 C240 104 160 104 150 66 Z" fill="${c}"/>
    <path d="M150 66 L292 80 L362 158 C368 172 364 186 352 192 L316 218 L316 388
             C316 398 310 403 300 403 L100 403 C90 403 84 398 84 388 L84 218 L48 192
             C36 186 32 172 38 158 L108 80 L250 66 C240 104 160 104 150 66 Z" fill="url(#fab)"/>
    <path d="M148 288 L252 288 L252 342 C252 348 248 352 242 352 L158 352 C152 352 148 348 148 342 Z"
          fill="none" stroke="#000" stroke-opacity=".16" stroke-width="3"/>
    <path d="M184 104 L184 168 M216 104 L216 168" stroke="#000" stroke-opacity=".34" stroke-width="4" stroke-linecap="round"/>
    <path d="M150 66 C160 104 240 104 250 66" fill="none" stroke="#000" stroke-opacity=".22" stroke-width="4"/>
    <path d="M84 378 L316 378" stroke="#000" stroke-opacity=".14" stroke-width="3"/>
    <path d="M164 70 C164 96 178 108 200 108 C222 108 236 96 236 70 C236 46 222 34 200 34 C178 34 164 46 164 70 Z" fill="#000" opacity=".22"/>`,

  cap: (c) => `${GRAD}
    <path d="M98 262 L106 210 C112 182 152 170 200 170 C248 170 288 182 294 210 L302 262 Z" fill="${c}"/>
    <path d="M200 170 C200 200 200 232 200 262 M152 178 C148 206 148 236 150 262 M248 178 C252 206 252 236 250 262"
          fill="none" stroke="#000" stroke-opacity=".22" stroke-width="2.5"/>
    <path d="M98 262 L302 262 L302 280 L98 280 Z" fill="${c}"/>
    <path d="M98 262 L302 262 L302 280 L98 280 Z" fill="#000" opacity=".2"/>
    <path d="M84 278 C84 310 138 330 200 330 C262 330 316 310 316 278
             C316 296 262 310 200 310 C138 310 84 296 84 278 Z" fill="${c}"/>
    <path d="M84 278 C84 310 138 330 200 330 C262 330 316 310 316 278
             C316 296 262 310 200 310 C138 310 84 296 84 278 Z" fill="#000" opacity=".16"/>
    <circle cx="200" cy="168" r="8" fill="${c}"/><circle cx="200" cy="168" r="8" fill="#000" opacity=".22"/>`,

  tote: (c) => `${GRAD}
    <path d="M142 152 C142 86 196 86 196 152 M204 152 C204 86 258 86 258 152"
          fill="none" stroke="${c}" stroke-width="12" stroke-linecap="round"/>
    <path d="M142 152 C142 86 196 86 196 152 M204 152 C204 86 258 86 258 152"
          fill="none" stroke="#000" stroke-opacity=".18" stroke-width="12" stroke-linecap="round"/>
    <path d="M96 150 L304 150 L316 444 L84 444 Z" fill="${c}"/>
    <path d="M96 150 L304 150 L316 444 L84 444 Z" fill="url(#fab)"/>
    <path d="M96 150 L304 150 L316 444 L84 444 Z" fill="none" stroke="#000" stroke-opacity=".1" stroke-width="2"/>
    <path d="M96 168 L304 168" stroke="#000" stroke-opacity=".12" stroke-width="3"/>`
};

/* zones d'impression, en coordonnées du viewBox 400 × 460 */
const ZONES = {
  tee:    { front: { x: 138, y: 118, w: 124, h: 118 }, back: { x: 138, y: 104, w: 124, h: 194 } },
  hoodie: { front: { x: 138, y: 136, w: 124, h: 112 }, back: { x: 138, y: 130, w: 124, h: 168 } },
  cap:    { front: { x: 146, y: 158, w: 108, h: 58 },  back: { x: 170, y: 122, w: 60, h: 42 } },
  tote:   { front: { x: 118, y: 190, w: 164, h: 206 }, back: { x: 118, y: 190, w: 164, h: 206 } }
};

/* visuels PIMP IT — une seule couleur, comme un flex */
const PRINTS = {
  flame: `<svg viewBox="46 0 100 166" xmlns="http://www.w3.org/2000/svg">
      <path fill="currentColor" d="M96 4c4 30 10 44 22 58 14 16 22 28 22 46 0 30-22 52-40 52s-40-22-40-52c0-18 8-32 18-44 0 16 4 26 14 26s14-10 10-24c-4-14-8-32-6-62z"/>
      <path fill="currentColor" opacity=".55" d="M100 96c6 12 12 20 12 32 0 14-8 24-14 24s-14-10-14-24c0-10 4-18 10-24 0 6 2 10 6 10s4-6 0-18z"/>
    </svg>`,
  tribal: `<svg viewBox="10 26 180 156" xmlns="http://www.w3.org/2000/svg">
      <path fill="currentColor" d="M14 128c40-10 52-44 70-72 6-10 12-18 16-24 4 6 10 14 16 24 18 28 30 62 70 72-24 2-40-12-52-32-4 18-14 32-34 38 8-10 10-22 8-34-10 14-28 24-46 26 12-6 18-16 18-28-18 14-40 22-66 30z"/>
      <path fill="currentColor" d="M100 152l10 22 10-22-10-8z"/>
    </svg>`,
  star: `<svg viewBox="6 2 188 178" xmlns="http://www.w3.org/2000/svg">
      <polygon fill="currentColor" points="100,6 123,70 190,70 136,112 158,176 100,134 42,176 64,112 10,70 77,70"/>
      <polygon fill="#000" opacity=".18" points="100,40 112,76 148,76 118,100 130,136 100,112 70,136 82,100 52,76 88,76"/>
    </svg>`,
  bolt: `<svg viewBox="44 0 118 196" xmlns="http://www.w3.org/2000/svg">
      <path fill="currentColor" d="M116 4L48 108h40l-16 88 78-112h-42z"/>
    </svg>`,
  typo: `<svg viewBox="0 0 210 120" xmlns="http://www.w3.org/2000/svg">
      <text x="105" y="58" text-anchor="middle" fill="currentColor"
            font-family="Archivo, Helvetica, Arial, sans-serif" font-weight="900" font-size="64" letter-spacing="-3">PIMP</text>
      <text x="105" y="116" text-anchor="middle" fill="currentColor"
            font-family="Archivo, Helvetica, Arial, sans-serif" font-weight="900" font-size="64" letter-spacing="6">IT</text>
    </svg>`
};

/* montage des visuels statiques (héros, cartes) */
function mountStaticGarments(root = document) {
  root.querySelectorAll('[data-garment]').forEach((el) => {
    const type = el.dataset.garment || 'tee';
    const color = el.dataset.color || '#111112';
    const print = el.dataset.print;
    const pc = el.dataset.printColor || '#EDEEF0';
    const z = (ZONES[type] && ZONES[type].front) || ZONES.tee.front;

    const svg = `<svg viewBox="0 0 ${VB.w} ${VB.h}" xmlns="http://www.w3.org/2000/svg">${GARMENTS[type](color)}</svg>`;

    if (!print) { el.innerHTML = svg; return; }

    const wPct = (z.w / VB.w) * 100 * 0.62;
    const left = (z.x + z.w / 2) / VB.w * 100;
    const top = (z.y + z.h / 2) / VB.h * 100;

    el.innerHTML = `<div style="position:relative">
      ${svg}
      <div style="position:absolute;left:${left}%;top:${top}%;width:${wPct}%;
                  transform:translate(-50%,-50%);color:${pc};display:grid;place-items:center">
        ${PRINTS[print] || ''}
      </div>
    </div>`;
  });
}

window.PIMP = { VB, GARMENTS, ZONES, PRINTS, mountStaticGarments };
