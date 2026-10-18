import OpeningTimeTable from '../components/OpeningTimeTable.jsx';

export default function Reservation() {
  return (
    <>
      {/* BREADCRUMB SECTION START */}
      <div className="ul-breadcrumb">
        <div className="wow animate__fadeInUp">
          <h2 className="ul-breadcrumb-title">Reservation</h2>
          <div className="ul-breadcrumb-nav">
            <a href="/">Home</a>
            <span className="separator">/</span>
            <span className="current-page">Reservation</span>
          </div>
        </div>
      </div>
      {/* BREADCRUMB SECTION END */}
      {/* DISCOUNT SECTION START */}
      <section className="ul-discount ul-section-spacing">
        <div className="ul-container wow animate__fadeInUp">
          <div className="row g-4">
            {/* txt */}
            <div className="col-md-5">
              <div className="ul-discount-txt">
                <span className="ul-section-sub-title ul-section-sub-title--2">
                  <i className="flaticon-tray"></i>
                  {' '}Enjoy Our Dishes{' '}
                  <i className="flaticon-tray"></i>
                </span>
                <h2 className="ul-section-title">We serve and deliver delectable food.</h2>
                <span className="ul-discount-second-title">What Are The Restaurant’s Operating Hours?</span>
                <p className="ul-section-descr">
                  It is a long established fact that a reader will be distracted lorem the readable content of a page when looking{' '}
                </p>
                <div className="ul-discount-countdown">
                  <h3 className="ul-discount-countdown-title">Get Discount Every Item</h3>
                  <div className="ul-countdown">
                    <div className="ul-countdown-item">
                      <span className="number days">20</span>
                      <span className="label">Days</span>
                    </div>
                    <div className="ul-countdown-item">
                      <span className="number hours">48</span>
                      <span className="label">hrs</span>
                    </div>
                    <div className="ul-countdown-item">
                      <span className="number minutes">16</span>
                      <span className="label">mins</span>
                    </div>
                    <div className="ul-countdown-item">
                      <span className="number seconds">38</span>
                      <span className="label">secs</span>
                    </div>
                  </div>
                </div>
                <a href="#" className="ul-btn ul-btn--2">
                  Order Now{' '}
                  <i className="flaticon-right"></i>
                </a>
              </div>
            </div>
            {/* image */}
            <div className="col-md-7">
              <div className="ul-discount-img">
                <img src="/assets/img/discount-img.jpg" alt="Image" className="main-img" />
                <img src="/assets/img/discount-product-img.png" alt="Discount Product" className="ul-discount-product-img" />
                <img src="/assets/img/discount-sticker.png" alt="Discount Sticker" className="discount-sticker" />
              </div>
            </div>
          </div>
        </div>
        {/* vector */}
        <img src="/assets/img/discount-vector.png" alt="Vector Image" className="ul-discount-vector wow animate__fadeInRight" />
      </section>
      {/* DISCOUNT SECTION END */}
      {/* BOOKING SECTION START */}
      <section className="ul-booking-2 ul-section-spacing">
        <div className="ul-container">
          <div className="ul-booking-2-wrapper">
            <div className="row g-0">
              {/* booking form */}
              <div className="col-md-7">
                <div className="ul-booking-2-form-wrapper">
                  <div className="ul-booking-2-form-heading">
                    <span className="ul-section-sub-title">
                      <i className="flaticon-tray"></i>
                      {' '}Book your seat{' '}
                      <i className="flaticon-tray"></i>
                    </span>
                    <h2 className="ul-section-title">Excellent Service Each and Every Time</h2>
                  </div>
                  <form action="#" className="ul-booking-2-form" onSubmit={(e) => e.preventDefault()}>
                    <div className="row g-3">
                      <div className="col-6 col-xxs-12">
                        <input type="text" name="name" id="name" placeholder="Name" />
                      </div>
                      <div className="col-6 col-xxs-12">
                        <input type="email" name="email" id="email" placeholder="Email" />
                      </div>
                      <div className="col-6 col-xxs-12">
                        <input type="datetime-local" name="date-time" id="date-time" />
                      </div>
                      <div className="col-6 col-xxs-12">
                        <select name="guest" id="booking-guest-select">
                          <option data-placeholder="true">Guest</option>
                          <option value="2">2</option>
                          <option value="1">1</option>
                          <option value="0">0</option>
                        </select>
                      </div>
                      <div className="col-12">
                        <textarea name="message" id="message" placeholder="Message"></textarea>
                      </div>
                      <div className="col-12">
                        <button type="submit" className="ul-btn">MAKE A RESERVATION</button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
              {/* opening time */}
              <div className="col-md-5">
                <div className="ul-booking-2-opening-time">
                  <div className="heading">
                    <span className="ul-section-sub-title">
                      <i className="flaticon-tray"></i>
                      {' '}Reservation{' '}
                      <i className="flaticon-tray"></i>
                    </span>
                    <h2 className="ul-section-title">Opening Time</h2>
                    <img src="/assets/img/time-vector.svg" alt="vector" className="ul-booking-2-vector" />
                  </div>
                  <OpeningTimeTable />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* BOOKING SECTION END */}
      {/* SUB BANNER SECTION START */}
      <section className="ul-inner-sub-banners ul-section-spacing">
        <div className="ul-inner-sub-banners-container">
          <div className="row row-cols-xl-3 row-cols-md-2 row-cols-1 ul-bs-row">
            {/* single card */}
            <div className="col">
              <div className="ul-inner-sub-banner">
                <div className="ul-inner-sub-banner-txt">
                  <span className="ul-inner-sub-banner-sub-title">Start Price $25</span>
                  <h4 className="ul-inner-sub-banner-title">Today Spacial Food</h4>
                  <p className="ul-inner-sub-banner-descr">Limits Time Offer</p>
                  <a href="/shop" className="ul-inner-sub-banner-btn">
                    Order Now{' '}
                    <i className="flaticon-right"></i>
                  </a>
                </div>
                <div className="ul-inner-sub-banner-img">
                  <img src="/assets/img/sub-banner-1-img.png" alt="Image" className="main-img" />
                  <img src="/assets/img/sub-banner-img-vector-1.png" alt="vector" className="vector-1" />
                  <img src="/assets/img/discount-2-vector.png" alt="vector" className="vector-2" />
                </div>
                {/* vector */}
                <img src="/assets/img/inner-cta-vector-1.png" alt="Vector" className="ul-inner-sub-banner-vector" />
              </div>
            </div>
            {/* single card */}
            <div className="col">
              <div className="ul-inner-sub-banner ul-inner-sub-banner--2">
                <div className="ul-inner-sub-banner-txt">
                  <span className="ul-inner-sub-banner-sub-title">Start Price $25</span>
                  <h4 className="ul-inner-sub-banner-title">Today Spacial Food</h4>
                  <p className="ul-inner-sub-banner-descr">Limits Time Offer</p>
                  <a href="/shop" className="ul-inner-sub-banner-btn">
                    Order Now{' '}
                    <i className="flaticon-right"></i>
                  </a>
                </div>
                <div className="ul-inner-sub-banner-img">
                  <img src="/assets/img/sub-banner-2-img.png" alt="Image" className="main-img" />
                  <img src="/assets/img/sub-banner-img-vector-1.png" alt="vector" className="vector-1" />
                  <img src="/assets/img/discount-2-vector.png" alt="vector" className="vector-2" />
                </div>
                {/* vector */}
                <img src="/assets/img/inner-cta-vector-1.png" alt="Vector" className="ul-inner-sub-banner-vector" />
              </div>
            </div>
            {/* single card */}
            <div className="col">
              <div className="ul-inner-sub-banner ul-inner-sub-banner--3">
                <div className="ul-inner-sub-banner-txt">
                  <span className="ul-inner-sub-banner-sub-title">Start Price $25</span>
                  <h4 className="ul-inner-sub-banner-title">Today Spacial Food</h4>
                  <p className="ul-inner-sub-banner-descr">Limits Time Offer</p>
                  <a href="/shop" className="ul-inner-sub-banner-btn">
                    Order Now{' '}
                    <i className="flaticon-right"></i>
                  </a>
                </div>
                <div className="ul-inner-sub-banner-img">
                  <img src="/assets/img/sub-banner-3-img.png" alt="Image" className="main-img" />
                  <img src="/assets/img/sub-banner-img-vector-1.png" alt="vector" className="vector-1" />
                  <img src="/assets/img/discount-2-vector.png" alt="vector" className="vector-2" />
                </div>
                {/* vector */}
                <img src="/assets/img/inner-cta-vector-1.png" alt="Vector" className="ul-inner-sub-banner-vector" />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* SUB BANNER SECTION END */}
    </>
  );
}
