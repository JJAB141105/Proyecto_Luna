import { useState, useEffect } from "react";
import { get } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import { exportPdf } from "../../utils/exportPdf";

const AdminReports = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const [downloading, setDownloading] = useState(null);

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

  const handleDownloadUsers = async () => {
    setDownloading("users");
    try {
      const res = await get("admin_reports", { action: "users_report" });
      const items = res.data || [];
      exportPdf({
        title: "Reporte de Usuarios",
        columns: ["Nombre", "Apellido", "Email", "Rol", "Telefono", "Comercio", "Registrado"],
        rows: items.map((u) => [
          u.name,
          u.lastname,
          u.email,
          u.role === "admin" ? "Administrador" : u.role === "businessman" ? "Vendedor" : "Comprador",
          u.phone || "\u2014",
          u.trade_name || "\u2014",
          u.created_at ? new Date(u.created_at).toLocaleDateString("es-ES") : "\u2014",
        ]),
      });
    } catch (err) {
      alert("Error al descargar el reporte: " + err.message);
    } finally {
      setDownloading(null);
    }
  };

  const handleDownloadTrades = async () => {
    setDownloading("trades");
    try {
      const res = await get("admin_reports", { action: "trades_report" });
      const items = res.data || [];
      exportPdf({
        title: "Reporte de Comercios",
        columns: ["Comercio", "Direccion", "RIF", "Vendedores", "Repuestos en Catalogo"],
        rows: items.map((t) => [
          t.name,
          t.address || "\u2014",
          t.id_fiscal || "\u2014",
          t.sellers,
          t.catalog_items,
        ]),
      });
    } catch (err) {
      alert("Error al descargar el reporte: " + err.message);
    } finally {
      setDownloading(null);
    }
  };

  const handleDownloadByTrade = async () => {
    setDownloading("by_trade");
    try {
      const res = await get("admin_reports", { action: "replacements_by_trade" });
      const items = res.data || [];
      exportPdf({
        title: "Repuestos por Comercio",
        columns: ["Comercio", "Vendedor", "Repuesto", "Marca", "Categoria", "Precio", "Ultima Actualizacion"],
        rows: items.map((i) => [
          i.trade_name,
          i.seller_name,
          i.replacement_name,
          i.brand || "\u2014",
          i.category || "\u2014",
          i.price ? `$${parseFloat(i.price).toFixed(2)}` : "\u2014",
          i.last_update ? new Date(i.last_update).toLocaleDateString("es-ES") : "\u2014",
        ]),
      });
    } catch (err) {
      alert("Error al descargar el reporte: " + err.message);
    } finally {
      setDownloading(null);
    }
  };

  const handleDownloadPopular = async () => {
    setDownloading("popular");
    try {
      const res = await get("admin_reports", { action: "popular_report" });
      const items = res.data || [];
      exportPdf({
        title: "Repuestos Mas Populares - Plataforma",
        columns: ["Repuesto", "Marca", "Publicaciones", "Calificacion Promedio", "Total Resenas"],
        rows: items.map((i) => [
          i.name,
          i.brand || "\u2014",
          i.listings,
          parseFloat(i.avg_rating).toFixed(1),
          i.total_reviews,
        ]),
      });
    } catch (err) {
      alert("Error al descargar el reporte: " + err.message);
    } finally {
      setDownloading(null);
    }
  };

  if (loading) return <LoadingState message="Cargando reportes..." />;
  if (error) return <ErrorState message={error} onRetry={fetchReports} />;
  if (!data) return null;

  const btnStyle = {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "10px 18px",
    background: "#ffffff",
    border: "1px solid #d3e4fe",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: 500,
    color: "#45464d",
    cursor: "pointer",
    fontFamily: "inherit",
    transition: "background 0.15s",
    boxSizing: "border-box",
  };

  return (
    <>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginBottom: "16px", flexWrap: "wrap" }} className="no-print">
        <button
          className="ad-action-btn"
          onClick={handleDownloadUsers}
          disabled={downloading === "users"}
          style={btnStyle}
        >
          <span className="material-symbols-outlined">group</span>
          {downloading === "users" ? "Descargando reporte..." : "Usuarios (PDF)"}
        </button>
        <button
          className="ad-action-btn"
          onClick={handleDownloadTrades}
          disabled={downloading === "trades"}
          style={btnStyle}
        >
          <span className="material-symbols-outlined">store</span>
          {downloading === "trades" ? "Descargando reporte..." : "Comercios (PDF)"}
        </button>
        <button
          className="ad-action-btn"
          onClick={handleDownloadByTrade}
          disabled={downloading === "by_trade"}
          style={btnStyle}
        >
          <span className="material-symbols-outlined">inventory_2</span>
          {downloading === "by_trade" ? "Descargando reporte..." : "Repuestos (PDF)"}
        </button>
        <button
          className="ad-action-btn"
          onClick={handleDownloadPopular}
          disabled={downloading === "popular"}
          style={btnStyle}
        >
          <span className="material-symbols-outlined">emoji_events</span>
          {downloading === "popular" ? "Descargando reporte..." : "Populares (PDF)"}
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
