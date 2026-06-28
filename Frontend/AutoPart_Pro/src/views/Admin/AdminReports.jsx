import { useState, useEffect } from "react";
import { get } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";

const AdminReports = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const fetchReports = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await get("admin_reports", { action: "overview" });
      setData(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReports(); }, []);

  if (loading) return <LoadingState message="Cargando reportes..." />;
  if (error) return <ErrorState message={error} onRetry={fetchReports} />;
  if (!data) return null;

  return (
    <>
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "16px" }} className="no-print">
        <button 
          className="ad-action-btn" 
          onClick={() => window.print()}
          style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
        >
          <span className="material-symbols-outlined">picture_as_pdf</span>
          Exportar PDF / Imprimir
        </button>
      </div>

      <div className="ad-stats-grid">
        <div className="ad-stat-card">
          <div className="ad-stat-header">
            <div className="ad-stat-icon">
              <span className="material-symbols-outlined">group</span>
            </div>
            <span className="ad-stat-badge ad-stat-badge--green">Registrados</span>
          </div>
          <p className="ad-stat-label">Compradores</p>
          <h3 className="ad-stat-value">{data.buyers}</h3>
        </div>
        <div className="ad-stat-card">
          <div className="ad-stat-header">
            <div className="ad-stat-icon">
              <span className="material-symbols-outlined">badge</span>
            </div>
            <span className="ad-stat-badge ad-stat-badge--muted">Registrados</span>
          </div>
          <p className="ad-stat-label">Vendedores</p>
          <h3 className="ad-stat-value">{data.businessmen}</h3>
        </div>
        <div className="ad-stat-card">
          <div className="ad-stat-header">
            <div className="ad-stat-icon">
              <span className="material-symbols-outlined">store</span>
            </div>
            <span className="ad-stat-badge ad-stat-badge--muted">Registrados</span>
          </div>
          <p className="ad-stat-label">Comercios</p>
          <h3 className="ad-stat-value">{data.trades}</h3>
        </div>
        <div className="ad-stat-card">
          <div className="ad-stat-header">
            <div className="ad-stat-icon">
              <span className="material-symbols-outlined">build</span>
            </div>
            <span className="ad-stat-badge ad-stat-badge--muted">Totales</span>
          </div>
          <p className="ad-stat-label">Repuestos</p>
          <h3 className="ad-stat-value">{data.replacements}</h3>
        </div>
        <div className="ad-stat-card">
          <div className="ad-stat-header">
            <div className="ad-stat-icon">
              <span className="material-symbols-outlined">inventory_2</span>
            </div>
            <span className="ad-stat-badge ad-stat-badge--muted">Publicados</span>
          </div>
          <p className="ad-stat-label">En catálogo</p>
          <h3 className="ad-stat-value">{data.catalog_items}</h3>
        </div>
        <div className="ad-stat-card">
          <div className="ad-stat-header">
            <div className="ad-stat-icon">
              <span className="material-symbols-outlined">rate_review</span>
            </div>
            <span className="ad-stat-badge ad-stat-badge--green">Totales</span>
          </div>
          <p className="ad-stat-label">Comentarios</p>
          <h3 className="ad-stat-value">{data.comments}</h3>
        </div>
      </div>

      <div className="ad-panel-grid">
        <div className="ad-panel">
          <div className="ad-panel-header">
            <h3 className="ad-panel-title">
              <span className="material-symbols-outlined">group</span>
              Usuarios por Rol
            </h3>
          </div>
          <div className="ad-list">
            <div className="ad-list-item">
              <p className="ad-list-name">Compradores</p>
              <span className="ad-fiscal-badge">{data.buyers}</span>
            </div>
            <div className="ad-list-item">
              <p className="ad-list-name">Vendedores</p>
              <span className="ad-fiscal-badge">{data.businessmen}</span>
            </div>
          </div>
        </div>

        <div className="ad-panel">
          <div className="ad-panel-header">
            <h3 className="ad-panel-title">
              <span className="material-symbols-outlined">inventory_2</span>
              Contenido
            </h3>
          </div>
          <div className="ad-list">
            <div className="ad-list-item">
              <p className="ad-list-name">Repuestos registrados</p>
              <span className="ad-fiscal-badge">{data.replacements}</span>
            </div>
            <div className="ad-list-item">
              <p className="ad-list-name">En catálogo</p>
              <span className="ad-fiscal-badge">{data.catalog_items}</span>
            </div>
            <div className="ad-list-item">
              <p className="ad-list-name">Comentarios</p>
              <span className="ad-fiscal-badge">{data.comments}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminReports;
