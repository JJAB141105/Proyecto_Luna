import { useState, useEffect } from "react";
import { get } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import { exportPdf } from "../../utils/exportPdf";
import "./Dashboard.css";

const renderStars = (rating) => {
  const num = parseFloat(rating) || 0;
  const full = Math.floor(num);
  const half = num % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return (
    <>
      {Array.from({ length: full }, (_, i) => (
        <span key={`f${i}`} className="material-symbols-outlined ds-star-filled">star</span>
      ))}
      {half === 1 && <span className="material-symbols-outlined ds-star-filled">star_half</span>}
      {Array.from({ length: empty }, (_, i) => (
        <span key={`e${i}`} className="material-symbols-outlined ds-star-empty">star</span>
      ))}
    </>
  );
};

const BusinessmanReports = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [overview, setOverview] = useState(null);
  const [topRated, setTopRated] = useState([]);
  const [activity, setActivity] = useState([]);
  const [catalogStats, setCatalogStats] = useState([]);

  const [downloading, setDownloading] = useState(null);

  const fetchAll = async () => {
    setLoading(true);
    setError(null);
    try {
      const [overviewRes, topRes, activityRes, catRes] = await Promise.all([
        get("businessman_reports", { action: "overview" }),
        get("businessman_reports", { action: "top_rated" }),
        get("businessman_reports", { action: "recent_activity" }),
        get("businessman_reports", { action: "catalog_stats" }),
      ]);
      setOverview(overviewRes.data);
      setTopRated(topRes.data || []);
      setActivity(activityRes.data || []);
      setCatalogStats(catRes.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const handleDownloadInventory = async () => {
    setDownloading("inventory");
    try {
      const res = await get("businessman_reports", { action: "inventory_report" });
      const items = res.data || [];
      exportPdf({
        title: "Inventario Actual - Mis Repuestos",
        columns: ["Producto", "Marca", "Categoria", "Precio", "Calificacion", "Resenas", "Ultima Actualizacion"],
        rows: items.map((i) => [
          i.replacement_name,
          i.brand || "\u2014",
          i.category || "\u2014",
          `$${parseFloat(i.price).toFixed(2)}`,
          parseFloat(i.rating).toFixed(1),
          i.reviews,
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
      const res = await get("businessman_reports", { action: "popular_report" });
      const items = res.data || [];
      exportPdf({
        title: "Repuestos Mas Populares - Mi Catalogo",
        columns: ["Producto", "Marca", "Categoria", "Precio", "Calificacion", "Resenas"],
        rows: items.map((i) => [
          i.name,
          i.brand || "\u2014",
          i.category || "\u2014",
          i.price ? `$${parseFloat(i.price).toFixed(2)}` : "\u2014",
          parseFloat(i.rating).toFixed(1),
          i.reviews,
        ]),
      });
    } catch (err) {
      alert("Error al descargar el reporte: " + err.message);
    } finally {
      setDownloading(null);
    }
  };

  if (loading) return <LoadingState message="Cargando reportes..." />;
  if (error) return <ErrorState message={error} onRetry={fetchAll} />;

  return (
    <>
      <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginBottom: "16px" }} className="no-print">
        <button
          className="ds-action-btn"
          onClick={handleDownloadInventory}
          disabled={downloading === "inventory"}
          style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
        >
          <span className="material-symbols-outlined">inventory_2</span>
          {downloading === "inventory" ? "Descargando reporte..." : "Descargar Inventario (PDF)"}
        </button>
        <button
          className="ds-action-btn"
          onClick={handleDownloadPopular}
          disabled={downloading === "popular"}
          style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
        >
          <span className="material-symbols-outlined">emoji_events</span>
          {downloading === "popular" ? "Descargando reporte..." : "Descargar Populares (PDF)"}
        </button>
      </div>

      <div className="ds-stats-grid">
        <div className="ds-stat-card">
          <div className="ds-stat-header">
            <div className="ds-stat-icon">
              <span className="material-symbols-outlined">inventory_2</span>
            </div>
          </div>
          <p className="ds-stat-label">Piezas en Catálogo</p>
          <h3 className="ds-stat-value">{overview?.catalog_items || 0}</h3>
        </div>
        <div className="ds-stat-card">
          <div className="ds-stat-header">
            <div className="ds-stat-icon" style={{ background: "#ffdbce", color: "#a73a00" }}>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            </div>
          </div>
          <p className="ds-stat-label">Calificación Promedio</p>
          <h3 className="ds-stat-value">{overview?.avg_rating || "0.0"}</h3>
        </div>
        <div className="ds-stat-card">
          <div className="ds-stat-header">
            <div className="ds-stat-icon">
              <span className="material-symbols-outlined">rate_review</span>
            </div>
          </div>
          <p className="ds-stat-label">Calificaciones</p>
          <h3 className="ds-stat-value">{overview?.total_ratings || 0}</h3>
        </div>
        <div className="ds-stat-card">
          <div className="ds-stat-header">
            <div className="ds-stat-icon">
              <span className="material-symbols-outlined">reviews</span>
            </div>
          </div>
          <p className="ds-stat-label">Comentarios</p>
          <h3 className="ds-stat-value">{overview?.total_comments || 0}</h3>
        </div>
      </div>

      <div className="ds-panel-grid">
        <div className="ds-panel">
          <div className="ds-panel-header">
            <h3 className="ds-panel-title">
              <span className="material-symbols-outlined">emoji_events</span>
              Piezas Mejor Calificadas
            </h3>
          </div>
          <div className="ds-top-list">
            {topRated.length > 0 ? (
              topRated.map((item, idx) => (
                <div key={item.id} className="ds-top-item">
                  <div className="ds-top-rank">{idx + 1}</div>
                  <div className="ds-top-info">
                    <p className="ds-top-name">{item.name}</p>
                    <p className="ds-top-meta">{item.brand || "—"}</p>
                  </div>
                  <div className="ds-top-rating">
                    <span className="material-symbols-outlined" style={{ fontSize: 16, color: "#fd651e", fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="ds-top-score">{parseFloat(item.rating).toFixed(1)}</span>
                    <span className="ds-top-reviews">({item.reviews})</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="ds-empty-cell">Sin calificaciones todavía.</p>
            )}
          </div>
        </div>

        <div className="ds-panel">
          <div className="ds-panel-header">
            <h3 className="ds-panel-title">
              <span className="material-symbols-outlined">category</span>
              Piezas por Categoría
            </h3>
          </div>
          <div className="ds-top-list">
            {catalogStats.length > 0 ? (
              catalogStats.map((cat, idx) => (
                <div key={idx} className="ds-top-item">
                  <div className="ds-top-rank">{idx + 1}</div>
                  <div className="ds-top-info">
                    <p className="ds-top-name">{cat.category}</p>
                    <p className="ds-top-meta">{cat.total} pieza{cat.total !== 1 ? "s" : ""}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="ds-empty-cell">Sin datos de categorías.</p>
            )}
          </div>
        </div>
      </div>

      <div className="ds-panel">
        <div className="ds-panel-header">
          <h3 className="ds-panel-title">
            <span className="material-symbols-outlined">history</span>
            Actividad Reciente
          </h3>
        </div>
        <div className="ds-reviews-list">
          {activity.length > 0 ? (
            activity.slice(0, 5).map((item, idx) => (
              <div key={idx} className="ds-review-item">
                <p className="ds-review-name">{item.buyer_name}</p>
                <p className="ds-review-text">
                  en <strong>{item.replacement_name}</strong>
                </p>
                <p className="ds-review-text">&quot;{item.message}&quot;</p>
              </div>
            ))
          ) : (
            <p className="ds-empty-cell">Sin actividad reciente.</p>
          )}
        </div>
      </div>
    </>
  );
};

export default BusinessmanReports;
