/** Product card used by the homepage food slider and the shop grid. */
export default function FoodCard({ id, image, title, description, price }) {
  return (
    <div className="ul-food">
      <div className="ul-food-img">
        <img src={image} alt="food Image" />
      </div>
      <div className="ul-food-txt">
        <a href={`/shop-details?item=${id}`} className="ul-food-title" title={title}>
          {title}
        </a>
        <p className="ul-food-sub-title">{description}</p>
        <div className="ul-food-bottom">
          <span className="ul-food-price">
            <span className="number">{price}</span>
          </span>
          <div className="ul-food-rating">
            <i className="flaticon-star"></i>
            <i className="flaticon-star"></i>
            <i className="flaticon-star"></i>
            <i className="flaticon-star"></i>
            <i className="flaticon-star"></i>
          </div>
        </div>
        <button className="ul-food-add-to-cart-btn">
          <i className="flaticon-cart"></i>
        </button>
      </div>
    </div>
  );
}
