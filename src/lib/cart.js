/**
 * Cart helpers, ported from the template's inline scripts. The cart lives in
 * localStorage under `fh_cart` as `[{ id, qty }]`, so the React pages stay
 * compatible with carts saved by the original static site.
 */
const STORAGE_KEY = 'fh_cart';

/** Reads "$11.99" and "11,50 €" alike. */
export function parsePrice(value) {
  if (!value) return 0;
  let str = String(value).trim();
  const hasEuro = str.includes('€');
  str = str.replace(/[^\d.,]/g, '');
  str = hasEuro ? str.replace(/\./g, '').replace(',', '.') : str.replace(/,/g, '');
  return parseFloat(str) || 0;
}

/** Formats back into whichever currency style content.json uses. */
export function formatPrice(amount, sampleStr) {
  if (sampleStr && sampleStr.includes('€')) {
    return `${amount.toFixed(2).replace('.', ',')} €`;
  }
  return `$${amount.toFixed(2)}`;
}

export function getCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCart(cart) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {
    /* private mode or storage disabled */
  }
}

/** Every purchasable item across foods, all menu tabs and the shop. */
export function allPurchasableItems(content) {
  return [
    ...(content.foods || []),
    ...Object.values(content.menu || {}).flat(),
    ...(content.shopItems || []),
  ];
}

export function priceSample(items) {
  return items.length ? items[0].price : '$0';
}
