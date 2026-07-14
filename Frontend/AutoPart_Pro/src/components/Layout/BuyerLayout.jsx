import { Link, useLocation } from "react-router-dom";
import "./BuyerLayout.css";

const SIDEBAR_LINKS = [
  { to: "/ajustes/comprador", icon: "settings", label: "Configuración" },
  { to: "/ajustes/comprador/vehiculos", icon: "directions_car", label: "Mis Vehículos" },
  { to: "/ajustes/comprador/ascender", icon: "storefront", label: "Ser Vendedor" },
];

const TITLES = {
  "/ajustes/comprador": "Configuración",
  "/ajustes/comprador/vehiculos": "Mis Vehículos",
  "/ajustes/comprador/ascender": "Convertirse en Vendedor",
};

const BuyerLayout = ({ children }) => {
  const { pathname } = useLocation();
  const title = TITLES[pathname] || "Configuración";

  return (
    <div className="ad-layout">
      <aside className="ad-sidebar">
        <div className="ad-sidebar-header">
          <div className="ad-sidebar-brand">AutoParts Pro</div>
          <div className="ad-sidebar-user">
            <div className="ad-sidebar-avatar">C</div>
            <div className="ad-sidebar-user-text">
              <span className="ad-sidebar-user-name">Comprador</span>
              <span className="ad-sidebar-user-role">Comprador</span>
            </div>
          </div>
        </div>

        <nav className="ad-sidebar-nav">
          {SIDEBAR_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className={`ad-sidebar-link ${pathname === link.to ? "active" : ""}`}
            >
              <span className="material-symbols-outlined">{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </nav>
      </aside>

      <div className="ad-main">
        <header className="ad-topbar">
          <div className="ad-topbar-left">
            <h2 className="ad-topbar-title">{title}</h2>
          </div>
          <div className="ad-actions">
            <Link to="/search?query=" className="ad-action-btn">
              <span className="material-symbols-outlined">search</span>
              Ver catálogo
            </Link>
          </div>
        </header>
        <div className="ad-content">
          {children}
        </div>
      </div>
    </div>
  );
};

export default BuyerLayout;
