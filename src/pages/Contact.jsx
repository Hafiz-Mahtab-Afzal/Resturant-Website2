import { useContent } from '../content/content.js';

export default function Contact() {
  const {
    address = '',
    email = '',
    phone = '',
    hours_weekday: hoursWeekday = '',
    hours_saturday: hoursSaturday = '',
  } = useContent();

  return (
    <>
      {/* BREADCRUMB SECTION START */}
      <div className="ul-breadcrumb">
        <div className="wow animate__fadeInUp">
          <h2 className="ul-breadcrumb-title">Contact us</h2>
          <div className="ul-breadcrumb-nav">
            <a href="/">Home</a>
            <span className="separator">/</span>
            <span className="current-page">Contact us</span>
          </div>
        </div>
      </div>
      {/* BREADCRUMB SECTION END */}
      {/* CONTACT SECTION START */}
      <section className="ul-section-spacing">
        <div className="ul-inner-contact-container">
          <div className="row g-lg-4 g-3 row-cols-lg-4 row-cols-md-3 row-cols-2 row-cols-xxs-1 justify-content-center">
            {/* single contact info */}
            <div className="col">
              <div className="ul-contact-info">
                <div className="icon">
                  <i className="flaticon-location"></i>
                </div>
                <h3 className="title">Our Address</h3>
                <p className="descr" id="contact-address">{address}</p>
              </div>
            </div>
            {/* single contact info */}
            <div className="col">
              <div className="ul-contact-info">
                <div className="icon">
                  <i className="flaticon-mail"></i>
                </div>
                <h3 className="title">
                  <a href={`mailto:${email}`} id="contact-email-link">{email}</a>
                </h3>
                <p className="descr">Email us anytime for any kind ofquety.</p>
              </div>
            </div>
            {/* single contact info */}
            <div className="col">
              <div className="ul-contact-info">
                <div className="icon">
                  <i className="flaticon-phone-call"></i>
                </div>
                <h3 className="title">
                  <a href={`tel:${phone.replace(/\s+/g, '')}`} id="contact-phone-link">Hot: {phone}</a>
                </h3>
                <p className="descr">24/7/365 priority Live Chat and ticketing support.</p>
              </div>
            </div>
            {/* single contact info */}
            <div className="col">
              <div className="ul-contact-info">
                <div className="icon">
                  <i className="flaticon-clock"></i>
                </div>
                <h3 className="title">Opening Hour </h3>
                <p className="descr">
                  <span id="contact-hours-weekday">Weekdays: {hoursWeekday}</span>
                  <br />
                  <span id="contact-hours-saturday">Saturday: {hoursSaturday}</span>
                </p>
              </div>
            </div>
          </div>
          <div className="ul-section-spacing pb-0">
            <div className="row gy-5 row-cols-lg-2 row-cols-1 align-items-center flex-column-reverse flex-lg-row">
              {/* img */}
              <div className="col">
                <div>
                  <div className="ul-inner-contact-img text-center">
                    <img src="/assets/img/contact-img.jpg" alt="Image" />
                  </div>
                </div>
              </div>
              {/* contact form */}
              <div className="col">
                <div className="ul-inner-contact-form-wrapper">
                  <h3 className="ul-inner-contact-form-title">Get in Touch</h3>
                  <form action="#" className="ul-inner-contact-form" onSubmit={(e) => e.preventDefault()}>
                    <div className="row g-lg-4 g-3 row-cols-sm-2">
                      <div>
                        <input type="text" name="ul-contact-name" id="ul-contact-name" placeholder="Full Name" />
                      </div>
                      <div>
                        <input type="email" name="ul-contact-email" id="ul-contact-email" placeholder="Email Address" />
                      </div>
                      <div>
                        <input type="tel" name="ul-contact-phone" id="ul-contact-phone" placeholder="Phone Number" />
                      </div>
                      <div>
                        <div className="select-wrapper">
                          <select name="jo-contact-subject" id="jo-contact-subject">
                            <option data-placeholder="true">Subject</option>
                            <option value="1">Subject 1</option>
                            <option value="2">Subject 2</option>
                            <option value="3">Subject 3</option>
                            <option value="4">Subject 4</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-sm-12 col-12">
                        <textarea name="ul-contact-message" id="ul-contact-message" placeholder="Messages"></textarea>
                      </div>
                    </div>
                    <div className="ul-checkout-agreement-wrapper">
                      <label htmlFor="ul-checkout-agreement">
                        <input type="checkbox" name="ul-checkout-agreement" id="ul-checkout-agreement" hidden defaultChecked />
                        <span className="txt">
                          Collaboratively formulate principle capital. Progressively evolve user
                        </span>
                      </label>
                    </div>
                    <button type="submit" className="submit-btn">
                      {' '}Submit Now{' '}
                      <i className="flaticon-arrow-down-sign-to-navigate"></i>
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CONTACT SECTION END */}
    </>
  );
}
