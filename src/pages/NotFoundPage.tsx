import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePageMeta } from '../lib/meta';
import { BrandMark } from '../components/BrandMark';

export function NotFoundPage() {
  usePageMeta('Page not found');
  return (
    <section className="not-found">
      <BrandMark className="not-found-mark" />
      <div className="eyebrow">Error 404</div>
      <h1 className="h1">
        An uncharted <em>address.</em>
      </h1>
      <p className="lead">The page you’re looking for has moved or doesn’t exist.</p>
      <div className="not-found-actions">
        <Link to="/" className="btn btn-gold">
          Back to home <ArrowRight size={18} />
        </Link>
        <Link to="/projects" className="btn btn-ghost">
          View projects
        </Link>
      </div>
    </section>
  );
}
