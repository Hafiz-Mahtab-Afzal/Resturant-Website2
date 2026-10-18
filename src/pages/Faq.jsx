import { useContent } from '../content/content.js';
import Breadcrumb from '../components/Breadcrumb.jsx';

export default function Faq() {
  const { faqs = [] } = useContent();

  // Open/close is driven by the template's own accordion script (initAccordion),
  // which toggles the `open` class, so the markup here is the initial state only.
  return (
    <>
      <Breadcrumb title="FAQ" />

      {/* FAQ SECTION */}
      <section className="ul-section-spacing ul-inner-faq">
        <div className="ul-container">
          <div className="row gx-0 gy-4 justify-content-between flex-column-reverse flex-md-row">
            {/* img */}
            <div className="col-lg-5 col-md-5">
              <div className="ul-inner-faq-imgs">
                <img src="/assets/img/faq-img-1.jpg" alt="Image" />
                <img src="/assets/img/faq-img-2.jpg" alt="Image" />
              </div>
            </div>
            {/* txt */}
            <div className="col-lg-6 col-md-7">
              <div className="ul-inner-faq-txt">
                <span className="ul-section-sub-title">FAQs</span>
                <h2 className="ul-section-title">Get Every Single Answer From Here</h2>
                <div className="ul-inner-faq-list">
                  <div className="ul-accordion" id="faq-list">
                    {faqs.map((faq) => (
                      <div
                        key={faq.id}
                        className={`ul-single-accordion-item${faq.open ? ' open' : ''}`}
                      >
                        <div className="ul-single-accordion-item__header">
                          <div className="left">
                            <h3 className="ul-single-accordion-item__title">{faq.question}</h3>
                          </div>
                          <span className="icon">
                            <i className="flaticon-next"></i>
                          </span>
                        </div>

                        <div className="ul-single-accordion-item__body">
                          <p>{faq.answer}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
