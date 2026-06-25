import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { get } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import "./Dashboard.css";

const BusinessmanDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const [reviews, setReviews] = useState([]);
  const userId = localStorage.getItem("user_id");

  const fetchDashboard = async () => {
    setLoading(true);
    setError(null);
    try {
      const [overviewRes, reviewsRes] = await Promise.all([
        get("dashboard_businessman", { action: "overview", user_id: userId }),
        get("dashboard_businessman", { action: "reviews", user_id: userId }),
      ]);
      setData(overviewRes.data);
      setReviews(reviewsRes.data?.comments || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, [userId]);

  const timeAgo = (dateStr) => {
    if (!dateStr) return "";
    const now = new Date();
    const date = new Date(dateStr);
    const diffMs = now - date;
    const diffDays = Math.floor(diffMs / 86400000);
    if (diffDays === 0) return "Hoy";
    if (diffDays === 1) return "Ayer";
    if (diffDays < 7) return `hace ${diffDays} días`;
    if (diffDays < 30) return `hace ${Math.floor(diffDays / 7)} semanas`;
    return `hace ${Math.floor(diffDays / 30)} meses`;
  };

  const renderStars = (rating) => {
    const num = parseFloat(rating) || 0;
    const full = Math.floor(num);
    const half = num % 1 >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    return (
      <>
        {Array.from({ length: full }, (_, i) => (
          <span key={`f${i}`} className="material-symbols-outlined" style={{ fontSize: 18, color: "#fd651e", fontVariationSettings: "'FILL' 1" }}>star</span>
        ))}
        {half === 1 && <span className="material-symbols-outlined" style={{ fontSize: 18, color: "#fd651e", fontVariationSettings: "'FILL' 1" }}>star_half</span>}
        {Array.from({ length: empty }, (_, i) => (
          <span key={`e${i}`} className="material-symbols-outlined" style={{ fontSize: 18 }}>star</span>
        ))}
      </>
    );
  };

  if (loading) return <LoadingState message="Cargando panel del vendedor..." />;
  if (error) return <ErrorState message={error} onRetry={fetchDashboard} />;
  if (!data) return null;

  const { stats, catalog } = data;

  const topRated = [...(catalog || [])]
    .filter((i) => i.rating > 0)
    .sort((a, b) => b.rating - a.rating || (b.reviews || 0) - (a.reviews || 0))
    .slice(0, 5);

  return (
    <>
      <div className="ds-stats-grid">
        <div className="ds-stat-card">
          <div className="ds-stat-header">
            <div className="ds-stat-icon" style={{ background: "#ffdbce", color: "#a73a00" }}>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            </div>
          </div>
          <p className="ds-stat-label">Calificación Promedio</p>
          <h3 className="ds-stat-value">{stats.avg_rating || "0.0"}</h3>
          <div className="ds-stat-micro-stars">{renderStars(stats.avg_rating)}</div>
        </div>

        <div className="ds-stat-card">
          <div className="ds-stat-header">
            <div className="ds-stat-icon">
              <span className="material-symbols-outlined">inventory_2</span>
            </div>
          </div>
          <p className="ds-stat-label">Piezas en Catálogo</p>
          <h3 className="ds-stat-value">{stats.catalog_items || 0}</h3>
        </div>

        <div className="ds-stat-card">
          <div className="ds-stat-header">
            <div className="ds-stat-icon">
              <span className="material-symbols-outlined">rate_review</span>
            </div>
          </div>
          <p className="ds-stat-label">Calificaciones</p>
          <h3 className="ds-stat-value">{stats.total_ratings || 0}</h3>
        </div>

        <div className="ds-stat-card">
          <div className="ds-stat-header">
            <div className="ds-stat-icon">
              <span className="material-symbols-outlined">reviews</span>
            </div>
          </div>
          <p className="ds-stat-label">Comentarios</p>
          <h3 className="ds-stat-value">{stats.total_comments || 0}</h3>
        </div>
      </div>

      <div className="ds-panel-grid">
        <div className="ds-panel">
          <div className="ds-panel-header">
            <h3 className="ds-panel-title">
              <span className="material-symbols-outlined" style={{ fontSize: 22, verticalAlign: "middle", marginRight: 8, color: "#a73a00" }}>reviews</span>
              Reseñas Recientes
            </h3>
          </div>
          <div className="ds-reviews-list">
            {reviews.length > 0 ? (
              reviews.slice(0, 5).map((review) => (
                <div key={review.id} className="ds-review-item">
                  <div className="ds-review-top">
                    <div className="ds-review-author">
                      <div className="ds-review-avatar-placeholder">
                        {review.buyer_name?.charAt(0)?.toUpperCase() || "?"}
                      </div>
                      <div>
                        <p className="ds-review-name">{review.buyer_name || "Anónimo"}</p>
                        <p className="ds-review-date">{timeAgo(review.last_update)}</p>
                      </div>
                    </div>
                  </div>
                  <p className="ds-review-text" style={{ fontSize: 12, color: "#45464d", marginBottom: 4 }}>
                    en <strong>{review.replacement_name}</strong>
                  </p>
                  <p className="ds-review-text">&quot;{review.message}&quot;</p>
                </div>
              ))
            ) : (
              <p style={{ textAlign: "center", padding: 24, color: "#45464d" }}>
                No hay reseñas todavía.
              </p>
            )}
          </div>
          <div className="ds-panel-footer">
            <Link to="/dashboard/vendedor/reviews" className="ds-action-btn" style={{ width: "100%", justifyContent: "center" }}>
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>grade</span>
              Ver todas las reseñas
            </Link>
          </div>
        </div>

        <div className="ds-panel">
          <div className="ds-panel-header">
            <h3 className="ds-panel-title">
              <span className="material-symbols-outlined" style={{ fontSize: 22, verticalAlign: "middle", marginRight: 8, color: "#a73a00" }}>emoji_events</span>
              Piezas Mejor Calificadas
            </h3>
          </div>
          <div className="ds-top-list">
            {topRated.length > 0 ? (
              topRated.map((item, idx) => (
                <div key={item.id} className="ds-top-item">
                  <div className="ds-top-rank">{idx + 1}</div>
                  <div className="ds-top-info">
                    <p className="ds-top-name">{item.replacement_name}</p>
                    <p className="ds-top-meta">{item.brand || "—"} · {item.category || "—"}</p>
                  </div>
                  <div className="ds-top-rating">
                    <span className="material-symbols-outlined" style={{ fontSize: 16, color: "#fd651e", fontVariationSettings: "'FILL' 1" }}>star</span>
                    <span className="ds-top-score">{item.rating.toFixed(1)}</span>
                    <span className="ds-top-reviews">({item.reviews})</span>
                  </div>
                </div>
              ))
            ) : (
              <p style={{ textAlign: "center", padding: 24, color: "#45464d" }}>
                Sin calificaciones todavía.
              </p>
            )}
          </div>
          <div className="ds-panel-footer">
            <Link to="/dashboard/vendedor/inventario" className="ds-action-btn" style={{ width: "100%", justifyContent: "center" }}>
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>inventory_2</span>
              Ir a Inventario
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default BusinessmanDashboard;
