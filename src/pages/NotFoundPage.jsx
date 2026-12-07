import { Link } from 'react-router';

function NotFoundPage() {
  return (
    <section className="card bg-base-100 shadow-sm">
      <div className="card-body gap-4">
        <h1 className="card-title text-2xl">404: сторінку не знайдено</h1>
        <p>Такої адреси в застосунку немає.</p>
        <div className="card-actions">
          <Link to="/" className="btn btn-primary">
            На головну
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NotFoundPage;