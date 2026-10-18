import { useContent, asset } from '../content/content.js';
import MenuItem from '../components/MenuItem.jsx';
import OpeningTimeTable from '../components/OpeningTimeTable.jsx';

const MENU_TABS = [
  { id: 'fast-food', label: 'Kebabs & Grill', key: 'fastFood' },
  { id: 'drink-juice', label: 'Meal Deals', key: 'drinkJuice' },
  { id: 'pizza', label: 'Italian Pizzas', key: 'pizza' },
  { id: 'pasta', label: 'Burgers & Fast Food', key: 'pasta' },
];

export default function Menu1() {
  const { menu = {} } = useContent();

  return (
    <>
      {/* BREADCRUMB SECTION START */}
      <div className="ul-breadcrumb">
        <div className="wow animate__fadeInUp">
          <h2 className="ul-breadcrumb-title">Menu</h2>
          <div className="ul-breadcrumb-nav">
            <a href="/">Home</a>
            <span className="separator">/</span>
            <span className="current-page">Menu</span>
          </div>
        </div>
      </div>
      {/* BREADCRUMB SECTION END */}
      {/* MENU SERCTION START */}
      <section className="ul-inner-menu ul-section-spacing">
        {/* <div class="ul-container"> */}
        <div className="ul-menus-tabs-wrapper">
          <div>
            <div className="ul-menus-tab-navs pt-0">
              {MENU_TABS.map((tab, i) => (
                <button
                  key={tab.id}
                  data-tab={`${tab.id}-tab`}
                  className={`tab-nav${i === 0 ? ' active' : ''}`}
                >
                  <span className="txt">{tab.label}</span>
                </button>
              ))}
            </div>
            <div className="tabs pb-0">
              {MENU_TABS.map((tab, i) => (
                <div
                  key={tab.id}
                  className={`ul-tab ul-menu-tab${i === 0 ? ' active' : ''}`}
                  id={`${tab.id}-tab`}
                >
                  <div className="row ul-bs-row row-cols-md-2 row-cols-1" id={`${tab.id}-list`}>
                    {(menu[tab.key] || []).map((item) => (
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
              ))}
            </div>
          </div>
        </div>
        {/* </div> */}
      </section>
      {/* MENU SERCTION END */}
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
                  {' '}It is a long established fact that a reader will be distracted lorem the readable content of a page when looking{' '}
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
    </>
  );
}
