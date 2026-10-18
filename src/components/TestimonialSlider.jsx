/**
 * Quote slider plus the reviewer avatar thumbs that drive it. Used by the
 * homepage and the about page (each with its own container ids, as in the
 * original template).
 */
export default function TestimonialSlider({ testimonials = [], quoteId, reviewerId, asset }) {
  return (
    <>
      <div className="ul-testimonial-slider swiper">
        <div className="swiper-wrapper" id={quoteId}>
          {testimonials.map((t) => (
            <div className="swiper-slide" key={t.id}>
              <div className="ul-testimony">
                <span className="icon">
                  <i className="flaticon-straight-quotes"></i>
                </span>
                <p className="ul-testimony-txt">{t.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="bottom">
        <div className="ul-testimonial-reviewer-slider swiper">
          <div className="swiper-wrapper" id={reviewerId}>
            {testimonials.map((t) => (
              <div className="swiper-slide" key={t.id}>
                <div className="ul-testimonial-reviewer">
                  <img src={asset(t.image)} alt="Reviewer Image" className="reviewer-img" />
                </div>
              </div>
            ))}
          </div>
        </div>
        <span className="stroke"></span>
        <div className="ul-testimonial-slider-nav">
          <button className="prev">
            <i className="flaticon-left-arrow"></i>
          </button>
          <button className="next">
            <i className="flaticon-right-arrow-3"></i>
          </button>
        </div>
      </div>
    </>
  );
}
