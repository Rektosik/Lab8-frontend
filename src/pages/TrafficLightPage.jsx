import { Link } from 'react-router';
import TrafficLights from '../components/TrafficLights.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import { useTrafficLights } from '../context/useTrafficLights.js';
import { SIGNAL_LABELS } from '../constants/signals.js';

function TrafficLightPage() {
  const {
    currentSignal,
    orientation,
    isAutomatic,
    loadStatus,
    loadError,
    reloadTrafficLights,
  } = useTrafficLights();

  const title = <h1 className="text-2xl font-bold">Світлофор</h1>;

  if (loadStatus === 'loading') {
    return (
      <div className="grid gap-6">
        {title}
        <StatusMessage kind="loading" text="Завантажуємо стан світлофора…" />
      </div>
    );
  }

  if (loadStatus === 'error') {
    return (
      <div className="grid gap-6">
        {title}
        <StatusMessage
          kind="error"
          text="Не вдалося завантажити збережений серверний стан."
          details={loadError}
          onRetry={reloadTrafficLights}
        />
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      {title}
      <section className="card mx-auto w-full max-w-md bg-base-100 shadow-sm">
        <div className="card-body items-center gap-4">
          <TrafficLights
            currentSignal={currentSignal}
            orientation={orientation}
            disabled
          />
          <p>
            Активний сигнал: <strong>{SIGNAL_LABELS[currentSignal]}</strong>
          </p>
          <p>
            Режим:{' '}
            <span className={`badge ${isAutomatic ? 'badge-success' : 'badge-neutral'}`}>
              {isAutomatic ? 'Автоматичний режим: працює' : 'Ручний режим'}
            </span>
          </p>
          <p className="text-sm text-base-content/70">
            Увійдіть, щоб змінювати світлофор і зберігати його стан на сервері.
          </p>
          <Link to="/control" className="btn btn-primary btn-sm">
            Перейти до керування
          </Link>
        </div>
      </section>
    </div>
  );
}

export default TrafficLightPage;