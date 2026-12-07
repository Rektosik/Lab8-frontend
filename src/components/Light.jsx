import { SIGNAL_LABELS } from '../constants/signals.js';

const LIGHT_STYLES = {
  red: {
    active: 'bg-red-500 shadow-lg shadow-red-500/40',
    inactive: 'bg-red-950/30',
  },
  yellow: {
    active: 'bg-yellow-400 shadow-lg shadow-yellow-400/40',
    inactive: 'bg-yellow-950/30',
  },
  green: {
    active: 'bg-green-500 shadow-lg shadow-green-500/40',
    inactive: 'bg-green-950/30',
  },
};

function Light({ color, active, disabled, onSelect }) {
  const styles = LIGHT_STYLES[color];

  return (
    <button
      type="button"
      className="flex flex-col items-center gap-2 rounded-box p-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed"
      aria-pressed={active}
      disabled={disabled}
      onClick={() => onSelect(color)}
    >
      <span
        className={`size-16 rounded-full border-2 border-neutral-content/40 transition duration-500 ${
          active ? styles.active : styles.inactive
        }`}
        aria-hidden="true"
      />
      <span className="text-sm">{SIGNAL_LABELS[color]}</span>
      <span className={`badge badge-outline badge-sm ${active ? '' : 'invisible'}`}>
        Активний
      </span>
    </button>
  );
}

export default Light;