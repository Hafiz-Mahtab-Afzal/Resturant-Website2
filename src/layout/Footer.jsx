import { useContent, asset, route } from '../content/content.js';

/**
 * Site footer.
 *
 * The original template's pages do not all ship the same footer markup, so the
 * differences are props and every route renders exactly what its HTML
 * counterpart did:
 *  - `logoWide`   the homepage's wider logo (`width-100`)
 *  - `brandedLogo` whether the logo carries `data-logo` and so gets swapped for
 *                  the restaurant's logo from content.json (menu-1 and menu-2
 *                  are missing the attribute and keep the template's own SVG)
 *  - `faqCurly`   "FAQ’S" with a typographic apostrophe instead of "FAQ'S"
 *  - `copyrightLead` a leading space before the © in the copyright line
 */
export default function Footer({
  logoWide = false,
  brandedLogo = true,
  faqCurly = false,
  copyrightLead = false,
}) {
  const {
    logo,
    footer_about: footerAbout,
    footer_menu_links: footerMenuLinks = [],
    hours_weekday: hoursWeekday,
    hours_saturday: hoursSaturday,
    restaurant_name: restaurantName,
    social_links: social = {},
  } = useContent();

  return (
    <footer className="ul-footer">
      <div className="ul-footer-top">
        <div className="ul-container">
          <div className="ul-footer-top-wrapper wow animate__fadeInUp">
            <div className="ul-footer-about">
              <a href="/">
                <img
                  src={brandedLogo ? asset(logo) || '/assets/img/logo.svg' : '/assets/img/logo.svg'}
                  className={logoWide ? 'width-100' : undefined}
                  alt="logo"
                  data-logo={brandedLogo ? 'light' : undefined}
                />
              </a>
              <p className="ul-footer-about-txt" id="footer-about-txt">
                {footerAbout}
              </p>
              <div className="ul-footer-socials">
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
            <div className="ul-footer-widget">
              <h3 className="ul-footer-widget-title">Quick Links</h3>
              <div className="ul-footer-widget-links">
                <a href="/about">About Us</a>
                <a href="/services">Our Services</a>
                {/* the template links to a blog.html page it never shipped */}
                <a href="blog.html">Our Blogs</a>
                <a href="/faq">{faqCurly ? 'FAQ’S' : "FAQ'S"}</a>
                <a href="/contact">Contact Us</a>
              </div>
            </div>
            <div className="ul-footer-widget">
              <h3 className="ul-footer-widget-title">Our Menu</h3>
              <div className="ul-footer-widget-links" id="footer-menu-links">
                {footerMenuLinks.map((item, i) => (
                  <a key={`${item.label}-${i}`} href={route(item.link)}>
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
            <div className="ul-footer-widget ul-nwsltr-widget">
              <h3 className="ul-footer-widget-title">Newsletter</h3>
              <div className="ul-footer-widget-links">
                <span>
                  Monday – Friday :{' '}
                  <span className="colored" id="footer-hours-weekday">
                    {hoursWeekday}
                  </span>
                </span>
                <span>
                  Saturday :{' '}
                  <span className="colored" id="footer-hours-saturday">
                    {hoursSaturday}
                  </span>
                </span>
              </div>
              <form action="#" className="ul-nwsltr-form" onSubmit={(e) => e.preventDefault()}>
                <div className="top">
                  <input
                    type="email"
                    name="email"
                    id="nwsltr-email"
                    placeholder="Your Email Address"
                    className="ul-nwsltr-input"
                  />
                  <button type="submit">
                    <i className="flaticon-arrow"></i>
                  </button>
                </div>
                <div className="agreement">
                  <label htmlFor="nwsltr-agreement" className="ul-checkbox-wrapper">
                    <input type="checkbox" name="agreement" id="nwsltr-agreement" hidden />
                    <span className="ul-checkbox">
                      <i className="flaticon-checked"></i>
                    </span>
                    <span className="ul-checkbox-txt">
                      I agree with the <a href="#">Privacy Policy</a>
                    </span>
                  </label>
                </div>
              </form>
            </div>
          </div>
        </div>
        {/* vector */}
        <div className="ul-footer-vectors">
          <img src="/assets/img/footer-vector-1.svg" alt="Footer Image" className="ul-footer-vector-1" />
          <img src="/assets/img/footer-vector-2.svg" alt="Footer Image" className="ul-footer-vector-2" />
          <img src="/assets/img/footer-vector-3.svg" alt="Footer Image" className="ul-footer-vector-3" />
        </div>
      </div>
      {/* footer bottom */}
      <div className="ul-footer-bottom">
        <div className="ul-container">
          <div className="ul-footer-bottom-wrapper">
            <p className="copyright-txt">
              {copyrightLead ? ' ' : ''}© {new Date().getFullYear()}{' '}
              <span id="footer-restaurant-name">{restaurantName}</span>. All rights reserved{' '}
            </p>
            <div className="ul-footer-bottom-nav">
              <a href="#">Terms &amp; Conditions</a>
              <a href="#">Privacy Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
