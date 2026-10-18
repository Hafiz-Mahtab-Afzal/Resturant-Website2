import { useContent, asset } from '../content/content.js';
import Breadcrumb from '../components/Breadcrumb.jsx';
import ChefCard from '../components/ChefCard.jsx';
import TestimonialSlider from '../components/TestimonialSlider.jsx';
import MenusTitleSlider from '../components/MenusTitleSlider.jsx';

export default function About() {
  const {
    about = {},
    chefs = [],
    testimonials = [],
    aboutGallery = [],
    owner_title: ownerTitle,
    owner_name: ownerName,
  } = useContent();

  return (
    <>
      <Breadcrumb title="About us" />

      {/* ABOUT SECTION */}
      <section className="ul-about ul-inner-about ul-section-spacing wow animate__fadeInUp">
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
                <span className="ul-section-sub-title ul-section-sub-title--2" id="about-subtitle">
                  <i className="flaticon-tray"></i> About US <i className="flaticon-tray"></i>
                </span>
                <h2 className="ul-section-title" id="about-heading">
                  {about.heading}
                </h2>
                <p className="ul-section-descr" id="about-description">
                  {about.description}
                </p>
                <div className="ul-about-list" id="about-features-list">
                  {(about.features || []).map((feature, i) => (
                    <div className="ul-about-list-item" key={i}>
                      <div className="icon">
                        <i className={feature.icon}></i>
                      </div>
                      <div className="txt">
                        <h3 className="ul-about-list-item-title">{feature.title}</h3>
                        <p className="ul-about-list-item-descr">{feature.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="ul-about-author">
                  <div className="left">
                    <div className="ul-about-author-img">
                      <img src="/assets/img/author.png" alt="Author Image" />
                    </div>
                    <div className="author-txt">
                      <span className="ul-about-author-title" id="about-author-title">
                        {ownerTitle}
                      </span>
                      <h3 className="ul-about-author-name" id="about-author-name">
                        {ownerName}
                      </h3>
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
        {/* section title slider */}
        <MenusTitleSlider
          className="ul-section-spacing pb-0 mb-0"
          titles={['Special Burger', 'Chicken Pizza', 'GRILLED CHICKEN', 'CHCKEN NOODLES']}
        />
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

      {/* CTA SECTION */}
      <section className="ul-inner-cta">
        <div className="ul-inner-cta-container wow animate__fadeInUp">
          <div className="row gx-4 align-items-center">
            <div className="col-md-4">
              <div className="ul-inner-cta-txt">
                <span className="ul-section-sub-title">WELCOME FRESHEAT</span>
                <h2 className="ul-section-title">Todays Special Food</h2>
                <span className="ul-inner-cta-descr">Limited Time Offer</span>
                <a href="/menu-1" className="ul-btn">
                  Order Now <i className="flaticon-right"></i>
                </a>
              </div>
            </div>
            <div className="col-md-8">
              <div className="ul-inner-cta-img">
                <img src="/assets/img/inner-cta-img.png" alt="Image" className="main-img" />
                <img
                  src="/assets/img/inner-cta-discount-tag.png"
                  alt="discount tag"
                  className="discount-tag"
                />
                <img src="/assets/img/cta-inner-img-vector.svg" alt="vector" className="img-vector" />
              </div>
            </div>
          </div>
        </div>
        {/* vectors */}
        <div className="ul-inner-cta-vectors">
          <img src="/assets/img/inner-cta-vector-1.png" alt="vector" className="vector-1" />
          <img src="/assets/img/inner-cta-vector-2.png" alt="vector" className="vector-2" />
          <img src="/assets/img/inner-cta-vector-3.png" alt="vector" className="vector-3" />
        </div>
      </section>

      {/* CHEF SECTION */}
      <section className="ul-chef ul-section-spacing">
        <div className="ul-container wow animate__fadeInUp">
          {/* heading */}
          <div className="ul-section-heading text-center justify-content-center">
            <div className="left">
              <span className="ul-section-sub-title">
                <i className="flaticon-tray"></i> Our chef <i className="flaticon-tray"></i>
              </span>
              <h2 className="ul-section-title">Meet Our Expert Chef</h2>
            </div>
          </div>
          {/* chef grid */}
          <div
            className="row row-cols-md-3 row-cols-2 row-cols-xxs-1 ul-chef-row"
            id="about-chef-list"
          >
            {chefs.slice(0, 3).map((chef) => (
              <ChefCard
                key={chef.id}
                image={asset(chef.image)}
                name={chef.name}
                subtitle={chef.subtitle}
              />
            ))}
          </div>
        </div>
        {/* vectors */}
        <div className="ul-section-vectors ul-chef-vectors">
          <img src="/assets/img/chef-vector-1.png" alt="vector" className="wow animate__fadeInLeft" />
        </div>
      </section>

      {/* TESTIMONIAL SECTION */}
      <section className="ul-testimonial ul-inner-testimonial overflow-hidden ul-section-spacing">
        <div className="ul-inner-testimonial-container wow animate__fadeInUp">
          <div className="row align-items-center gy-4 justify-content-between">
            {/* testimonial slider */}
            <div className="col-lg-7">
              <div className="ul-testimonial-txt wow animate__fadeInUp">
                <div className="ul-section-heading">
                  <div>
                    <span className="ul-section-sub-title ul-section-sub-title--2">
                      <i className="flaticon-tray"></i> Testimonials{' '}
                      <i className="flaticon-tray"></i>
                    </span>
                    <h2 className="ul-section-title">
                      What have lots of happy customer feedback
                    </h2>
                  </div>
                </div>
                <TestimonialSlider
                  testimonials={testimonials}
                  quoteId="about-testimony-slider"
                  reviewerId="about-reviewer-slider"
                  asset={asset}
                />
              </div>
            </div>
            {/* img */}
            <div className="col-lg-5">
              <div className="ul-testimonial-img ul-inner-testimonial-img wow animate__fadeInUp">
                <img src="/assets/img/inner-testimonial-bg.png" alt="Testimonial Image" />
              </div>
            </div>
          </div>
        </div>
        {/* vectors */}
        <div className="ul-testimonial-vectors">
          <img
            src="/assets/img/banner-vector-2.png"
            alt="vecto"
            className="vector-1 wow animate__fadeInLeft"
          />
          <img
            src="/assets/img/about-vector-1.png"
            alt="vecto"
            className="vector-2 wow animate__fadeInLeft"
          />
        </div>
      </section>

      {/* GALLERY SECTION */}
      <div className="ul-gallery">
        <div className="row row-cols-lg-5 row-cols-md-4 row-cols-3 g-0" id="about-gallery-list">
          {aboutGallery.map((img, i) => (
            <div className="col wow animate__fadeInUp" key={i}>
              <div className="ul-gallery-item">
                <img src={asset(img)} alt="Gallery image" />
                <a href={asset(img)} data-fslightbox="gallery">
                  <i className="flaticon-instagram"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
