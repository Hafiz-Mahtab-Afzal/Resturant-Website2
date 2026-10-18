/** Auto-scrolling marquee of menu headlines (Splide, mounted by initTemplate). */
export default function MenusTitleSlider({
  className = '',
  titles = ['Special Burger', 'Chicken Pizza', 'GRILLED CHICKEN', 'MIXED GRILL PLATTER'],
}) {
  return (
    <div className={`ul-menus-title-slider splide${className ? ` ${className}` : ''}`}>
      <div className="splide__track">
        <ul className="splide__list">
          {titles.map((title) => (
            <li className="splide__slide" key={title}>
              <h2 className="ul-menus-title-txt">{title}</h2>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
