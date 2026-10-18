import { useContent, asset } from '../content/content.js';
import Breadcrumb from '../components/Breadcrumb.jsx';
import FoodCard from '../components/FoodCard.jsx';

export default function Shop() {
  const { shopItems = [] } = useContent();

  return (
    <>
      <Breadcrumb title="Shop" />

      {/* FOODS SECTION */}
      <section className="ul-foods-shop ul-section-spacing">
        <div className="ul-shop-container">
          <div
            className="row ul-bs-row row-cols-lg-4 row-cols-md-3 row-cols-2 row-cols-xxs-1"
            id="shop-list"
          >
            {shopItems.map((item) => (
              <div className="col" key={item.id}>
                <FoodCard
                  id={item.id}
                  image={asset(item.image)}
                  title={item.title}
                  description={item.description}
                  price={item.price}
                />
              </div>
            ))}
          </div>
          {/* PAGINATION */}
          <div className="ul-pagination pt-0 border-0">
            <ul>
              <li className="active">
                <a href="#">
                  <i className="flaticon-left-arrow"></i>
                </a>
              </li>
              <li className="pages">
                <a href="#" className="active">
                  1
                </a>
                <a href="#">2</a>
                <a href="#">3</a>
              </li>
              <li>
                <a href="#">
                  <i className="flaticon-right-arrow-3"></i>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
