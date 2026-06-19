import "./ErrorState.css";

const ErrorState = ({ message = "Ocurrió un error al cargar los datos.", onRetry }) => {
  return (
    <div className="error-state">
      <span className="material-symbols-outlined error-state-icon">
        error
      </span>
      <h3 className="error-state-title">UPS! Algo salió mal</h3>
      {message && <p className="error-state-message">{message}</p>}
      {onRetry && (
        <button className="error-state-btn" onClick={onRetry}>
          <span className="material-symbols-outlined">refresh</span>
          Intentar de nuevo
        </button>
      )}
    </div>
  );
};

export default ErrorState;
