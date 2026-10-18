import { useContent, asset } from '../content/content.js';
import Breadcrumb from '../components/Breadcrumb.jsx';

/** The template stacks gallery images two per column for a staggered look. */
function chunk(items, size) {
  const groups = [];
  for (let i = 0; i < items.length; i += size) groups.push(items.slice(i, i + size));
  return groups;
}

export default function Gallery() {
  const { gallery = [] } = useContent();

  return (
    <>
      <Breadcrumb title="Gallery" />

      {/* GALLERY SECTION */}
      <section className="ul-inner-gallery ul-section-spacing">
        <div className="ul-container wow animate__fadeInUp">
          <div className="row row-cols-md-3 row-cols-2 row-cols-xxs-1 ul-bs-row" id="gallery-list">
            {chunk(gallery, 2).map((group, groupIndex) => (
              <div className="col" key={groupIndex}>
                {group.map((img, i) => (
                  <div className="ul-inner-gallery-item" key={i}>
                    <a href={asset(img)} data-fslightbox="gallery">
                      <i className="flaticon-plus"></i>
                    </a>
                    <img src={asset(img)} alt="Image" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
