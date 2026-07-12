import { useState, useEffect, useRef, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { get, post, del, clearTokens, getRefreshToken } from "../../config/api";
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

  const [historyItems, setHistoryItems] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(false);
  const searchWrapRef = useRef(null);

  const userType = localStorage.getItem("user_type");
  const isLoggedIn = !!userType;

  const fetchHistory = useCallback(async () => {
    if (!isLoggedIn) return;
    setHistoryLoading(true);
    try {
      const res = await get("search_history");
      setHistoryItems(res.data || []);
    } catch {
      setHistoryItems([]);
    } finally {
      setHistoryLoading(false);
    }
  }, [isLoggedIn]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target)) {
        setShowHistory(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const saveSearch = useCallback(async (q) => {
    if (!isLoggedIn || !q.trim()) return;
    try {
      await post("search_history", { search_query: q.trim() });
    } catch {}
  }, [isLoggedIn]);

  const handleSearch = async (e) => {
    e.preventDefault();
    const q = query.trim() || "";
    await saveSearch(q);
    navigate(`/search?query=${encodeURIComponent(q)}`);
    setMobileOpen(false);
    setShowHistory(false);
  };

  const handleHistoryClick = async (term) => {
    setQuery(term);
    setShowHistory(false);
    await saveSearch(term);
    navigate(`/search?query=${encodeURIComponent(term)}`);
  };

  const handleDeleteItem = async (e, id) => {
    e.stopPropagation();
    try {
      await del("search_history", { id });
      setHistoryItems((prev) => prev.filter((item) => item.id !== id));
    } catch {}
  };

  const handleClearHistory = async (e) => {
    e.stopPropagation();
    try {
      await del("search_history_clear");
      setHistoryItems([]);
    } catch {}
  };

  const handleFocus = () => {
    if (isLoggedIn) {
      fetchHistory();
      setShowHistory(true);
    }
  };

  const handleLogout = async () => {
    try { await post("logout", { refresh_token: getRefreshToken() }); } catch {}
    clearTokens();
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

        <div className="navbar-search-wrap" ref={searchWrapRef}>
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
              onFocus={handleFocus}
              autoComplete="off"
            />
          </form>
          {showHistory && isLoggedIn && (
            <div className="nh-dropdown">
              <div className="nh-header">
                <span className="material-symbols-outlined nh-header-icon">history</span>
                Búsquedas recientes
              </div>
              {historyLoading ? (
                <div className="nh-loading">Cargando...</div>
              ) : historyItems.length === 0 ? (
                <div className="nh-empty">No hay búsquedas recientes.</div>
              ) : (
                <ul className="nh-list">
                  {historyItems.map((item) => (
                    <li key={item.id} className="nh-item" onClick={() => handleHistoryClick(item.search_query)}>
                      <span className="material-symbols-outlined nh-item-icon">schedule</span>
                      <span className="nh-item-text">{item.search_query}</span>
                      <button
                        className="nh-item-delete"
                        onClick={(e) => handleDeleteItem(e, item.id)}
                        title="Eliminar"
                      >
                        <span className="material-symbols-outlined">close</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              {historyItems.length > 0 && (
                <button className="nh-clear-btn" onClick={handleClearHistory}>
                  <span className="material-symbols-outlined nh-clear-icon">delete_sweep</span>
                  Limpiar historial completo
                </button>
              )}
            </div>
          )}
        </div>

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
