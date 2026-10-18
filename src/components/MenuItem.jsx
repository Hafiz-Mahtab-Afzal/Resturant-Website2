/** Row in the tabbed menu sections (homepage, menu-1, menu-2). */
export default function MenuItem({ id, image, title, subtitle, price }) {
  return (
    <div className="col">
      <div className="ul-menu-item">
        <div className="ul-menu-item-img">
          <img src={image} alt="Menu Item Image" />
        </div>
        <div className="ul-menu-item-txt">
          <div className="left">
            <a href={`/shop-details?item=${id}`} className="ul-menu-item-title" title={title}>
              {title}
            </a>
            <span className="ul-menu-item-sub-title" title={subtitle}>{subtitle}</span>
          </div>
          <span className="ul-menu-item-price">{price}</span>
        </div>
      </div>
    </div>
  );
}
