import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { get } from "../../config/api";
import "../../views/Dashboard/Dashboard.css";

const SIDEBAR_LINKS = [
  { to: "/dashboard/vendedor", icon: "dashboard", label: "Dashboard" },
  { to: "/dashboard/vendedor/ventas", icon: "bar_chart", label: "Sales" },
  { to: "/dashboard/vendedor/inventario", icon: "minor_crash", label: "Inventory" },
  { to: "/dashboard/vendedor/reviews", icon: "grade", label: "Customer Reviews" },
  { to: "/dashboard/vendedor/configuracion", icon: "settings", label: "Account Settings" },
];

const BusinessmanLayout = ({ children }) => {
  const { pathname } = useLocation();
  const userId = localStorage.getItem("user_id");
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (!userId) return;
    get("businessman_settings", { action: "get_settings", user_id: userId })
      .then((res) => setProfile(res.data))
      .catch(() => {});
  }, [userId]);

  return (
    <div style={{ display: "flex", width: "100%", minHeight: 0 }}>
      <aside className="ds-sidebar">
        <div className="ds-sidebar-header">
          <div className="ds-sidebar-brand">AutoParts Pro</div>
          <div className="ds-sidebar-user">
            <div className="ds-sidebar-avatar" style={{
              width: 40, height: 40, borderRadius: "9999px", background: "#fd651e",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "#fff", fontWeight: 700, fontSize: 16, flexShrink: 0,
            }}>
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

        <div className="ds-sidebar-footer">
          <Link to="/dashboard/vendedor/inventario" className="ds-sidebar-btn">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>add</span>
            List New Part
          </Link>
        </div>
      </aside>

      <div className="ds-main" style={{ overflow: "auto" }}>
        <div className="ds-content">
          {children}
        </div>
      </div>
    </div>
  );
};

export default BusinessmanLayout;
