const F1_STYLES = {
  stop: {
    lamp: 'bg-red-500 shadow-lg shadow-red-500/50',
    badge: 'badge-error',
    label: 'Стоп',
    description: 'Червоне світло: старт заборонено',
  },
  start: {
    lamp: 'bg-green-500 shadow-lg shadow-green-500/50',
    badge: 'badge-success',
    label: 'Старт',
    description: 'Зелене світло: можна стартувати',
  },
};

const COLUMNS = [0, 1, 2, 3, 4];

function F1TrafficLight({ signal }) {
  const styles = F1_STYLES[signal];

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        className="flex gap-2 rounded-box bg-neutral p-4 sm:gap-3"
        role="img"
        aria-label={`Світлофор F1: ${styles.label}`}
      >
        {COLUMNS.map((column) => (
          <div
            key={column}
            className="flex flex-col gap-2 rounded-box bg-black p-2 sm:gap-3"
          >
            <span
              className={`size-8 rounded-full transition duration-500 sm:size-12 ${styles.lamp}`}
            />
            <span
              className={`size-8 rounded-full transition duration-500 sm:size-12 ${styles.lamp}`}
            />
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center gap-1">
        <span className={`badge badge-lg ${styles.badge}`}>{styles.label}</span>
        <span className="text-sm text-base-content/70">{styles.description}</span>
      </div>
    </div>
  );
}

export default F1TrafficLight;