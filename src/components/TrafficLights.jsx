import Light from './Light.jsx';

const COLORS = ['red', 'yellow', 'green'];
const ORIENTATION_CLASS = { vertical: 'flex-col', horizontal: 'flex-row' };

function TrafficLights({
  currentSignal,
  orientation = 'vertical',
  disabled = false,
  onSelect,
}) {
  return (
    <div
      className={`flex gap-4 rounded-box bg-neutral p-4 text-neutral-content ${ORIENTATION_CLASS[orientation]}`}
    >
      {COLORS.map((color) => (
        <Light
          key={color}
          color={color}
          active={color === currentSignal}
          disabled={disabled}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

export default TrafficLights;