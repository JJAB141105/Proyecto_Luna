import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { get } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import "../Dashboard/Dashboard.css";

const BuyerDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const userId = localStorage.getItem("user_id");

  const fetchDashboard = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await get("buyer_settings", { action: "get_settings", user_id: userId });
      setData(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, [userId]);

  if (loading) return <LoadingState message="Cargando panel..." />;
  if (error) return <ErrorState message={error} onRetry={fetchDashboard} />;
  if (!data) return null;

  const { profile, vehicles } = data;

  return (
    <>
      <div className="ds-stats-grid">
        <div className="ds-stat-card">
          <div className="ds-stat-header">
            <div className="ds-stat-icon">
              <span className="material-symbols-outlined">person</span>
            </div>
          </div>
          <p className="ds-stat-label">Perfil</p>
          <h3 className="ds-stat-value" style={{ fontSize: 20 }}>
            {profile?.name ? `${profile.name} ${profile.lastname}` : "—"}
          </h3>
        </div>

        <div className="ds-stat-card">
          <div className="ds-stat-header">
            <div className="ds-stat-icon">
              <span className="material-symbols-outlined">directions_car</span>
            </div>
          </div>
          <p className="ds-stat-label">Vehículos Registrados</p>
          <h3 className="ds-stat-value">{vehicles?.length || 0}</h3>
        </div>

        <div className="ds-stat-card">
          <div className="ds-stat-header">
            <div className="ds-stat-icon">
              <span className="material-symbols-outlined">alternate_email</span>
            </div>
          </div>
          <p className="ds-stat-label">Email</p>
          <h3 className="ds-stat-value" style={{ fontSize: 20, wordBreak: "break-all" }}>
            {profile?.email || "—"}
          </h3>
        </div>
      </div>

      <div className="ds-panel-grid">
        <div className="ds-panel">
          <div className="ds-panel-header">
            <h3 className="ds-panel-title">
              <span className="material-symbols-outlined">directions_car</span>
              Mis Vehículos
            </h3>
          </div>
          {vehicles && vehicles.length > 0 ? (
            <div className="ds-reviews-list">
              {vehicles.map((v) => (
                <div key={v.id} className="ds-review-item">
                  <p className="ds-review-name">
                    {v.brand} {v.model}
                  </p>
                  <p className="ds-review-text">
                    Placa: {v.plate} · Año: {v.year}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="ds-empty-cell">No tienes vehículos registrados.</p>
          )}
          <div className="ds-panel-footer">
            <Link to="/dashboard/comprador/configuracion" className="ds-action-btn" style={{ width: "100%", justifyContent: "center" }}>
              <span className="material-symbols-outlined">settings</span>
              Ir a Configuración
            </Link>
          </div>
        </div>

        <div className="ds-panel">
          <div className="ds-panel-header">
            <h3 className="ds-panel-title">
              <span className="material-symbols-outlined">info</span>
              Información
            </h3>
          </div>
          <div className="ds-reviews-list">
            <div className="ds-review-item">
              <p className="ds-review-name">Teléfono</p>
              <p className="ds-review-text">{profile?.phone || "—"}</p>
            </div>
            <div className="ds-review-item">
              <p className="ds-review-name">Dirección</p>
              <p className="ds-review-text">{profile?.address || "—"}</p>
            </div>
            <div className="ds-review-item">
              <p className="ds-review-name">Cédula / RIF</p>
              <p className="ds-review-text">{profile?.ci || "—"}</p>
            </div>
          </div>
          <div className="ds-panel-footer">
            <Link to="/dashboard/comprador/configuracion" className="ds-action-btn" style={{ width: "100%", justifyContent: "center" }}>
              <span className="material-symbols-outlined">edit</span>
              Editar Perfil
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default BuyerDashboard;
