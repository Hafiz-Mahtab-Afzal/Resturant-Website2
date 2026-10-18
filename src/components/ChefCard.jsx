/** Chef grid card, shared by the chef page and the about page's featured trio. */
export default function ChefCard({ image, name, subtitle }) {
  return (
    <div className="col">
      <div className="ul-chef-card">
        <div className="ul-chef-card-img">
          <img src={image} alt="chef Image" />
        </div>

        <div className="ul-chef-card-txt">
          <h4 className="ul-chef-card-title">{name}</h4>
          <span className="ul-chef-card-subtitle">{subtitle}</span>
        </div>
        <div className="ul-chef-card-social">
          <div className="ul-chef-card-social-links">
            <a href="#" className="">
              <i className="flaticon-linkedin-big-logo"></i>
            </a>
            <a href="#" className="">
              <i className="flaticon-instagram"></i>
            </a>
            <a href="#" className="">
              <i className="flaticon-youtube"></i>
            </a>
          </div>
          <span className="ul-chef-card-social-title">Share</span>
        </div>
      </div>
    </div>
  );
}
