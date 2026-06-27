import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { post } from "../../config/api";
import "./Navbar.css";

const ROLE_LABELS = {
  buyer: "Comprador",
  businessman: "Vendedor",
  admin: "Admin",
};

const ROLE_PATHS = {
  buyer: "/ajustes/comprador",
  businessman: "/dashboard/vendedor",
  admin: "/dashboard/admin",
};

const Navbar = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const userType = localStorage.getItem("user_type");
  const isLoggedIn = !!userType;

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim() || "repuestos";
    navigate(`/search?query=${encodeURIComponent(q)}`);
    setMobileOpen(false);
  };

  const handleLogout = async () => {
    try { await post("logout"); } catch {}
    localStorage.removeItem("token");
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
              <Link to="/" className="navbar-btn navbar-btn-outline">
                <span className="material-symbols-outlined">home</span>
                Home
              </Link>
              <Link to={ROLE_PATHS[userType] || "/"} className="navbar-btn navbar-btn-outline">
                <span className="material-symbols-outlined">person</span>
                {ROLE_LABELS[userType] || userType}
              </Link>
              <button className="navbar-btn navbar-btn-primary" onClick={handleLogout}>
                <span className="material-symbols-outlined">logout</span>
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
              <Link to="/" className="navbar-mobile-btn" onClick={() => setMobileOpen(false)}>
                <span className="material-symbols-outlined">home</span>
                Home
              </Link>
              <Link to={ROLE_PATHS[userType] || "/"} className="navbar-mobile-btn" onClick={() => setMobileOpen(false)}>
                <span className="material-symbols-outlined">person</span>
                {ROLE_LABELS[userType] || userType}
              </Link>
              <button className="navbar-mobile-btn" onClick={handleLogout}>
                <span className="material-symbols-outlined">logout</span>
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
