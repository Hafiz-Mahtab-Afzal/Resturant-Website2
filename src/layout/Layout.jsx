import { useCallback, useEffect, useRef, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import Sidebar from './Sidebar.jsx';
import SearchModal from './SearchModal.jsx';
import { getPageMeta } from './pageMeta.js';
import { useTemplateScripts } from '../hooks/useTemplate.js';
import { useContent } from '../content/content.js';
import { PageTitleContext } from './pageTitle.js';

/** Scroll to an in-page anchor, allowing for the sticky header. */
function scrollToHash(hash) {
  if (!hash) return false;
  const target = document.querySelector(hash);
  if (!target) return false;
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  return true;
}

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const content = useContent();
  const rootRef = useRef(null);
  const meta = getPageMeta(location.pathname);
  const [pageTitle, setPageTitle] = useState(null);
  const setTitle = useCallback((title) => setPageTitle(title), []);

  useTemplateScripts();

  // Document title, matching what the template's inline scripts set.
  useEffect(() => {
    const name = content.restaurant_name;
    const title = pageTitle || meta.title;
    if (!title) document.title = content.site_title || name || document.title;
    else document.title = name ? `${title} | ${name}` : title;
  }, [pageTitle, meta.title, content.restaurant_name, content.site_title]);

  // The template's markup is plain <a href="/route">; intercept those so they
  // navigate client-side instead of reloading the whole app.
  useEffect(() => {
    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = event.target.closest?.('a[href]');
      if (!link || link.target === '_blank' || link.hasAttribute('download')) return;

      const href = link.getAttribute('href');
      if (!href || href === '#') {
        if (href === '#') event.preventDefault();
        return;
      }
      if (href.startsWith('#')) return; // same-page anchor, let the browser handle it
      if (!href.startsWith('/') || href.startsWith('//')) return;

      event.preventDefault();
      navigate(href);
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [navigate]);

  // Reset scroll (or jump to the hash) on navigation.
  useEffect(() => {
    if (location.hash) {
      const id = requestAnimationFrame(() => {
        if (!scrollToHash(location.hash)) window.scrollTo(0, 0);
      });
      return () => cancelAnimationFrame(id);
    }
    window.scrollTo(0, 0);
    return undefined;
  }, [location.pathname, location.hash]);

  // Close the mobile sidebar after a navigation.
  useEffect(() => {
    document.querySelector('.ul-sidebar')?.classList.remove('active');
    document.querySelector('.ul-search-form-wrapper')?.classList.remove('active');
  }, [location.pathname]);

  return (
    <div ref={rootRef}>
      <div className="preloader" id="preloader">
        <div className="loader"></div>
      </div>

      {/* SIDEBAR SECTION */}
      <Sidebar />

      {/* SEARCH MODAL SECTION */}
      <SearchModal />

      {/* HEADER SECTION */}
      <Header
        fullNav={meta.fullNav}
        menuLabel={meta.menuLabel}
        bookTableHref={meta.bookTableHref}
      />

      <main key={location.pathname}>
        <PageTitleContext.Provider value={setTitle}>
          <Outlet />
        </PageTitleContext.Provider>
      </main>

      {/* FOOTER SECTION */}
      <Footer
        logoWide={meta.logoWide}
        brandedLogo={meta.brandedLogo}
        faqCurly={meta.faqCurly}
        copyrightLead={meta.copyrightLead}
      />
    </div>
  );
}
