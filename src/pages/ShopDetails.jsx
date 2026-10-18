import { useMemo, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useContent, asset } from '../content/content.js';
import { allPurchasableItems, getCart, saveCart } from '../lib/cart.js';

export default function ShopDetails() {
  const content = useContent();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const quantityRef = useRef(null);

  const items = useMemo(() => allPurchasableItems(content), [content]);
  const itemId = searchParams.get('item');
  // Fall back to the first item so the page is never blank, as the template did.
  const item = items.find((i) => i.id === itemId) || items[0];

  const reviews = content.testimonials || [];
  const description = item?.description || item?.subtitle || '';

  const addToCart = () => {
    if (!item) return;
    const qty = parseInt(quantityRef.current?.value, 10) || 1;
    const cart = getCart();
    const existing = cart.find((c) => c.id === item.id);
    if (existing) existing.qty += qty;
    else cart.push({ id: item.id, qty });
    saveCart(cart);
    navigate('/cart');
  };

  return (
    <>
      {/* BREADCRUMB SECTION START */}
      <div className="ul-breadcrumb">
        <div className="wow animate__fadeInUp">
          <h2 className="ul-breadcrumb-title" id="shop-details-breadcrumb-title">{item?.title || 'Shop Details'}</h2>
          <div className="ul-breadcrumb-nav">
            <a href="/">Home</a>
            <span className="separator">/</span>
            <span className="current-page">Shop Details</span>
          </div>
        </div>
      </div>
      {/* BREADCRUMB SECTION END */}
      <section className="ul-shop-details ul-section-spacing">
        <div className="ul-container">
          <div className="row row-cols-md-2 row-cols-1 ul-bs-row align-items-start">
            {/* img */}
            <div className="col">
              <div className="ul-shop-details-img">
                <img src={item?.image ? asset(item.image) : '/assets/img/shop-details.png'} alt={item?.title || 'Image'} id="shop-details-img" />
              </div>
            </div>
            {/* txt */}
            <div className="col">
              <div className="ul-shop-details-txt">
                <div className="ul-shop-details-txt-header d-flex align-items-start justify-content-between">
                  <div className="left">
                    {/* product title */}
                    <h3 className="ul-shop-details-title" id="shop-details-title">{item?.title}</h3>
                    {/* product rating */}
                    <div className="ul-shop-details-rating">
                      <span className="rating">
                        <i className="flaticon-star"></i>
                        <i className="flaticon-star"></i>
                        <i className="flaticon-star"></i>
                        <i className="flaticon-star"></i>
                        <i className="flaticon-star"></i>
                      </span>
                      <span className="review-number" id="shop-details-review-count">({reviews.length} Customer Reviews)</span>
                    </div>
                  </div>
                  {/* price */}
                  <div className="right">
                    <span className="ul-shop-details-price" id="shop-details-price">{item?.price}</span>
                  </div>
                </div>
                {/* product description */}
                <p className="ul-shop-details-descr" id="shop-details-descr">
                  {description}
                </p>
                {/* product quantity */}
                <div className="ul-shop-details-option ul-shop-details-quantity">
                  <span className="title">Quantity</span>
                  <form action="#" className="ul-product-quantity-wrapper" onSubmit={(e) => e.preventDefault()}>
                    <input ref={quantityRef} type="number" name="product-quantity" id="ul-shop-details-quantity" className="ul-product-quantity" defaultValue="1" min="1" readOnly />
                    <div className="btns">
                      <button type="button" className="quantityIncreaseButton">
                        <i className="flaticon-plus"></i>
                      </button>
                      <button type="button" className="quantityDecreaseButton">
                        <i className="flaticon-minus-1"></i>
                      </button>
                    </div>
                  </form>
                </div>
                {/* product actions */}
                <div className="ul-shop-details-actions">
                  <div className="left">
                    <button className="add-to-cart" onClick={addToCart}>
                      Add to Cart{' '}
                      <span className="icon">
                        <i className="flaticon-cart"></i>
                      </span>
                    </button>
                    <button className="add-to-wishlist">
                      <span className="icon">
                        <i className="flaticon-heart"></i>
                      </span>
                      {' '}Add to wishlist
                    </button>
                  </div>
                  <div className="ul-shop-details-share">
                    <span className="share-title">Share With Friends</span>
                    <div className="share-options">
                      <button>
                        <i className="flaticon-facebook"></i>
                      </button>
                      <button>
                        <i className="flaticon-twitter"></i>
                      </button>
                      <button>
                        <i className="flaticon-linkedin-big-logo"></i>
                      </button>
                      <a href="#">
                        <i className="flaticon-instagram"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="ul-shop-details-bottom">
            {/* description */}
            <div className="ul-shop-details-long-descr-wrapper">
              <h3 className="ul-shop-details-inner-title">Product Description</h3>
              <p id="shop-details-long-descr-1">{description}</p>
            </div>
            {/* reviews */}
            <div className="ul-shop-details-reviews">
              <h3 className="ul-shop-details-inner-title" id="shop-details-reviews-heading">
                {String(reviews.length).padStart(2, '0')} Reviews
              </h3>
              <div id="shop-details-reviews-list">
                {reviews.map((review) => (
                  <div className="ul-shop-details-review" key={review.id}>
                    <div className="ul-shop-details-review-reviewer-img">
                      <img
                        src={asset(review.image) || '/assets/img/reviewer-1.png'}
                        alt="Reviewer Image"
                      />
                    </div>
                    <div className="ul-shop-details-review-txt">
                      <div className="header">
                        <div className="left">
                          <h4 className="reviewer-name">{review.name}</h4>
                          <h5 className="review-date">{review.role || ''}</h5>
                        </div>
                        <div className="right">
                          <div className="rating">
                            {Array.from({ length: review.rating || 5 }, (_, i) => (
                              <i className="flaticon-star" key={i}></i>
                            ))}
                          </div>
                        </div>
                      </div>
                      <p>{review.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* review form */}
            <div className="ul-shop-details-review-form-wrapper">
              <h3 className="ul-shop-details-inner-title">Write A Review</h3>
              <span className="note">
                Your email address will not be published. Required fields are marked *
              </span>
              <form className="ul-shop-details-review-form" onSubmit={(e) => e.preventDefault()}>
                <div className="form-group rating-field-wrapper">
                  <span className="title">Rate this product? *</span>
                  <div className="rating-field">
                    <button type="button">
                      <i className="flaticon-star"></i>
                    </button>
                    <button type="button">
                      <i className="flaticon-star"></i>
                    </button>
                    <button type="button">
                      <i className="flaticon-star"></i>
                    </button>
                    <button type="button">
                      <i className="flaticon-star"></i>
                    </button>
                    <button type="button">
                      <i className="flaticon-star"></i>
                    </button>
                  </div>
                </div>
                <div className="row row-cols-2 row-cols-xxs-1 ul-bs-row">
                  <div className="form-group">
                    <input type="text" name="review-name" id="review-name" placeholder="Your Name" />
                  </div>
                  <div className="form-group">
                    <input type="email" name="review-email" id="review-email" placeholder="Your Email" />
                  </div>
                  <div className="form-group col-12">
                    <textarea name="review-message" id="review-message" placeholder="Your Review"></textarea>
                  </div>
                </div>
                <div className="form-group">
                  <button type="submit">Post Review</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
