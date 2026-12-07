const KIND_STYLES = {
  loading: 'alert-info',
  error: 'alert-error',
  success: 'alert-success',
};

function StatusMessage({ kind, text, details, onRetry }) {
  return (
    <div
      role={kind === 'error' ? 'alert' : 'status'}
      className={`alert ${KIND_STYLES[kind]}`}
    >
      {kind === 'loading' && (
        <span className="loading loading-spinner loading-sm" aria-hidden="true" />
      )}
      <div className="flex flex-col gap-1">
        <span className="font-semibold">{text}</span>
        {details && <span className="text-sm">{details}</span>}
      </div>
      {onRetry && (
        <button type="button" className="btn btn-sm" onClick={onRetry}>
          Повторити
        </button>
      )}
    </div>
  );
}

export default StatusMessage;