import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { get } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import "./Dashboard.css";

const ADMIN_LINKS = [
  { icon: "dashboard", label: "Dashboard", active: true },
  { icon: "group", label: "Usuarios" },
  { icon: "store", label: "Comercios" },
  { icon: "build", label: "Repuestos" },
  { icon: "settings", label: "Configuración" },
];

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const userId = localStorage.getItem("user_id");

  const fetchDashboard = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await get("dashboard_admin", { user_id: userId });
      setData(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, [userId]);

  if (loading) return <LoadingState message="Cargando panel de administración..." />;
  if (error) return <ErrorState message={error} onRetry={fetchDashboard} />;
  if (!data) return null;

  const { stats, recent_buyers, recent_trades, top_rated } = data;

  const handleLogout = () => {
    localStorage.removeItem("user_type");
    localStorage.removeItem("user_id");
    navigate("/");
  };

  return (
    <div style={{ display: "flex", width: "100%", minHeight: "100vh" }}>
      {/* Sidebar */}
      <aside className="ds-sidebar">
        <div className="ds-sidebar-header">
          <div className="ds-sidebar-brand">AutoParts Pro</div>
          <div className="ds-sidebar-user">
            <img
              alt="Admin Profile"
              className="ds-sidebar-avatar"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhcEAc5lv4sqmrX45x8XsVPBaXsAtBVpnFsKgTfhJNZPjdXusAkhuUC_gIApZuZOQUtaoupWU0nL6M7cZDK6ZPo63O5huXo5xwDok92JhnhzZ4DNrpY2Bv11gz6I1C4hC6-tb81MF-rzsv81OWa3AabxdvBeCvzLhpcsEH0IFuXLAeTv7o3esgY8oQc2roSo4LUfB5raVfLBg2L-hocT186jSXNT_ViblzzONupra9r7SOQh-WtDHrJvNvQnuRY90vTONngkYc1hg"
            />
            <div className="ds-sidebar-user-text">
              <span className="ds-sidebar-user-name">Admin Hub</span>
              <span className="ds-sidebar-user-role">Super Admin</span>
            </div>
          </div>
        </div>

        <nav className="ds-sidebar-nav">
          {ADMIN_LINKS.map((link) => (
            <button
              key={link.label}
              className={`ds-sidebar-link ${link.active ? "active" : ""}`}
            >
              <span className="material-symbols-outlined">{link.icon}</span>
              {link.label}
            </button>
          ))}
        </nav>

        <div className="ds-sidebar-footer">
          <button className="ds-sidebar-btn">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>add</span>
            Nueva Pieza
          </button>
          <div className="ds-sidebar-footer-links">
            <a href="#">
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>shield_lock</span>
              Seguridad
            </a>
            <a href="#">
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>contact_support</span>
              Soporte
            </a>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="ds-main">
        {/* TopBar */}
        <header className="ds-topbar">
          <div className="ds-topbar-left">
            <div className="ds-topbar-left-mobile">
              <span className="material-symbols-outlined ds-topbar-icon">menu</span>
            </div>
            <h2 className="ds-topbar-title">Admin Dashboard</h2>
          </div>
          <div className="ds-topbar-right">
            <span className="material-symbols-outlined ds-topbar-icon">notifications</span>
            <span className="material-symbols-outlined ds-topbar-icon">help_outline</span>
            <span className="ds-topbar-avatar"></span>
          </div>
        </header>

        {/* Content */}
        <div className="ds-content">
          {/* Stats */}
          <div className="ds-stats-grid">
            <div className="ds-stat-card">
              <div className="ds-stat-header">
                <div className="ds-stat-icon">
                  <span className="material-symbols-outlined">group</span>
                </div>
                <span className="ds-stat-badge ds-stat-badge--green">
                  <span className="material-symbols-outlined" style={{ fontSize: 14 }}>trending_up</span>
                  Activos
                </span>
              </div>
              <p className="ds-stat-label">Compradores</p>
              <h3 className="ds-stat-value">{stats.buyers || 0}</h3>
            </div>

            <div className="ds-stat-card">
              <div className="ds-stat-header">
                <div className="ds-stat-icon">
                  <span className="material-symbols-outlined">store</span>
                </div>
                <span className="ds-stat-badge ds-stat-badge--muted">Registrados</span>
              </div>
              <p className="ds-stat-label">Vendedores</p>
              <h3 className="ds-stat-value">{stats.businessmen || 0}</h3>
            </div>

            <div className="ds-stat-card">
              <div className="ds-stat-header">
                <div className="ds-stat-icon">
                  <span className="material-symbols-outlined">build</span>
                </div>
                <span className="ds-stat-badge ds-stat-badge--muted">Totales</span>
              </div>
              <p className="ds-stat-label">Repuestos</p>
              <h3 className="ds-stat-value">{stats.replacements || 0}</h3>
            </div>

            <div className="ds-stat-card">
              <div className="ds-stat-header">
                <div className="ds-stat-icon">
                  <span className="material-symbols-outlined">inventory_2</span>
                </div>
                <span className="ds-stat-badge ds-stat-badge--muted">Publicados</span>
              </div>
              <p className="ds-stat-label">En catálogo</p>
              <h3 className="ds-stat-value">{stats.catalog_items || 0}</h3>
            </div>

            <div className="ds-stat-card">
              <div className="ds-stat-header">
                <div className="ds-stat-icon">
                  <span className="material-symbols-outlined">rate_review</span>
                </div>
                <span className="ds-stat-badge ds-stat-badge--green">
                  <span className="material-symbols-outlined" style={{ fontSize: 14 }}>trending_up</span>
                  Nuevas
                </span>
              </div>
              <p className="ds-stat-label">Reseñas</p>
              <h3 className="ds-stat-value">{stats.comments || 0}</h3>
            </div>

            <div className="ds-stat-card">
              <div className="ds-stat-header">
                <div className="ds-stat-icon" style={{ background: "#ffdbce", color: "#a73a00" }}>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                </div>
                <span className="ds-stat-badge ds-stat-badge--muted">Totales</span>
              </div>
              <p className="ds-stat-label">Calificaciones</p>
              <h3 className="ds-stat-value">{stats.qualifications || 0}</h3>
            </div>
          </div>

          {/* Recent Buyers + Trades */}
          <div className="ds-panel-grid">
            <div className="ds-panel">
              <div className="ds-panel-header">
                <h3 className="ds-panel-title">
                  <span className="material-symbols-outlined" style={{ fontSize: 22, verticalAlign: "middle", marginRight: 8, color: "#a73a00" }}>group</span>
                  Compradores Recientes
                </h3>
              </div>
              <div className="ds-reviews-list">
                {recent_buyers && recent_buyers.length > 0 ? (
                  recent_buyers.slice(0, 5).map((b) => (
                    <div key={b.id} className="ds-review-item" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <p className="ds-review-name">{b.name}</p>
                        <p className="ds-review-date">{b.email}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p style={{ color: "#45464d", fontSize: 14, padding: "16px 0", textAlign: "center" }}>
                    No hay compradores registrados aún.
                  </p>
                )}
              </div>
            </div>

            <div className="ds-panel">
              <div className="ds-panel-header">
                <h3 className="ds-panel-title">
                  <span className="material-symbols-outlined" style={{ fontSize: 22, verticalAlign: "middle", marginRight: 8, color: "#a73a00" }}>store</span>
                  Comercios Registrados
                </h3>
              </div>
              <div className="ds-reviews-list">
                {recent_trades && recent_trades.length > 0 ? (
                  recent_trades.slice(0, 5).map((t) => (
                    <div key={t.id} className="ds-review-item" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <p className="ds-review-name">{t.name}</p>
                        <p className="ds-review-date">{t.address || "Sin dirección"}</p>
                      </div>
                      {t.id_fiscal && (
                        <span style={{ fontSize: 12, fontWeight: 600, color: "#a73a00", whiteSpace: "nowrap" }}>
                          {t.id_fiscal}
                        </span>
                      )}
                    </div>
                  ))
                ) : (
                  <p style={{ color: "#45464d", fontSize: 14, padding: "16px 0", textAlign: "center" }}>
                    No hay comercios registrados aún.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Top Rated Parts */}
          <div className="ds-table-wrap">
            <div className="ds-table-header">
              <h3 className="ds-table-title">
                <span className="material-symbols-outlined" style={{ fontSize: 22, verticalAlign: "middle", marginRight: 8, color: "#a73a00" }}>emoji_events</span>
                Piezas Mejor Calificadas
              </h3>
            </div>
            <div className="ds-table-scroll">
              <table className="ds-table">
                <thead>
                  <tr>
                    <th>Pieza</th>
                    <th>Marca</th>
                    <th>Calificación</th>
                    <th>Reseñas</th>
                    <th style={{ textAlign: "right", paddingRight: 8 }}>Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {top_rated && top_rated.length > 0 ? (
                    top_rated.slice(0, 5).map((item) => (
                      <tr key={item.id}>
                        <td>
                          <div className="ds-table-product">
                            <div className="ds-table-product-img-placeholder">
                              <span className="material-symbols-outlined">build</span>
                            </div>
                            <div>
                              <p className="ds-table-product-name">{item.name}</p>
                            </div>
                          </div>
                        </td>
                        <td>{item.brand || "—"}</td>
                        <td className="ds-table-sold">{item.rating}/5</td>
                        <td className="ds-table-sku">{item.reviews}</td>
                        <td style={{ textAlign: "right" }}>
                          <Link
                            to={`/pieza/${item.id}`}
                            className="dashboard-link-btn"
                          >
                            Ver
                          </Link>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} style={{ textAlign: "center", padding: "40px 0", color: "#45464d" }}>
                        No hay calificaciones registradas aún.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Actions */}
          <div className="ds-actions">
            <Link to="/" className="ds-action-btn" onClick={handleLogout}>
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>logout</span>
              Cerrar Sesión
            </Link>
            <Link to="/search?query=repuestos" className="ds-action-btn">
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>search</span>
              Ver catálogo
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
