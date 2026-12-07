import { Link } from 'react-router';
import TrafficLights from '../components/TrafficLights.jsx';
import Controls from '../components/Controls.jsx';
import F1TrafficLight from '../components/F1TrafficLight.jsx';
import { useTrafficLights } from '../context/useTrafficLights.js';
import { SIGNAL_LABELS } from '../constants/signals.js';

const CAR_DESCRIPTIONS = {
  red: 'Автомобілі стоять',
  yellow: 'Увага, світлофор змінюється',
  green: 'Автомобілі рухаються',
};

function F1TrafficLightPage() {
  const {
    currentSignal,
    orientation,
    isAutomatic,
    selectSignal,
    startAutomatic,
    stopAutomatic,
    toggleOrientation,
    f1Signal,
    isF1Blocked,
    toggleF1,
  } = useTrafficLights();

  return (
    <div className="grid gap-6">
      <h1 className="text-2xl font-bold">Світлофор F1</h1>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card bg-base-100 shadow-sm">
          <div className="card-body items-center gap-4">
            <h2 className="card-title">Автомобільний світлофор</h2>
            <TrafficLights
              currentSignal={currentSignal}
              orientation={orientation}
              disabled={isAutomatic}
              onSelect={selectSignal}
            />
            <p>
              Поточний стан: <strong>{SIGNAL_LABELS[currentSignal]}</strong>
            </p>
            <p className="text-sm text-base-content/70">
              {CAR_DESCRIPTIONS[currentSignal]}
            </p>
          </div>
        </section>

        <section className="card bg-base-100 shadow-sm">
          <div className="card-body items-center gap-4">
            <h2 className="card-title">Світлофор Формули-1</h2>
            <F1TrafficLight signal={f1Signal} />

            <button
              type="button"
              className="btn btn-primary"
              onClick={toggleF1}
              disabled={isF1Blocked}
            >
              {f1Signal === 'stop' ? 'Увімкнути «Старт»' : 'Увімкнути «Стоп»'}
            </button>

            {isF1Blocked ? (
              <p role="status" className="text-sm font-medium">
                Не можна змінювати, коли авто-світлофор зелений.
              </p>
            ) : (
              <p className="text-sm text-base-content/70">
                Стан також змінюється автоматично кожні 10 секунд.
              </p>
            )}
          </div>
        </section>
      </div>

      <div className="grid gap-2">
        <Controls
          isAutomatic={isAutomatic}
          onStart={startAutomatic}
          onStop={stopAutomatic}
          onToggleOrientation={toggleOrientation}
        />
        <p className="text-sm text-base-content/70">
          Автомобільним світлофором можна керувати тут або на сторінці{' '}
          <Link to="/control" className="link">
            Керування
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

export default F1TrafficLightPage;