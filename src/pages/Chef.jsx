import { useContent, asset } from '../content/content.js';
import Breadcrumb from '../components/Breadcrumb.jsx';
import ChefCard from '../components/ChefCard.jsx';

export default function Chef() {
  const { chefs = [] } = useContent();

  return (
    <>
      <Breadcrumb title="Our Cheff" />

      {/* CHEF SECTION */}
      <section className="ul-chef ul-section-spacing">
        <div className="ul-container wow animate__fadeInUp">
          <div className="row row-cols-md-3 row-cols-2 row-cols-xxs-1 ul-chef-row" id="chef-list">
            {chefs.map((chef) => (
              <ChefCard key={chef.id} image={asset(chef.image)} name={chef.name} subtitle={chef.subtitle} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
