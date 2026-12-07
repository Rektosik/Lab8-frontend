import TrafficLights from '../components/TrafficLights.jsx';
import Controls from '../components/Controls.jsx';
import SavePanel from '../components/SavePanel.jsx';
import StatusMessage from '../components/StatusMessage.jsx';
import { useAuth } from '../auth/useAuth.js';
import { useTrafficLights } from '../context/useTrafficLights.js';
import { SIGNAL_LABELS } from '../constants/signals.js';

function ControlPage() {
  const { user } = useAuth();
  const {
    currentSignal,
    orientation,
    isAutomatic,
    selectSignal,
    startAutomatic,
    stopAutomatic,
    toggleOrientation,
    serverSignal,
    loadStatus,
    loadError,
    reloadTrafficLights,
    saveStatus,
    saveError,
    saveCurrentSignal,
  } = useTrafficLights();

  const title = (
    <div>
      <h1 className="text-2xl font-bold">Керування</h1>
      <p className="text-sm text-base-content/70">Ви увійшли як {user.name}.</p>
    </div>
  );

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
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card bg-base-100 shadow-sm">
          <div className="card-body items-center gap-4">
            <h2 className="card-title">Сигнали</h2>
            <TrafficLights
              currentSignal={currentSignal}
              orientation={orientation}
              disabled={isAutomatic}
              onSelect={selectSignal}
            />
            <p>
              Активний сигнал: <strong>{SIGNAL_LABELS[currentSignal]}</strong>
            </p>
          </div>
        </section>

        <div className="grid content-start gap-6">
          <Controls
            isAutomatic={isAutomatic}
            onStart={startAutomatic}
            onStop={stopAutomatic}
            onToggleOrientation={toggleOrientation}
          />
          <SavePanel
            serverSignal={serverSignal}
            currentSignal={currentSignal}
            saveStatus={saveStatus}
            saveError={saveError}
            onSave={saveCurrentSignal}
          />
        </div>
      </div>
    </div>
  );
}

export default ControlPage;