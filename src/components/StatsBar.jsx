import { SIGNAL_LABELS } from '../constants/signals.js';

const COLORS = ['red', 'yellow', 'green'];
const ORIENTATION_LABELS = { vertical: 'Вертикальна', horizontal: 'Горизонтальна' };

function StatsBar({ clicks, totalClicks, currentSignal, orientation, isAutomatic }) {
  return (
    <div className="grid gap-6">
      <div className="stats stats-vertical w-full bg-base-100 shadow-sm lg:stats-horizontal">
        {COLORS.map((color) => (
          <div key={color} className="stat">
            <div className="stat-title">Натискання: {SIGNAL_LABELS[color].toLowerCase()}</div>
            <div className="stat-value">{clicks[color]}</div>
          </div>
        ))}
        <div className="stat">
          <div className="stat-title">Усього натискань</div>
          <div className="stat-value">{totalClicks}</div>
        </div>
      </div>

      <section className="card bg-base-100 shadow-sm">
        <div className="card-body gap-3">
          <h2 className="card-title">Поточний стан</h2>
          <ul className="flex flex-col gap-2">
            <li className="flex items-center justify-between gap-2">
              <span>Активний сигнал</span>
              <span className="badge badge-neutral">{SIGNAL_LABELS[currentSignal]}</span>
            </li>
            <li className="flex items-center justify-between gap-2">
              <span>Режим</span>
              <span className={`badge ${isAutomatic ? 'badge-success' : 'badge-neutral'}`}>
                {isAutomatic ? 'Автоматичний режим: працює' : 'Ручний режим'}
              </span>
            </li>
            <li className="flex items-center justify-between gap-2">
              <span>Орієнтація</span>
              <span className="badge badge-neutral">{ORIENTATION_LABELS[orientation]}</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}

export default StatsBar;