export default function Services() {
  return (
    <>
      {/* BREADCRUMB SECTION START */}
      <div className="ul-breadcrumb">
        <div className="wow animate__fadeInUp">
          <h2 className="ul-breadcrumb-title">Our Services</h2>
          <div className="ul-breadcrumb-nav">
            <a href="/">Home</a>
            <span className="separator">/</span>
            <span className="current-page">Our Services</span>
          </div>
        </div>
      </div>
      {/* BREADCRUMB SECTION END */}
      {/* SERVICES SECTION START */}
      <section className="ul-services ul-section-spacing">
        <div className="ul-container">
          <div className="row ul-bs-row row-cols-md-3 row-cols-2 row-cols-xxs-1">
            {/* single card */}
            <div className="col">
              <div className="ul-service">
                <div className="ul-service-icon">
                  <i className="flaticon-restaurant"></i>
                </div>
                <span className="ul-service-title">VIP Dining</span>
                <p className="ul-service-descr">
                  It is a long established fact that a reader will be distracted lorem the readable content of a page when looking{' '}
                </p>
              </div>
            </div>
            {/* single card */}
            <div className="col">
              <div className="ul-service">
                <div className="ul-service-icon">
                  <i className="flaticon-wine"></i>
                </div>
                <span className="ul-service-title">Wine and Beverage</span>
                <p className="ul-service-descr">
                  It is a long established fact that a reader will be distracted lorem the readable content of a page when looking{' '}
                </p>
              </div>
            </div>
            {/* single card */}
            <div className="col">
              <div className="ul-service">
                <div className="ul-service-icon">
                  <i className="flaticon-video-streaming"></i>
                </div>
                <span className="ul-service-title">Live Entertainment</span>
                <p className="ul-service-descr">
                  It is a long established fact that a reader will be distracted lorem the readable content of a page when looking{' '}
                </p>
              </div>
            </div>
            {/* single card */}
            <div className="col">
              <div className="ul-service">
                <div className="ul-service-icon">
                  <i className="flaticon-food-delivery"></i>
                </div>
                <span className="ul-service-title">Online Delivery</span>
                <p className="ul-service-descr">
                  It is a long established fact that a reader will be distracted lorem the readable content of a page when looking{' '}
                </p>
              </div>
            </div>
            {/* single card */}
            <div className="col">
              <div className="ul-service">
                <div className="ul-service-icon">
                  <i className="flaticon-drive-thru"></i>
                </div>
                <span className="ul-service-title">Drive Thru</span>
                <p className="ul-service-descr">
                  It is a long established fact that a reader will be distracted lorem the readable content of a page when looking{' '}
                </p>
              </div>
            </div>
            {/* single card */}
            <div className="col">
              <div className="ul-service">
                <div className="ul-service-icon">
                  <i className="flaticon-wifi-router"></i>
                </div>
                <span className="ul-service-title">Free WIFI</span>
                <p className="ul-service-descr">
                  It is a long established fact that a reader will be distracted lorem the readable content of a page when looking{' '}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* SERVICES SECTION END */}
      {/* SPECIALITY SECTION START */}
      <section className="ul-specialities ul-section-spacing">
        <div className="ul-container">
          <div className="row ul-bs-row">
            {/* img */}
            <div className="col-xl-7 col-lg-6">
              <div className="ul-specialities-img">
                <img src="/assets/img/speciality-img-bg.svg" alt="Background Shape" className="bg-shape" />
                <img src="/assets/img/specialities-img.png" alt="Image" className="main-img" />
                <img src="/assets/img/banner-vector-2.png" alt="vector" className="vector" />
              </div>
            </div>
            {/* txt */}
            <div className="col-xl-5 col-lg-6">
              <div className="ul-specialities-txt">
                <span className="ul-section-sub-title">
                  <i className="flaticon-tray"></i>
                  {' '}WE PUT 100% OF LOVE AND DEDICATION
                </span>
                <h2 className="ul-section-title">Creating the Best Dining Experience for Families.</h2>
                <p className="ul-section-descr">
                  Every dish is not just prepared it's a crafted with a savor the a utmost precision and a deep understanding sdf of flavor harmony.
                </p>
                <ul className="ul-specialities-list">
                  <li className="ul-speciality">
                    <i className="flaticon-checked"></i>
                    <span className="txt">Additional charge for premium toppings</span>
                  </li>
                  <li className="ul-speciality">
                    <i className="flaticon-checked"></i>
                    <span className="txt">Minimum of 2 required.</span>
                  </li>
                  <li className="ul-speciality">
                    <i className="flaticon-checked"></i>
                    <span className="txt">Premium toppings are fixed</span>
                  </li>
                </ul>
                <a href="/about" className="ul-btn ul-btn--2">
                  Know More{' '}
                  <i className="flaticon-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* SPECIALITY SECTION END */}
    </>
  );
}
