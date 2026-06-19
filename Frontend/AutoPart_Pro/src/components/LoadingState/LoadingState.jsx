import "./LoadingState.css";

const LoadingState = ({ message = "Cargando..." }) => {
  return (
    <div className="loading-state">
      <div className="loading-state-spinner">
        <span className="material-symbols-outlined loading-state-icon">
          sync
        </span>
      </div>
      <p className="loading-state-message">{message}</p>
    </div>
  );
};

export default LoadingState;
