/**
 * Per-route layout settings taken from the matching page of the original HTML
 * template: document title plus the small header/footer differences the
 * template's pages happen to carry.
 *
 * `title: null` means the route uses content.json's `site_title` as-is; every
 * other route renders "<title> | <restaurant_name>", which is what the
 * template's own inline scripts produced.
 *
 * Header: `fullNav` shows the five nav entries the homepage hides, `menuLabel`
 * is the menu-2 link's text, `bookTableHref` the optional "book table" button.
 * Footer: `logoWide` is the homepage's wider logo, `brandedLogo` whether the
 * logo is swapped for the restaurant's logo from content.json, `faqCurly`
 * the apostrophe used
 * in the "FAQ'S" quick link, `copyrightLead` a leading space before the ©.
 *
 * `scripts` lists the template's extra per-page scripts beyond main.js, which
 * every page loads. Pages that do not load countdown.js keep their countdown
 * markup frozen at the numbers in the HTML, so this matters visually.
 */
export const PAGE_META = {
  '/': {
    title: null,
    fullNav: false,
    menuLabel: 'Menu',
    bookTableHref: '#booking',
    logoWide: true,
    copyrightLead: true,
    scripts: ['tab', 'countdown'],
  },
  '/about': { title: 'About Us', copyrightLead: true },
  '/shop': { title: 'Shop', faqCurly: true },
  '/shop-details': { title: 'Shop Details', bookTableHref: '/#booking' },
  '/cart': { title: 'Cart', bookTableHref: '/#booking' },
  '/checkout': { title: 'Checkout', bookTableHref: '/#booking' },
  '/menu-1': {
    title: 'Menu Style 1',
    faqCurly: true,
    copyrightLead: true,
    scripts: ['countdown', 'tab'],
  },
  '/menu-2': {
    title: 'Menu Style 2',
    faqCurly: true,
    copyrightLead: true,
    scripts: ['countdown'],
  },
  '/reservation': { title: 'Reservation', faqCurly: true },
  '/services': {
    title: 'Our Services',
    bookTableHref: '/#booking',
    scripts: ['countdown', 'tab'],
  },
  '/chef': { title: 'Our Chef', faqCurly: true },
  '/gallery': { title: 'Gallery', faqCurly: true },
  '/testimonials': { title: 'Testimonials', faqCurly: true },
  '/faq': { title: 'FAQ', faqCurly: true, scripts: ['accordion'] },
  '/contact': { title: 'Contact Us', bookTableHref: '/#booking' },
};

const DEFAULTS = {
  title: null,
  fullNav: true,
  menuLabel: 'Menu Style 2',
  bookTableHref: null,
  logoWide: false,
  brandedLogo: true,
  faqCurly: false,
  copyrightLead: false,
  scripts: [],
};

export function getPageMeta(pathname) {
  return { ...DEFAULTS, ...(PAGE_META[pathname] || {}) };
}
