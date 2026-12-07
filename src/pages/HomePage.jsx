import { Link } from 'react-router';

function HomePage() {
  return (
    <section className="card bg-base-100 shadow-sm">
      <div className="card-body gap-4">
        <h1 className="card-title text-2xl">Застосунок «Світлофор»</h1>
        <p>
          Керуйте світлофором вручну або запустіть автоматичний режим, збережіть
          поточний сигнал на сервері та перегляньте статистику.
        </p>
        <div className="card-actions">
          <Link to="/traffic-light" className="btn btn-primary">
            До світлофора
          </Link>
          <Link to="/stats" className="btn btn-outline">
            До статистики
          </Link>
        </div>
      </div>
    </section>
  );
}

export default HomePage;