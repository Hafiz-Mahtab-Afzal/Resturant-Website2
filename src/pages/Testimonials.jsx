import { useContent, asset } from '../content/content.js';
import Breadcrumb from '../components/Breadcrumb.jsx';

function Stars({ rating = 5 }) {
  return (
    <div className="rating">
      {Array.from({ length: 5 }, (_, i) => (
        <i key={i} className="flaticon-star" style={i < rating ? undefined : { opacity: '.3' }}></i>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const { testimonials = [] } = useContent();

  return (
    <>
      <Breadcrumb title="Testimonials" />

      {/* TESTIMONIALS SECTION */}
      <section className="ul-section-spacing">
        <div className="ul-container">
          <div className="row row-cols-md-2 row-cols-1 ul-bs-row" id="testimonials-list">
            {testimonials.map((t) => (
              <div className="col" key={t.id}>
                <div className="ul-inner-testimony">
                  <div className="ul-inner-testimony-img">
                    <img src={asset(t.image)} alt="Reviewer Image" />
                  </div>

                  <div className="ul-inner-testimony-content">
                    <Stars rating={t.rating} />
                    <p className="ul-inner-testimony-text">{t.text}</p>

                    <div className="ul-inner-testimony-bottom">
                      <div className="left">
                        <span className="ul-inner-testimony-name">{t.name}</span>
                        <span className="ul-inner-testimony-role">{t.role}</span>
                      </div>
                      <div className="icon">
                        <i className="flaticon-straight-quotes"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
