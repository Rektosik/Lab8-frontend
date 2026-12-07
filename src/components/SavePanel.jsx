import StatusMessage from './StatusMessage.jsx';
import { SIGNAL_LABELS } from '../constants/signals.js';

function SavePanel({ serverSignal, currentSignal, saveStatus, saveError, onSave }) {
  const isSaving = saveStatus === 'loading';

  return (
    <section className="card bg-base-100 shadow-sm">
      <div className="card-body gap-3">
        <h2 className="card-title">Збереження</h2>

        <ul className="flex flex-col gap-2">
          <li className="flex items-center justify-between gap-2">
            <span>Збережено на сервері</span>
            <span className="badge badge-neutral">{SIGNAL_LABELS[serverSignal]}</span>
          </li>
          <li className="flex items-center justify-between gap-2">
            <span>У пам’яті</span>
            <span className="badge badge-neutral">{SIGNAL_LABELS[currentSignal]}</span>
          </li>
        </ul>

        <button
          type="button"
          className="btn btn-outline"
          onClick={onSave}
          disabled={isSaving}
          aria-busy={isSaving}
        >
          {isSaving && (
            <span className="loading loading-spinner loading-xs" aria-hidden="true" />
          )}
          {isSaving ? 'Збереження…' : 'Зберегти поточний сигнал'}
        </button>

        {isSaving && (
          <p className="text-sm text-base-content/70">
            Кнопка недоступна, поки попередній запит не завершено.
          </p>
        )}

        {saveStatus === 'success' && (
          <StatusMessage kind="success" text="Поточний сигнал збережено: сервер підтвердив запис." />
        )}
        {saveStatus === 'error' && (
          <StatusMessage
            kind="error"
            text="Не вдалося зберегти поточний сигнал."
            details={`${saveError}. Збереження на сервері не підтверджено.`}
          />
        )}
      </div>
    </section>
  );
}

export default SavePanel;