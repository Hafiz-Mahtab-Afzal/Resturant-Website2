import { useContent, asset } from '../content/content.js';

/** Mobile off-canvas sidebar. The nav itself is moved in here by initTemplate. */
export default function Sidebar() {
  const { logo, social_links: social = {} } = useContent();

  return (
    <div className="ul-sidebar">
      {/* header */}
      <div className="ul-sidebar-header">
        <div className="ul-sidebar-header-logo">
          <a href="/">
            <img src={asset(logo) || '/assets/img/logo-dark.svg'} alt="logo" className="logo" data-logo="dark" />
          </a>
        </div>
        {/* sidebar closer */}
        <button className="ul-sidebar-closer">
          <i className="flaticon-close"></i>
        </button>
      </div>
      <div className="ul-sidebar-header-nav-wrapper d-block d-lg-none"></div>
      {/* sidebar footer */}
      <div className="ul-sidebar-footer">
        <span className="ul-sidebar-footer-title">Follow us</span>
        <div className="ul-sidebar-footer-social">
          <a href={social.facebook || '#'} data-social="facebook">
            <i className="flaticon-facebook"></i>
          </a>
          <a href={social.twitter || '#'} data-social="twitter">
            <i className="flaticon-twitter"></i>
          </a>
          <a href={social.instagram || '#'} data-social="instagram">
            <i className="flaticon-instagram"></i>
          </a>
          <a href={social.youtube || '#'} data-social="youtube">
            <i className="flaticon-youtube"></i>
          </a>
        </div>
      </div>
    </div>
  );
}
