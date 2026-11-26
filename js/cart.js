/* =====================================================================
   PIMP IT — panier partagé entre les pages (localStorage)
   ===================================================================== */

const CART_KEY = 'pimp_cart_v1';

function cartRead() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch (e) { return []; }
}
function cartWrite(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  paintCart();
}
function cartCount() { return cartRead().reduce((n, i) => n + (i.qty || 1), 0); }

function cartAdd(item) {
  const items = cartRead();
  const same = items.find((i) =>
    i.ref === item.ref && i.size === item.size && i.color === item.color && i.art === item.art);
  if (same) same.qty = (same.qty || 1) + 1;
  else items.push({ ...item, qty: 1 });
  cartWrite(items);
  return cartCount();
}

function cartRemove(index) {
  const items = cartRead();
  items.splice(index, 1);
  cartWrite(items);
}

function paintCart() {
  document.querySelectorAll('[data-cart-count]').forEach((el) => {
    el.textContent = cartCount();
  });
}

document.addEventListener('DOMContentLoaded', paintCart);
window.Cart = { read: cartRead, add: cartAdd, remove: cartRemove, count: cartCount, paint: paintCart };
