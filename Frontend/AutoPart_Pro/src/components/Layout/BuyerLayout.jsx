import { Link, useLocation } from "react-router-dom";
import "./BuyerLayout.css";

const BuyerLayout = ({ children }) => {
  const { pathname } = useLocation();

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
          <Link
            to="/ajustes/comprador"
            className={`ad-sidebar-link ${pathname === "/ajustes/comprador" ? "active" : ""}`}
          >
            <span className="material-symbols-outlined">settings</span>
            Configuración
          </Link>
        </nav>
      </aside>

      <div className="ad-main">
        <header className="ad-topbar">
          <div className="ad-topbar-left">
            <h2 className="ad-topbar-title">Configuración</h2>
          </div>
          <div className="ad-actions">
            <Link to="/search?query=repuestos" className="ad-action-btn">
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
