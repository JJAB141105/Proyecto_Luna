import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { DASHBOARD_PATHS } from "../ProtectedRoute/ProtectedRoute";
import "./Navbar.css";

const ROLE_LABELS = {
  buyer: "Comprador",
  businessman: "Vendedor",
  admin: "Administrador",
};

const Navbar = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const userType = localStorage.getItem("user_type");
  const isLoggedIn = !!userType;
  const dashboardPath = DASHBOARD_PATHS[userType];

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim() || "repuestos";
    navigate(`/search?query=${encodeURIComponent(q)}`);
    setMobileOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("user_type");
    localStorage.removeItem("user_id");
    navigate("/");
    setMobileOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="material-symbols-outlined navbar-brand-icon">
            precision_manufacturing
          </span>
          <span className="navbar-brand-name">AutoPart Pro</span>
        </Link>

        <form className="navbar-search" onSubmit={handleSearch}>
          <span className="material-symbols-outlined navbar-search-icon">
            search
          </span>
          <input
            className="navbar-search-input"
            type="text"
            placeholder="Buscar repuestos, marcas, categorías..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>

        <div className="navbar-links">
          {isLoggedIn ? (
            <>
              {dashboardPath && (
                <Link to={dashboardPath} className="navbar-btn navbar-btn-outline">
                  <span className="material-symbols-outlined">dashboard</span>
                  Home
                </Link>
              )}
              {userType === "businessman" ? (
                <Link to="/dashboard/vendedor/configuracion" className="navbar-btn navbar-btn-outline">
                  <span className="material-symbols-outlined">settings</span>
                  {ROLE_LABELS[userType] || userType}
                </Link>
              ) : (
                <Link to="/ajustes/comprador" className="navbar-btn navbar-btn-outline">
                  <span className="material-symbols-outlined">settings</span>
                  {ROLE_LABELS[userType] || userType}
                </Link>
              )}
              <button className="navbar-btn navbar-btn-logout" onClick={handleLogout}>
                Cerrar Sesión
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="navbar-btn navbar-btn-outline">
                Iniciar Sesión
              </Link>
              <Link to="/register" className="navbar-btn navbar-btn-primary">
                Registrarse
              </Link>
            </>
          )}
        </div>

        <button
          className="navbar-mobile-toggle"
          aria-label="Menú"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span className="material-symbols-outlined">
            {mobileOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {mobileOpen && (
        <div className="navbar-mobile-menu">
          <form className="navbar-mobile-search" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Buscar..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className="navbar-mobile-search-btn">
              <span className="material-symbols-outlined">search</span>
            </button>
          </form>

          {isLoggedIn ? (
            <>
              {dashboardPath && (
                <Link
                  to={dashboardPath}
                  className="navbar-mobile-btn"
                  onClick={() => setMobileOpen(false)}
                >
                  Mi Panel
                </Link>
              )}
{userType === "businessman" ? (
                <Link to="/dashboard/vendedor/configuracion" className="navbar-mobile-btn" onClick={() => setMobileOpen(false)}>
                  <span className="material-symbols-outlined">settings</span>
                  {ROLE_LABELS[userType] || userType}
                </Link>
              ) : (
                <Link to="/ajustes/comprador" className="navbar-mobile-btn" onClick={() => setMobileOpen(false)}>
                  <span className="material-symbols-outlined">settings</span>
                  {ROLE_LABELS[userType] || userType}
                </Link>
              )}
              <button className="navbar-mobile-btn" onClick={handleLogout}>
                Cerrar Sesión
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="navbar-mobile-btn" onClick={() => setMobileOpen(false)}>
                Iniciar Sesión
              </Link>
              <Link to="/register" className="navbar-mobile-btn" onClick={() => setMobileOpen(false)}>
                Registrarse
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
