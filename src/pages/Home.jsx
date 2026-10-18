import { useContent, asset, mapEmbedUrl } from '../content/content.js';
import FoodCard from '../components/FoodCard.jsx';
import MenuItem from '../components/MenuItem.jsx';
import MenusTitleSlider from '../components/MenusTitleSlider.jsx';
import TestimonialSlider from '../components/TestimonialSlider.jsx';

const BANNER_SLIDES = 3;
const DEFAULT_FOOD_IMAGES = [
  '/assets/img/food-1.png',
  '/assets/img/food-2.png',
  '/assets/img/food-3.png',
];

/** The foods slider needs at least 8 slides to loop smoothly, so short
 *  content.json lists are cycled, exactly as the original template did. */
function buildFoodSlides(foods) {
  if (!foods.length) return [];
  const count = Math.max(8, foods.length);
  return Array.from({ length: count }, (_, i) => {
    const food = foods[i % foods.length];
    return {
      ...food,
      key: `${food.id}-${i}`,
      image: food.image?.trim()
        ? asset(food.image)
        : DEFAULT_FOOD_IMAGES[i % DEFAULT_FOOD_IMAGES.length],
    };
  });
}

const MENU_TABS = [
  { id: 'fast-food', label: 'Kebabs & Grill', key: 'fastFood' },
  { id: 'drink-juice', label: 'Meal Deals', key: 'drinkJuice' },
  { id: 'pizza', label: 'Italian Pizzas', key: 'pizza' },
  { id: 'pasta', label: 'Burgers & Fast Food', key: 'pasta' },
];

export default function Home() {
  const {
    foods = [],
    menu = {},
    testimonials = [],
    address,
    video_url: videoUrl,
  } = useContent();

  const foodSlides = buildFoodSlides(foods);

  return (
    <>
      {/* BANNER SECTION */}
      <section className="ul-banner">
        {/* top */}
        <div className="top">
          <div className="row gy-4 row-cols-md-2 row-cols-1 align-items-center flex-column-reverse flex-md-row">
            {/* banner text */}
            <div className="col">
              <div className="ul-banner-txt">
                <div className="ul-banner-txt-slider swiper">
                  <div className="swiper-wrapper">
                    {Array.from({ length: BANNER_SLIDES }, (_, i) => (
                      <div className="swiper-slide" key={i}>
                        <div className="ul-banner-txt-slide">
                          <div className="wow animate__fadeInUp">
                            <span className="ul-banner-sub-title">Good Food, Good Mood</span>
                            <h1 className="ul-banner-title">
                              {' '}Fresh Meals,{' '}
                              <img src="/assets/img/banner-txt-img.jpg" alt="Image" />
                              {' '}Made With Love{' '}
                            </h1>
                            <p className="ul-banner-descr">
                              {' '}From stone-baked pizzas to juicy burgers and charcoal-grilled
                              kebabs, every dish is prepared fresh to order with quality
                              ingredients, so every visit tastes better than the last.{' '}
                            </p>
                            <div className="ul-banner-btns">
                              <a href="/shop" className="ul-btn">
                                order now <i className="flaticon-right"></i>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* img */}
            <div className="col">
              <div className="ul-banner-img wow animate__fadeInRight">
                <div className="ul-banner-img-slider swiper">
                  <div className="swiper-wrapper">
                    {Array.from({ length: BANNER_SLIDES }, (_, i) => (
                      <div className="swiper-slide" key={i}>
                        <img src="/assets/img/banner-img-1.png" alt="Banner Image" />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="ul-banner-img-slider-dots"></div>
              </div>
            </div>
          </div>
        </div>
        {/* bottom */}
        <div className="bottom">
          <div className="ul-banner-txt-slider-pagination"></div>
          <div className="ul-banner-txt-slider-nav">
            <button className="prev">
              <i className="flaticon-left-arrow"></i>
            </button>
            <button className="next">
              <i className="flaticon-right-arrow-3"></i>
            </button>
          </div>
        </div>
        {/* vector */}
        <div className="ul-banner-vectors">
          <img
            src="/assets/img/banner-vector-1.png"
            alt="vector"
            className="vector-1 wow animate__fadeInLeft"
          />
          <img
            src="/assets/img/banner-vector-2.png"
            alt="vector"
            className="vector-2 wow animate__fadeInLeft"
          />
          <img
            src="/assets/img/banner-vector-3.png"
            alt="vector"
            className="vector-3 wow animate__fadeInRight"
          />
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="ul-about ul-section-spacing wow animate__fadeInUp">
        <div className="ul-container">
          <div className="row row-cols-xxl-2 row-cols-1 align-items-center gy-4">
            <div className="col-xl-5 col-lg-4 col-md-5 col">
              <div className="ul-about-imgs">
                <div className="vector-img">
                  <img src="/assets/img/about-img-1.jpg" alt="Image" />
                </div>
                <img src="/assets/img/about-img-2.jpg" alt="Image" />
              </div>
            </div>
            {/* txt */}
            <div className="col-xl-7 col-lg-8 col-md-7 col">
              <div className="ul-about-txt">
                <span className="ul-section-sub-title ul-section-sub-title--2">
                  <i className="flaticon-tray"></i> About US <i className="flaticon-tray"></i>
                </span>
                <h2 className="ul-section-title">A Taste Crafted With Passion</h2>
                <p className="ul-section-descr">
                  {' '}Every pizza, burger and grill is made with care, using fresh ingredients and
                  trusted recipes to bring you a warm, memorable dining experience.{' '}
                </p>
                <div className="ul-about-list">
                  <div className="ul-about-list-item">
                    <div className="icon">
                      <i className="flaticon-quality"></i>
                    </div>
                    <div className="txt">
                      <h3 className="ul-about-list-item-title">Super Quality Food</h3>
                      <p className="ul-about-list-item-descr">
                        {' '}Fresh ingredients, tasty food and friendly service{' '}
                      </p>
                    </div>
                  </div>
                  <div className="ul-about-list-item">
                    <div className="icon">
                      <i className="flaticon-chef"></i>
                    </div>
                    <div className="txt">
                      <h3 className="ul-about-list-item-title">Qualified Chef</h3>
                      <p className="ul-about-list-item-descr">
                        {' '}Experienced chefs preparing every dish fresh to order{' '}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="ul-about-author">
                  <div className="left">
                    <div className="ul-about-author-img">
                      <img src="/assets/img/author.png" alt="Author Image" />
                    </div>
                    <div className="author-txt">
                      <span className="ul-about-author-title">Founder</span>
                      <h3 className="ul-about-author-name">Ahmed Khan</h3>
                    </div>
                  </div>
                  <div className="right">
                    <img src="/assets/img/signature.png" alt="signature" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* vector */}
        <div className="ul-about-vectors">
          <img
            src="/assets/img/about-vector-1.png"
            alt="vector"
            className="vector-1 wow animate__fadeInLeft"
          />
          <img
            src="/assets/img/about-vector-2.png"
            alt="vector"
            className="vector-2 wow animate__fadeInRight"
          />
        </div>
      </section>

      {/* FOODS SECTION */}
      <section className="ul-foods ul-section-spacing">
        {/* heading */}
        <div className="ul-container">
          <div className="ul-section-heading justify-content-center text-center">
            <div>
              <span className="ul-section-sub-title">
                <i className="flaticon-tray"></i>
                <span className="txt">Best Food</span>
                <i className="flaticon-tray"></i>
              </span>
              <h2 className="ul-section-title">Popular Food Items</h2>
            </div>
          </div>
        </div>
        {/* foods slider */}
        <div className="ul-foods-container wow animate__fadeInUp">
          <div className="ul-foods-slider swiper">
            <div className="swiper-wrapper" id="foods-list">
              {foodSlides.map((food) => (
                <div className="swiper-slide" key={food.key}>
                  <FoodCard
                    id={food.id}
                    image={food.image}
                    title={food.title}
                    description={food.description}
                    price={food.price}
                  />
                </div>
              ))}
            </div>
            <div className="ul-foods-slider-pagination d-none"></div>
          </div>
        </div>
      </section>

      {/* VIDEO AREA */}
      <div className="ul-container">
        <div className="ul-video wow animate__fadeInUp">
          <img src="/assets/img/video-cover.jpg" alt="Video Cover" />
          <a
            href={videoUrl || '#'}
            data-fslightbox="video"
            className="ul-video-btn"
            id="video-link"
          >
            <i className="flaticon-play"></i>
            <img src="/assets/img/video-round-txt.png" alt="Video Button Round Text" />
          </a>
        </div>
      </div>

      {/* DISCOUNT SECTION */}
      <section className="ul-discount ul-section-spacing">
        <div className="ul-container wow animate__fadeInUp">
          <div className="row g-4">
            {/* txt */}
            <div className="col-md-5">
              <div className="ul-discount-txt">
                <span className="ul-section-sub-title ul-section-sub-title--2">
                  <i className="flaticon-tray"></i> Enjoy Our Dishes{' '}
                  <i className="flaticon-tray"></i>
                </span>
                <h2 className="ul-section-title">We serve and deliver delectable food.</h2>
                <span className="ul-discount-second-title">Hot, Fresh &amp; Made To Order</span>
                <p className="ul-section-descr">
                  {' '}Fresh pizzas, juicy burgers and sizzling grills at special prices. Order
                  today and enjoy great deals on your favourite meals.{' '}
                </p>
                <div className="ul-discount-countdown">
                  <h3 className="ul-discount-countdown-title">Limited Time Offer On Every Item</h3>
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
                  Order Now <i className="flaticon-right"></i>
                </a>
              </div>
            </div>
            {/* image */}
            <div className="col-md-7">
              <div className="ul-discount-img">
                <img src="/assets/img/discount-img.jpg" alt="Image" className="main-img" />
                <img
                  src="/assets/img/discount-product-img.png"
                  alt="Discount Product"
                  className="ul-discount-product-img"
                />
                <img
                  src="/assets/img/discount-sticker.png"
                  alt="Discount Sticker"
                  className="discount-sticker"
                />
              </div>
            </div>
          </div>
        </div>
        {/* vector */}
        <img
          src="/assets/img/discount-vector.png"
          alt="Vector Image"
          className="ul-discount-vector wow animate__fadeInRight"
        />
      </section>

      {/* MENU SECTION */}
      <section className="ul-menus ul-section-spacing">
        {/* sub title */}
        <div className="ul-container">
          <div className="ul-section-heading justify-content-center text-center">
            <div>
              <span className="ul-section-sub-title">
                <i className="flaticon-tray"></i> our special menu{' '}
                <i className="flaticon-tray"></i>
              </span>
            </div>
          </div>
        </div>
        {/* section title slider */}
        <MenusTitleSlider />
        {/* menu */}
        <div className="ul-menus-tabs-wrapper">
          <div>
            <div className="ul-menus-tab-navs">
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
            <div className="tabs">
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
        {/* vectors */}
        <div className="ul-menus-vectors">
          <img src="/assets/img/menu-vector-1.png" alt="Vector" className="vector-1" />
          <img src="/assets/img/menu-vector-2.png" alt="Vector" className="vector-2" />
        </div>
      </section>

      {/* SPECIALITY SECTION */}
      <section className="ul-specialities ul-section-spacing">
        <div className="ul-container">
          <div className="row ul-bs-row">
            {/* img */}
            <div className="col-xl-7 col-lg-6">
              <div className="ul-specialities-img">
                <img
                  src="/assets/img/speciality-img-bg.svg"
                  alt="Background Shape"
                  className="bg-shape"
                />
                <img src="/assets/img/specialities-img.png" alt="Image" className="main-img" />
                <img src="/assets/img/banner-vector-2.png" alt="vector" className="vector" />
              </div>
            </div>
            {/* txt */}
            <div className="col-xl-5 col-lg-6">
              <div className="ul-specialities-txt">
                <span className="ul-section-sub-title">
                  <i className="flaticon-tray"></i> WE PUT 100% OF LOVE AND DEDICATION
                </span>
                <h2 className="ul-section-title">
                  Creating the Best Dining Experience for Families.
                </h2>
                <p className="ul-section-descr">
                  {' '}Every pizza, burger and grill is prepared with care and attention to detail,
                  with the right balance of flavour in every bite.{' '}
                </p>
                <ul className="ul-specialities-list">
                  <li className="ul-speciality">
                    <i className="flaticon-checked"></i>
                    <span className="txt">Pizzas baked fresh with premium toppings</span>
                  </li>
                  <li className="ul-speciality">
                    <i className="flaticon-checked"></i>
                    <span className="txt">Juicy burgers made with quality patties</span>
                  </li>
                  <li className="ul-speciality">
                    <i className="flaticon-checked"></i>
                    <span className="txt">Charcoal-grilled kebabs served hot</span>
                  </li>
                </ul>
                <a href="/about" className="ul-btn ul-btn--2">
                  Know More <i className="flaticon-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOOKING SECTION */}
      <section className="ul-booking ul-section-spacing" id="booking">
        <div className="ul-container">
          <div className="row">
            <div className="col-md-7 col-12">
              <div className="ul-booking-form-wrapper">
                <span className="ul-section-sub-title">
                  <i className="flaticon-tray"></i> Book a Party <i className="flaticon-tray"></i>
                </span>
                <h2 className="ul-section-title">Make a Reservation</h2>
                <form action="#" className="ul-booking-form" onSubmit={(e) => e.preventDefault()}>
                  <div className="row row-cols-2 row-cols-xxs-1">
                    <div className="col">
                      <div className="form-group">
                        <label htmlFor="booking-date">Select Date*</label>
                        <div className="ul-time-input-wrapper">
                          <input
                            type="date"
                            name="booking-date"
                            id="booking-date"
                            className="date-input"
                            defaultValue="2021-12-01"
                          />
                          <i className="flaticon-calendar"></i>
                        </div>
                      </div>
                    </div>
                    <div className="col">
                      <div className="form-group">
                        <label htmlFor="booking-date">Select Time*</label>
                        <div className="ul-time-input-wrapper">
                          <input
                            type="time"
                            name="booking-time"
                            id="booking-time"
                            className="time-input"
                            defaultValue="00:00"
                          />
                          <i className="flaticon-time"></i>
                        </div>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-group service-type-wrapper">
                        <label htmlFor="service-type">Types of Service*</label>
                        <select name="service-type" id="service-type">
                          <option value="service-1">Dine-in</option>
                          <option value="service-2">Birthday / Party</option>
                          <option value="service-3">Family Gathering</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-group">
                        <label htmlFor="booking-message">Message*</label>
                        <textarea
                          name="booking-message"
                          id="booking-message"
                          placeholder="Type here..."
                        ></textarea>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-group">
                        <button type="submit" className="ul-btn">
                          {' '}Book Now <i className="flaticon-right"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL SECTION */}
      <section className="ul-testimonial">
        <div className="overflow-hidden ul-section-spacing">
          <div className="ul-container">
            <div className="row align-items-center gy-4">
              {/* img */}
              <div className="col-md-5">
                <div className="ul-testimonial-img wow animate__fadeInUp">
                  <img
                    src="/assets/img/testimonial-img.png"
                    alt="Testimonial Image"
                    className="main-img"
                  />
                  <div className="sm-imgs">
                    <img src="/assets/img/testimonial-img-sm-1.png" alt="image" className="sm-img" />
                    <img src="/assets/img/testimonial-img-sm-2.png" alt="image" className="sm-img" />
                    <img src="/assets/img/testimonial-img-sm-3.png" alt="image" className="sm-img" />
                  </div>
                  <div className="vectors">
                    <img
                      src="/assets/img/testimonial-img-vector-1.png"
                      alt="vector"
                      className="vector-1"
                    />
                    <img
                      src="/assets/img/testimonial-img-vector-2.png"
                      alt="vector"
                      className="vector-2"
                    />
                    <img
                      src="/assets/img/testimonial-img-vector-3.png"
                      alt="vector"
                      className="vector-3"
                    />
                  </div>
                </div>
              </div>
              {/* testimonial slider */}
              <div className="col-md-7">
                <div className="ul-testimonial-txt wow animate__fadeInUp">
                  <div className="ul-section-heading">
                    <div>
                      <span className="ul-section-sub-title ul-section-sub-title--2">
                        <i className="flaticon-tray"></i> Testimonials{' '}
                        <i className="flaticon-tray"></i>
                      </span>
                      <h2 className="ul-section-title">What Our Happy Customers Say</h2>
                    </div>
                  </div>
                  <TestimonialSlider
                    testimonials={testimonials}
                    quoteId="index-testimony-slider"
                    reviewerId="index-reviewer-slider"
                    asset={asset}
                  />
                </div>
              </div>
            </div>
          </div>
          {/* vectors */}
          <div className="ul-testimonial-vectors">
            <img
              src="/assets/img/testimonial-vector.svg"
              alt="vecto"
              className="vector-1 wow animate__fadeInLeft"
            />
            <img
              src="/assets/img/testimonial-vector-2.png"
              alt="vecto"
              className="vector-2 wow animate__fadeInLeft"
            />
            <img
              src="/assets/img/testimonial-vector-3.png"
              alt="vecto"
              className="vector-3 wow animate__fadeInRight"
            />
            <img
              src="/assets/img/testimonial-vector-4.png"
              alt="vecto"
              className="vector-4 wow animate__fadeInRight"
            />
          </div>
        </div>
      </section>

      {/* CALL TO ACTION AREA */}
      <div className="ul-container">
        <div className="ul-cta-wrapper">
          <div className="ul-cta">
            <div className="ul-cta-txt">
              <h2 className="ul-section-title">Special offer for catering events.</h2>
              <p className="ul-section-descr">
                {' '}From birthday parties to office lunches, we cater your events with fresh
                pizzas, burgers and grills made to order.{' '}
              </p>
              <a href="/shop" className="ul-btn">
                Order Now <i className="flaticon-right"></i>
              </a>
            </div>
            <div className="ul-cta-imgs">
              <img src="/assets/img/cta-img.jpg" alt="Image" className="main-img" />
              <img src="/assets/img/cta-img-1.png" alt="Image" className="sm-img" />
            </div>
          </div>
          <div className="ul-cta-vectors">
            <img src="/assets/img/cta-vector-1.svg" alt="Vector" className="vector-1" />
            <img src="/assets/img/cta-vector-2.svg" alt="Vector" className="vector-2" />
            <img src="/assets/img/cta-vector-3.svg" alt="Vector" className="vector-3" />
          </div>
        </div>
      </div>

      {/* MAP SECTION */}
      <section className="ul-map ul-section-spacing">
        <div className="ul-container wow animate__fadeInUp">
          <div className="ul-section-heading justify-content-center text-center">
            <div>
              <span className="ul-section-sub-title">
                <i className="flaticon-tray"></i> Find Us <i className="flaticon-tray"></i>
              </span>
              <h2 className="ul-section-title">Our Location</h2>
            </div>
          </div>
        </div>
        {/* full-bleed wrapper, so the map measures against the viewport
            regardless of the centred parent it sits in */}
        <div
          style={{
            width: '100vw',
            marginLeft: 'calc(50% - 50vw)',
            marginRight: 'calc(50% - 50vw)',
          }}
        >
          <div style={{ width: '96%', maxWidth: '1400px', margin: '0 auto' }}>
            <iframe
              id="map-frame"
              src={mapEmbedUrl(address)}
              style={{
                width: '100%',
                height: '400px',
                border: '0',
                borderRadius: '12px',
                display: 'block',
              }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      {/* PARTNERS AREA */}
      <div className="ul-partners-area">
        <div className="ul-container wow animate__fadeInUp">
          <div className="ul-partners-slider swiper">
            <div className="swiper-wrapper align-items-center">
              {[1, 2, 3, 4, 5, 1, 2].map((n, i) => (
                <div className="swiper-slide" key={i}>
                  <img src={`/assets/img/partner-${n}.png`} alt="Parter Logo" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* APP AD SECTION */}
      <div className="ul-app-ad-bg-wrapper">
        <div className="ul-app-ad wow animate__fadeInUp">
          <div className="ul-app-ad-content">
            <div className="row align-items-center gy-2">
              {/* txt */}
              <div className="col-lg-6">
                <div className="ul-app-ad-txt">
                  <span className="ul-section-sub-title">
                    <i className="flaticon-tray"></i> Download App <i className="flaticon-tray"></i>
                  </span>
                  <h2 className="ul-section-title">Download food app Order today!</h2>
                  <div className="ul-app-ad-btns">
                    <button>
                      <i className="flaticon-play"></i>
                      <span className="d-block">
                        <span className="sub-title">Get it on</span>
                        <span className="title">App Store</span>
                      </span>
                    </button>
                    <button>
                      <i className="flaticon-play"></i>
                      <span className="d-block">
                        <span className="sub-title">Get it on</span>
                        <span className="title">Google Play</span>
                      </span>
                    </button>
                  </div>
                </div>
              </div>
              {/* img */}
              <div className="col-lg-6 align-self-end">
                <div className="ul-app-ad-imgs">
                  <div className="ul-app-ad-img">
                    {/* qr code */}
                    <img
                      src="/assets/img/app-discount-tag.png"
                      alt="Discount Tag"
                      className="ul-app-ad-discount-tag"
                    />
                    {/* app screenshot 1 */}
                    <img
                      src="/assets/img/app-ad-ss-1.png"
                      alt="App screenshot"
                      className="ul-app-ad-ss-1"
                    />
                  </div>
                  <div className="ul-app-ad-img">
                    {/* app screenshot 2 */}
                    <img
                      src="/assets/img/app-ad-ss-2.png"
                      alt="App Screenshot"
                      className="ul-app-ad-ss-2"
                    />
                    {/* vector */}
                    <img src="/assets/img/app-ad-img-vector.svg" alt="vector" className="vector" />
                  </div>
                </div>
              </div>
            </div>
            {/* vectors */}
            <div className="ul-app-ad-vectors">
              <img src="/assets/img/ad-vector-1.svg" alt="vector" className="vector-1" />
              <img src="/assets/img/ad-vector-2.png" alt="vector" className="vector-2" />
              <img src="/assets/img/app-ad-vector-3.png" alt="vector" className="vector-3" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
