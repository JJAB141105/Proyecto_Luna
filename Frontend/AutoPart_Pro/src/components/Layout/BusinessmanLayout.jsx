import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { get, post, clearTokens, getRefreshToken } from "../../config/api";
import "../../views/Dashboard/Dashboard.css";

const SIDEBAR_LINKS = [
  { to: "/dashboard/vendedor", icon: "dashboard", label: "Dashboard" },
  { to: "/dashboard/vendedor/reviews", icon: "grade", label: "Reseñas" },
  { to: "/dashboard/vendedor/inventario", icon: "minor_crash", label: "Inventario" },
  { to: "/dashboard/vendedor/reportes", icon: "bar_chart", label: "Reportes" },
  { to: "/dashboard/vendedor/comercio", icon: "store", label: "Mi Comercio" },
  { to: "/dashboard/vendedor/configuracion", icon: "settings", label: "Configuración" },
];

const BusinessmanLayout = ({ children }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    get("businessman_settings", { action: "get_settings" })
      .then((res) => setProfile(res.data))
      .catch(() => {});
  }, []);

  const handleLogout = async () => {
    try { await post("logout", { refresh_token: getRefreshToken() }); } catch {}
    clearTokens();
    navigate("/");
  };

  const currentLink = SIDEBAR_LINKS.find((link) => link.to === pathname);
  const title = currentLink ? currentLink.label : "Dashboard";

  return (
    <div style={{ display: "flex", width: "100%", minHeight: 0 }}>
      <aside className="ds-sidebar">
        <div className="ds-sidebar-header">
          <div className="ds-sidebar-brand">AutoParts Pro</div>
          <div className="ds-sidebar-user">
            <div className="ds-sidebar-avatar">
              {profile?.name?.charAt(0)?.toUpperCase() || "S"}
            </div>
            <div className="ds-sidebar-user-text">
              <span className="ds-sidebar-user-name">{profile?.name || "Seller"}</span>
              <span className="ds-sidebar-user-role">{profile?.trade_name || "Vendor"}</span>
            </div>
          </div>
        </div>

        <nav className="ds-sidebar-nav">
          {SIDEBAR_LINKS.map((link) =>
            link.to ? (
              <Link
                key={link.label}
                to={link.to}
                className={`ds-sidebar-link ${pathname === link.to ? "active" : ""}`}
              >
                <span className="material-symbols-outlined">{link.icon}</span>
                {link.label}
              </Link>
            ) : (
              <a
                key={link.label}
                className="ds-sidebar-link"
                style={{ opacity: 0.5, cursor: "default" }}
              >
                <span className="material-symbols-outlined">{link.icon}</span>
                {link.label}
              </a>
            )
          )}
        </nav>

      </aside>

      <div className="ds-main">
        <header className="ds-topbar">
          <div className="ds-topbar-left">
            <h2 className="ds-topbar-title">{title}</h2>
          </div>
          <div className="ds-actions">
            <Link to="/search?query=" className="ds-action-btn">
              <span className="material-symbols-outlined">search</span>
              Ver catálogo
            </Link>
            <button onClick={handleLogout} className="ds-action-btn" style={{ color: "#991b1b", border: "none", cursor: "pointer" }}>
              <span className="material-symbols-outlined">logout</span>
              Cerrar sesión
            </button>
          </div>
        </header>
        <div className="ds-content">
          {children}
        </div>
      </div>
    </div>
  );
};

export default BusinessmanLayout;
