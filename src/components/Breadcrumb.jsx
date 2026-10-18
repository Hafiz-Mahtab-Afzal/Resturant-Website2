/** Page banner used by every inner page of the template. */
export default function Breadcrumb({ title, current = title }) {
  return (
    <div className="ul-breadcrumb">
      <div className="wow animate__fadeInUp">
        <h2 className="ul-breadcrumb-title">{title}</h2>
        <div className="ul-breadcrumb-nav">
          <a href="/">Home</a>
          <span className="separator">/</span>
          <span className="current-page">{current}</span>
        </div>
      </div>
    </div>
  );
}
