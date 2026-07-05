import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { get, post, clearTokens, getRefreshToken } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import AdminUsers from "./AdminUsers";
import AdminTrades from "./AdminTrades";
import AdminTradeDetail from "./AdminTradeDetail";
import AdminCatalog from "./AdminCatalog";
import AdminSettings from "./AdminSettings";
import AdminReports from "./AdminReports";
import "./AdminDashboard.css";

const SECTIONS = [
  { key: "dashboard", icon: "dashboard", label: "Dashboard" },
  { key: "users", icon: "group", label: "Usuarios" },
  { key: "trades", icon: "store", label: "Comercios" },
  { key: "catalog", icon: "build", label: "Repuestos" },
  { key: "reportes", icon: "bar_chart", label: "Reportes" },
  { key: "settings", icon: "settings", label: "Configuración" },
];

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [section, setSection] = useState("dashboard");
  const [sectionData, setSectionData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const fetchDashboard = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await get("dashboard_admin");
      setData(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleLogout = async () => {
    try {
      await post("logout", { refresh_token: getRefreshToken() });
    } catch {}
    clearTokens();
    navigate("/login", { replace: true });
  };

  const handleViewTradeDetail = (tradeId) => {
    setSection("tradeDetail");
    setSectionData({ tradeId });
  };

  const handleBackToTrades = () => {
    setSection("trades");
    setSectionData(null);
  };

  const getCurrentLabel = () => {
    const found = SECTIONS.find((s) => s.key === section);
    if (found) return found.label;
    if (section === "tradeDetail") return "Detalle del Comercio";
    return "Admin";
  };

  const renderContent = () => {
    switch (section) {
      case "users":
        return <AdminUsers />;
      case "trades":
        return <AdminTrades onViewDetail={handleViewTradeDetail} />;
      case "tradeDetail":
        return sectionData ? (
          <AdminTradeDetail tradeId={sectionData.tradeId} onBack={handleBackToTrades} />
        ) : (
          <AdminTrades onViewDetail={handleViewTradeDetail} />
        );
      case "catalog":
        return <AdminCatalog />;
      case "reportes":
        return <AdminReports />;
      case "settings":
        return <AdminSettings />;
      default:
        return renderDashboard();
    }
  };

  const renderDashboard = () => {
    if (loading) return <LoadingState message="Cargando panel de administración..." />;
    if (error) return <ErrorState message={error} onRetry={fetchDashboard} />;
    if (!data) return null;

    const { stats, recent_buyers, recent_trades, top_rated } = data;

    return (
      <>
        <div className="ad-stats-grid">
          <div className="ad-stat-card">
            <div className="ad-stat-header">
              <div className="ad-stat-icon">
                <span className="material-symbols-outlined">group</span>
              </div>
              <span className="ad-stat-badge ad-stat-badge--green">
                Activos
              </span>
            </div>
            <p className="ad-stat-label">Compradores</p>
            <h3 className="ad-stat-value">{stats.buyers || 0}</h3>
          </div>

          <div className="ad-stat-card">
            <div className="ad-stat-header">
              <div className="ad-stat-icon">
                <span className="material-symbols-outlined">store</span>
              </div>
              <span className="ad-stat-badge ad-stat-badge--muted">Registrados</span>
            </div>
            <p className="ad-stat-label">Vendedores</p>
            <h3 className="ad-stat-value">{stats.businessmen || 0}</h3>
          </div>

          <div className="ad-stat-card">
            <div className="ad-stat-header">
              <div className="ad-stat-icon">
                <span className="material-symbols-outlined">build</span>
              </div>
              <span className="ad-stat-badge ad-stat-badge--muted">Totales</span>
            </div>
            <p className="ad-stat-label">Repuestos</p>
            <h3 className="ad-stat-value">{stats.replacements || 0}</h3>
          </div>

          <div className="ad-stat-card">
            <div className="ad-stat-header">
              <div className="ad-stat-icon">
                <span className="material-symbols-outlined">inventory_2</span>
              </div>
              <span className="ad-stat-badge ad-stat-badge--muted">Publicados</span>
            </div>
            <p className="ad-stat-label">En catálogo</p>
            <h3 className="ad-stat-value">{stats.catalog_items || 0}</h3>
          </div>

          <div className="ad-stat-card">
            <div className="ad-stat-header">
              <div className="ad-stat-icon">
                <span className="material-symbols-outlined">rate_review</span>
              </div>
              <span className="ad-stat-badge ad-stat-badge--green">
                Nuevas
              </span>
            </div>
            <p className="ad-stat-label">Reseñas</p>
            <h3 className="ad-stat-value">{stats.comments || 0}</h3>
          </div>

          <div className="ad-stat-card">
            <div className="ad-stat-header">
              <div className="ad-stat-icon" style={{ background: "#ffdbce", color: "#a73a00" }}>
                <span className="material-symbols-outlined">star</span>
              </div>
              <span className="ad-stat-badge ad-stat-badge--muted">Totales</span>
            </div>
            <p className="ad-stat-label">Calificaciones</p>
            <h3 className="ad-stat-value">{stats.qualifications || 0}</h3>
          </div>
        </div>

        <div className="ad-panel-grid">
          <div className="ad-panel">
            <div className="ad-panel-header">
              <h3 className="ad-panel-title">
                Compradores Recientes
              </h3>
            </div>
            <div className="ad-list">
              {recent_buyers && recent_buyers.length > 0 ? (
                recent_buyers.slice(0, 5).map((b) => (
                  <div key={b.id} className="ad-list-item">
                    <div>
                      <p className="ad-list-name">{b.name}</p>
                      <p className="ad-list-meta">{b.email}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="ad-empty">No hay compradores registrados aún.</p>
              )}
            </div>
          </div>

          <div className="ad-panel">
            <div className="ad-panel-header">
              <h3 className="ad-panel-title">
                Comercios Registrados
              </h3>
            </div>
            <div className="ad-list">
              {recent_trades && recent_trades.length > 0 ? (
                recent_trades.slice(0, 5).map((t) => (
                  <div key={t.id} className="ad-list-item">
                    <div>
                      <p className="ad-list-name">{t.name}</p>
                      <p className="ad-list-meta">{t.address || "Sin dirección"}</p>
                    </div>
                    {t.id_fiscal && (
                      <span className="ad-fiscal-badge">{t.id_fiscal}</span>
                    )}
                  </div>
                ))
              ) : (
                <p className="ad-empty">No hay comercios registrados aún.</p>
              )}
            </div>
          </div>
        </div>

        <div className="ad-table-wrap">
          <div className="ad-table-header">
            <h3 className="ad-table-title">
              Piezas Mejor Calificadas
            </h3>
          </div>
          <div className="ad-table-scroll">
            <table className="ad-table">
              <thead>
                <tr>
                  <th>Pieza</th>
                  <th>Marca</th>
                  <th>Calificación</th>
                  <th>Reseñas</th>
                </tr>
              </thead>
              <tbody>
                {top_rated && top_rated.length > 0 ? (
                  top_rated.slice(0, 5).map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="ad-table-product">
                          <span className="material-symbols-outlined ad-table-product-icon">build</span>
                          <p className="ad-table-product-name">{item.name}</p>
                        </div>
                      </td>
                      <td>{item.brand || "—"}</td>
                      <td>{item.rating}/5</td>
                      <td>{item.reviews}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="ad-empty-cell">Sin calificaciones aún.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </>
    );
  };

  return (
    <div className="ad-layout">
      <aside className="ad-sidebar">
        <div className="ad-sidebar-header">
          <div className="ad-sidebar-brand">AutoParts Pro</div>
          <div className="ad-sidebar-user">
            <div className="ad-sidebar-avatar">A</div>
            <div className="ad-sidebar-user-text">
              <span className="ad-sidebar-user-name">Admin Hub</span>
              <span className="ad-sidebar-user-role">Super Admin</span>
            </div>
          </div>
        </div>

        <nav className="ad-sidebar-nav">
          {SECTIONS.map((s) => (
            <button
              key={s.key}
              className={`ad-sidebar-link ${section === s.key ? "active" : ""}`}
              onClick={() => {
                setSection(s.key);
                setSectionData(null);
              }}
            >
              <span className="material-symbols-outlined">{s.icon}</span>
              {s.label}
            </button>
          ))}
        </nav>
      </aside>

      <div className="ad-main">
        <header className="ad-topbar">
          <div className="ad-topbar-left">
            <h2 className="ad-topbar-title">
              {getCurrentLabel()}
            </h2>
          </div>

          <div className="ad-actions">
            <Link to="/search?query=repuestos" className="ds-action-btn">
              <span className="material-symbols-outlined">search</span>
              Ver catálogo
            </Link>
            <button className="ad-action-btn" onClick={handleLogout} style={{ background: "none", border: "1px solid #d3e4fe", borderRadius: "8px", padding: "8px 16px", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "6px", fontFamily: "inherit", fontSize: "14px", fontWeight: 500, color: "#991b1b" }}>
              <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>logout</span>
              Cerrar Sesion
            </button>
          </div>
        </header>

        <div className="ad-content">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
