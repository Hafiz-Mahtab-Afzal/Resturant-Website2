import { useContent, asset } from '../content/content.js';

/**
 * Site header.
 *
 * The original template's pages do not all ship the same header markup: the
 * homepage hides five nav entries, labels the menu page "Menu" and links the
 * "book table" button to its own #booking anchor, while the inner pages show
 * the full nav and either omit that button or point it at the homepage. Those
 * per-page differences are kept here as props so every route renders exactly
 * what its HTML counterpart rendered.
 */
export default function Header({ fullNav = true, menuLabel = 'Menu Style 2', bookTableHref = null }) {
  const { logo, address, social_links: social = {} } = useContent();

  return (
    <header className="ul-header">
      <div className="header-top-bg-wrapper">
        <div className="ul-header-top">
          <div className="ul-header-container">
            <div className="ul-header-top-left">
              <div className="ul-header-contact-infos">
                <span className="ul-header-contact-info" id="header-address">
                  <i className="flaticon-location-pin colored"></i> {address}
                </span>
              </div>
            </div>
            <div className="ul-header-top-right">
              <div className="ul-header-auth-options">
                <i className="flaticon-user"></i>
                <a href="#">Login</a>
                <span>/</span>
                <a href="#">Register</a>
              </div>
              <div className="ul-header-socials">
                <span className="socials-title">Follow us:{' '}</span>
                <div className="links">
                  <a href={social.facebook || '#'} data-social="facebook">
                    <i className="flaticon-facebook"></i>
                  </a>
                  <a href={social.twitter || '#'} data-social="twitter">
                    <i className="flaticon-twitter"></i>
                  </a>
                  <a href={social.linkedin || '#'} data-social="linkedin">
                    <i className="flaticon-linkedin-big-logo"></i>
                  </a>
                  <a href={social.youtube || '#'} data-social="youtube">
                    <i className="flaticon-youtube"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="header-bottom-bg-wrapper to-be-sticky">
        <div className="ul-header-bottom">
          <div className="ul-header-bottom-wrapper ul-header-container">
            <div className="logo-container">
              <a href="/" className="d-inline-block">
                <img
                  src={asset(logo) || '/assets/img/logo-dark.svg'}
                  alt="logo"
                  className="logo"
                  data-logo="dark"
                />
              </a>
            </div>
            {/* header nav */}
            <div className="ul-header-nav-wrapper">
              <div className="to-go-to-sidebar-in-mobile">
                <nav className="ul-header-nav">
                  <a href="/">Home</a>
                  <a href="/about">About</a>
                  <div className="has-sub-menu">
                    <a role="button">Shop</a>
                    <div className="ul-header-submenu">
                      <ul>
                        <li>
                          <a href="/shop">Shop</a>
                        </li>
                        {fullNav && (
                          <li>
                            <a href="/shop-details">Shop Details</a>
                          </li>
                        )}
                        <li>
                          <a href="/cart">Cart</a>
                        </li>
                        <li>
                          <a href="/checkout">Checkout</a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="has-sub-menu">
                    <a role="button">Pages</a>
                    <div className="ul-header-submenu">
                      <ul>
                        {fullNav && (
                          <li>
                            <a href="/menu-1">Menu Style 1</a>
                          </li>
                        )}
                        <li>
                          <a href="/menu-2">{menuLabel}</a>
                        </li>
                        <li>
                          <a href="/reservation">Reservation</a>
                        </li>
                        <li>
                          <a href="/services">Services</a>
                        </li>
                        {fullNav && (
                          <>
                            <li>
                              <a href="/chef">Our Chef</a>
                            </li>
                            <li>
                              <a href="/gallery">Gallery</a>
                            </li>
                            <li>
                              <a href="/testimonials">Testimonials</a>
                            </li>
                          </>
                        )}
                        <li>
                          <a href="/faq">FAQ</a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div>
                    <a href="/faq" role="button">
                      FAQ'S
                    </a>
                  </div>
                  <a href="/contact">Contact</a>
                </nav>
              </div>
            </div>
            {/* actions */}
            <div className="ul-header-actions">
              <button className="ul-header-search-opener">
                <i className="flaticon-search"></i>
              </button>
              <button>
                <i className="flaticon-grocery-store"></i>
              </button>
              <a href="/shop" className="ul-btn d-sm-inline-flex d-none">
                order now <i className="flaticon-right"></i>
              </a>
              {bookTableHref && (
                <a href={bookTableHref} className="ul-btn ul-btn--2 d-sm-inline-flex d-none">
                  book table <i className="flaticon-right"></i>
                </a>
              )}
              <button className="ul-header-sidebar-opener d-lg-none d-inline-flex">
                <i className="flaticon-menu"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
