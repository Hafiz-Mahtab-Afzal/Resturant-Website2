# Zam Zam Kebab & Pizzeria — React site

A React port of the original HTML/CSS/JS restaurant template that lives in
`../../Resturant Website/Resturant`. Every page renders the same markup the
static page rendered, using the same stylesheet, the same vendor libraries and
the same `content.json`.

## Stack

- React 19 + Vite
- React Router (single page app, one route per original `.html` file)
- The template's own assets, verbatim, in `public/assets`: `css/style.css`,
  `icon/`, `img/`, `vendor/` (Bootstrap, Swiper, Splide, SlimSelect, WOW,
  SplitType, MixItUp, fsLightbox, flatpickr)

## Run

```bash
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build      # production build into dist/
npm run preview
npm run lint
```

Because routing is client-side, hosting needs a SPA fallback: any unknown path
should serve `index.html` (Netlify `_redirects`, Vercel rewrites, or
`try_files $uri /index.html` on nginx).

## Routes

| Path | Original page |
|------|---------------|
| `/` | `index.html` |
| `/about` | `about.html` |
| `/shop` | `shop.html` |
| `/shop-details` | `shop-details.html` |
| `/cart` | `cart.html` |
| `/checkout` | `checkout.html` |
| `/menu-1` | `menu-1.html` |
| `/menu-2` | `menu-2.html` |
| `/reservation` | `reservation.html` |
| `/services` | `services.html` |
| `/chef` | `chef.html` |
| `/gallery` | `gallery.html` |
| `/testimonials` | `testimonials.html` |
| `/faq` | `faq.html` |
| `/contact` | `contact.html` |

## Content

Everything the restaurant can change lives in **`public/content.json`** — name,
titles, address, phone, email, opening hours, logo, social links, foods, menu
categories, shop items, chefs, gallery, FAQs, testimonials, about text and
reservation hours. Edit that one file and refresh; there is no second copy to
keep in sync.

Image paths in it must point at files inside `public/assets/img`. Reviewer
avatars and gallery photos used to be hotlinked from Google, which stopped
serving them (403) and left broken images on the testimonial, about,
shop-details and gallery pages. They are local files now; add new photos the
same way rather than pasting a Google URL.

It is fetched once before the first render, so every slider is built on top of
its real slides instead of being thrown away and rebuilt the way the static
pages had to.

## How the port is laid out

```
src/
  main.jsx              loads content.json, then mounts the app
  App.jsx               route table
  layout/
    Layout.jsx          preloader + sidebar + search + header + page + footer
    Header.jsx          per-page nav/CTA differences come in as props
    Footer.jsx          per-page logo/apostrophe differences come in as props
    Sidebar.jsx, SearchModal.jsx
    pageMeta.js         the per-route table those props are read from
    pageTitle.js        lets a page override the document title
  template/
    initTemplate.js     port of assets/js/main.js, plus tab/accordion/countdown/
                        progress, re-runnable and with proper teardown
  hooks/useTemplate.js  runs the template scripts after each route renders
  content/content.js    content.json context + asset/route path helpers
  lib/cart.js           localStorage cart (`fh_cart`), shared with the old site
  components/           pieces shared by several pages
  pages/                one component per route
```

### Things worth knowing

- **The template scripts re-run on every navigation.** `initTemplate()` is the
  template's `main.js` turned into a function that returns a disposer, so
  Swiper, Splide, SlimSelect, flatpickr and MixItUp are rebuilt for the new
  page and the old instances, listeners and observers are cleaned up.
- **`pageMeta.js` holds the template's own inconsistencies.** The original pages
  do not all ship identical chrome: the homepage hides five nav entries, labels
  the menu link "Menu" and has a "book table" button; `menu-1`/`menu-2` are
  missing `data-logo` on the footer logo so they show the template's SVG rather
  than the restaurant's; some footers use a curly apostrophe in "FAQ'S"; only
  `index`, `menu-1`, `menu-2` and `services` load `countdown.js`, so the other
  pages' countdowns stay on the numbers in the markup. Each of those is a flag
  in `pageMeta.js` rather than a silent change.
- **Links are plain `<a href="/route">`**, as in the template; `Layout.jsx`
  intercepts clicks on them and routes client-side, so the markup and its CSS
  selectors stay exactly as the stylesheet expects.
- **No `<StrictMode>`.** The template's plugins are imperative, and
  double-invoked effects would initialise them twice in dev only, so dev would
  stop matching the build.

### Card equalisation (`public/assets/css/cards.css`)

The template sizes every card to its own content, so one long title or
description makes a card taller than its neighbours. `cards.css` loads after
`style.css` and fixes that without touching colour, spacing or type:

- cards in a row or a slider stretch to the tallest in that row
- card titles stay on one line and clip with an ellipsis (the full text is on
  the element's `title`, so hovering shows it); the about page's two feature
  headings get two clamped lines instead, because one line cut them mid-word
- descriptions clamp to a fixed number of lines and clip with an ellipsis
- the price row of a food card and the name row of a testimonial card are
  pinned to the bottom, so they line up across cards
- the homepage and about reviewer strip gets a real width; the template only
  set `max-width`, so inside its flex row it collapsed and the avatars
  rendered as dots

The same file is copied into the static template and linked from its pages, so
both sites stay identical.

### Carried over from the original, on purpose

These are quirks of the source template, kept so the pages match it:

- the footer's "Our Blogs" links to `blog.html`, a page the template never had
- on the homepage booking form, the "Select Time*" label points at the date
  input
- `logo.svg`, `logo.png` and `logo-dark.svg` are referenced but absent from
  `assets/img`; `content.json`'s `logo` replaces them everywhere the markup
  carries `data-logo`. `menu-1` and `menu-2` were missing that attribute in the
  footer and showed a broken image; it has been added to both sites.
