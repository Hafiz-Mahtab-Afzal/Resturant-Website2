import { createContext, useContext } from 'react';

export const ContentContext = createContext(null);

export function useContent() {
  const content = useContext(ContentContext);
  if (!content) throw new Error('useContent must be used inside <ContentProvider>');
  return content;
}

/**
 * content.json stores asset paths relative to the site root ("assets/img/x.png").
 * On a nested route a relative path would resolve against the route, so make
 * every asset path absolute.
 */
export function asset(path) {
  if (!path) return path;
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('/') || path.startsWith('data:')) return path;
  return '/' + path.replace(/^\.\//, '');
}

const ROUTE_OF = {
  'index.html': '/',
  'about.html': '/about',
  'shop.html': '/shop',
  'shop-details.html': '/shop-details',
  'cart.html': '/cart',
  'checkout.html': '/checkout',
  'menu-1.html': '/menu-1',
  'menu-2.html': '/menu-2',
  'reservation.html': '/reservation',
  'services.html': '/services',
  'chef.html': '/chef',
  'gallery.html': '/gallery',
  'testimonials.html': '/testimonials',
  'faq.html': '/faq',
  'contact.html': '/contact',
};

/** content.json still points at the static template's .html files; map them to routes. */
export function route(link) {
  if (!link) return '#';
  const match = link.match(/^([a-z0-9-]+\.html)(\?[^#]*)?(#.*)?$/i);
  if (!match) return link;
  const target = ROUTE_OF[match[1].toLowerCase()];
  return target ? target + (match[2] || '') + (match[3] || '') : link;
}

/** Google Maps embed URL built from the address, like the original template. */
export function mapEmbedUrl(address) {
  return 'https://www.google.com/maps?q=' + encodeURIComponent(address || '') + '&output=embed';
}
