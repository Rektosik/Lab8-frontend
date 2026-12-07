function Controls({ isAutomatic, onStart, onStop, onToggleOrientation }) {
  return (
    <section className="card bg-base-100 shadow-sm">
      <div className="card-body gap-4">
        <h2 className="card-title">Керування</h2>

        <p className="flex items-center gap-2">
          <span>Режим:</span>
          <span className={`badge ${isAutomatic ? 'badge-success' : 'badge-neutral'}`}>
            {isAutomatic ? 'Автоматичний режим: працює' : 'Ручний режим'}
          </span>
        </p>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="btn btn-primary"
            onClick={onStart}
            disabled={isAutomatic}
          >
            Запустити
          </button>
          <button
            type="button"
            className="btn btn-error btn-outline"
            onClick={onStop}
            disabled={!isAutomatic}
          >
            Зупинити
          </button>
          <button type="button" className="btn btn-outline" onClick={onToggleOrientation}>
            Перемкнути орієнтацію
          </button>
        </div>

        {isAutomatic && (
          <p className="text-sm text-base-content/70">
            Ручний вибір сигналу недоступний, поки працює автоматичний режим.
          </p>
        )}
      </div>
    </section>
  );
}

export default Controls;