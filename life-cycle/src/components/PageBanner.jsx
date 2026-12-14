import { Link } from 'react-router-dom';

export function PageBanner({ crumb, title, accent, subtitle }) {
  return (
    <div className="page-banner">
      <div className="dots" />
      <div className="wrap">
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>{crumb}</span>
        </div>
        <h1>
          {title} {accent && <em>{accent}</em>}
        </h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </div>
  );
}
