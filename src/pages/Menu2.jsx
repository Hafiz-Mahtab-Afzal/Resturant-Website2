import { useContent, asset } from '../content/content.js';
import MenuItem from '../components/MenuItem.jsx';
import DinnerMenuItem from '../components/DinnerMenuItem.jsx';
import OpeningTimeTable from '../components/OpeningTimeTable.jsx';

export default function Menu2() {
  const { menu = {} } = useContent();

  return (
    <>
      {/* BREADCRUMB SECTION START */}
      <div className="ul-breadcrumb">
        <div className="wow animate__fadeInUp">
          <h2 className="ul-breadcrumb-title">Menu Style 2</h2>
          <div className="ul-breadcrumb-nav">
            <a href="/">Home</a>
            <span className="separator">/</span>
            <span className="current-page">Menu Style 2</span>
          </div>
        </div>
      </div>
      {/* BREADCRUMB SECTION END */}
      {/* LUNCH DELIGHTS SECTION START */}
      <section className="ul-inner-menu ul-section-spacing">
        <div className="ul-container wow animate__fadeInUp">
          <h2 className="ul-section-title ul-inner-menu-2-title">Special Plates</h2>
          <div className="row ul-bs-row row-cols-md-2 row-cols-1" id="lunch-delights-list">
            {(menu.lunchDelights || []).map((item) => (
              <MenuItem
                key={item.id}
                id={item.id}
                image={asset(item.image)}
                title={item.title}
                subtitle={item.subtitle}
                price={item.price}
              />
            ))}
          </div>
        </div>
      </section>
      {/* LUNCH DELIGHTS SECTION END */}
      {/* DINNER DELIGHTS SECTION START */}
      <section className="ul-inner-menu ul-inner-menu-2-dinner ul-section-spacing">
        <h2 className="ul-section-title ul-inner-menu-2-title">Chef Specials</h2>
        <div className="ul-inner-menu-2-dinner-content wow animate__fadeInUp">
          <div className="ul-container">
            <div className="row ul-bs-row row-cols-md-2 row-cols-1" id="dinner-delights-list">
              {(menu.dinnerDelights || []).map((item) => (
                <DinnerMenuItem
                  key={item.id}
                  id={item.id}
                  image={asset(item.image)}
                  title={item.title}
                  subtitle={item.subtitle}
                  price={item.price}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* DINNER DELIGHTS SECTION END */}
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
      {/* DISCOUNT SECTION START */}
      <section className="ul-discount-2 ul-section-spacing">
        <div className="ul-container wow animate__fadeInUp">
          <div className="ul-discount-2-wrapper ul-section-spacing">
            <div className="row g-0 align-items-center">
              {/* booking form */}
              <div className="col-lg-5 col-12">
                <div className="ul-discount-2-img">
                  <img src="/assets/img/discount-2-img.png" alt="Image" className="main-img" />
                </div>
              </div>
              {/* opening time */}
              <div className="col-lg-7 col-12">
                <div className="ul-discount-2-txt">
                  <span className="ul-section-sub-title">
                    <i className="flaticon-tray"></i>
                    {' '}Spatial Offer{' '}
                    <i className="flaticon-tray"></i>
                  </span>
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
                  <a href="/shop" className="ul-btn">
                    Order Now{' '}
                    <i className="flaticon-right"></i>
                  </a>
                </div>
              </div>
            </div>
            {/* vectors */}
            <div className="ul-discount-2-vectors">
              <img src="/assets/img/discount-2-vector.png" alt="vector" className="vector-1" />
              <img src="/assets/img/discount-2-vector-2.png" alt="vector" className="vector-2" />
              <img src="/assets/img/discount-2-vector-3.png" alt="vector" className="vector-3" />
            </div>
          </div>
        </div>
      </section>
      {/* DISCOUNT SECTION END */}
    </>
  );
}
