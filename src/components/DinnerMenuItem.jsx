/** Menu-2 "Chef Specials" card: subtitle, stroke and price share one row. */
export default function DinnerMenuItem({ id, image, title, subtitle, price }) {
  return (
    <div className="col">
      <div className="ul-menu-item">
        <div className="ul-menu-item-img">
          <img src={image} alt="Menu Item Image" />
        </div>
        <div className="ul-menu-item-txt">
          <a href={`/shop-details?item=${id}`} className="ul-menu-item-title" title={title}>
            {title}
          </a>
          <div className="bottom">
            <span className="ul-menu-item-sub-title" title={subtitle}>{subtitle}</span>
            <span className="stroke"></span>
            <span className="ul-menu-item-price">{price}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
