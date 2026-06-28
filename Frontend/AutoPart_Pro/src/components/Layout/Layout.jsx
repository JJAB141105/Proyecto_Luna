import { useLocation } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import "./Layout.css";

const HIDE_NAV_PATHS = ["/login", "/register"];

const Layout = ({ children }) => {
  const { pathname } = useLocation();
  const isAuthPage = HIDE_NAV_PATHS.includes(pathname);
  const isDashboard = pathname.startsWith("/dashboard/") || pathname.startsWith("/ajustes/");
  const hideNav = isAuthPage || isDashboard;
  const hideFooter = isAuthPage || isDashboard;

  return (
    <div className="layout">
      {!hideNav && <Navbar />}
      <main className={`layout-content ${isAuthPage ? "layout-content--auth" : ""} ${isDashboard ? "layout-content--dashboard" : ""}`}>
        {children}
      </main>
      {!hideFooter && (
        <footer className="layout-footer">
          <div className="layout-footer-inner">
            <div className="layout-footer-brand">
              <span className="layout-footer-logo">AutoPart Pro</span>
              <p className="layout-footer-copy">
                &copy; 2026 AutoPart Pro. Sistema de recomendación y calificación de repuestos.
              </p>
            </div>
            <div className="layout-footer-links">
              <a href="#">Política de Privacidad</a>
              <a href="#">Términos del Servicio</a>
              <a href="#">Contacto</a>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default Layout;
