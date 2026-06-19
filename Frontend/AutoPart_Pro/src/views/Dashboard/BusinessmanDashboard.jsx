import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { get } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import "./Dashboard.css";

const DASHBOARD_LINKS = [
  { icon: "dashboard", label: "Dashboard", active: true },
  { icon: "minor_crash", label: "Inventory" },
  { icon: "receipt_long", label: "Sales Orders" },
  { icon: "grade", label: "Customer Reviews" },
  { icon: "settings", label: "Account Settings" },
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const BusinessmanDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const userId = localStorage.getItem("user_id");

  const fetchDashboard = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await get("dashboard_businessman", { user_id: userId });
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

  if (loading) return <LoadingState message="Cargando panel del vendedor..." />;
  if (error) return <ErrorState message={error} onRetry={fetchDashboard} />;
  if (!data) return null;

  const { stats, catalog } = data;

  const catalogItems = catalog || [];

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
              alt="Seller Profile"
              className="ds-sidebar-avatar"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhcEAc5lv4sqmrX45x8XsVPBaXsAtBVpnFsKgTfhJNZPjdXusAkhuUC_gIApZuZOQUtaoupWU0nL6M7cZDK6ZPo63O5huXo5xwDok92JhnhzZ4DNrpY2Bv11gz6I1C4hC6-tb81MF-rzsv81OWa3AabxdvBeCvzLhpcsEH0IFuXLAeTv7o3esgY8oQc2roSo4LUfB5raVfLBg2L-hocT186jSXNT_ViblzzONupra9r7SOQh-WtDHrJvNvQnuRY90vTONngkYc1hg"
            />
            <div className="ds-sidebar-user-text">
              <span className="ds-sidebar-user-name">Seller Hub</span>
              <span className="ds-sidebar-user-role">OEM Certified Partner</span>
            </div>
          </div>
        </div>

        <nav className="ds-sidebar-nav">
          {DASHBOARD_LINKS.map((link) => (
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
            List New Part
          </button>
          <div className="ds-sidebar-footer-links">
            <a href="#">
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>shield_lock</span>
              Security
            </a>
            <a href="#">
              <span className="material-symbols-outlined" style={{ fontSize: 18 }}>contact_support</span>
              Support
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
            <h2 className="ds-topbar-title">Dashboard Overview</h2>
          </div>
          <div className="ds-topbar-right">
            <span className="material-symbols-outlined ds-topbar-icon">notifications</span>
            <span className="material-symbols-outlined ds-topbar-icon">help_outline</span>
            <img
              alt="Avatar"
              className="ds-topbar-avatar"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYHDwqd5isD8pQei0tfATqRWSxbvaLpxW_eSrSEqMNLB2EASAWU6Rva7MJfKUW2ugjcQfLzMbazTObHbwObFJxqrG4sd7fGIMVT5LAs_21iR0OHxq4yHrqdUUkDXnnN8KxcCB6xtPtlQ5zlfuvVpUFFg89jc3OJtlben0weCrme5w_wyv7-ZDHmXbS-F9V2qzAsXj-0ssKreVxYGGVsVNCCMwTNPKvzq1Zd4eYIjuTSz6zVvFFz_sLAfcmo9pIulB3_ZXkUM02nRA"
            />
          </div>
        </header>

        {/* Content */}
        <div className="ds-content">
          {/* Stats */}
          <div className="ds-stats-grid">
            <div className="ds-stat-card">
              <div className="ds-stat-header">
                <div className="ds-stat-icon">
                  <span className="material-symbols-outlined">payments</span>
                </div>
                <span className="ds-stat-badge ds-stat-badge--green">
                  <span className="material-symbols-outlined" style={{ fontSize: 14 }}>trending_up</span>
                  12.5%
                </span>
              </div>
              <p className="ds-stat-label">Total Sales (This Month)</p>
              <h3 className="ds-stat-value">${stats.total_value ? stats.total_value.toFixed(2) : "0.00"}</h3>
            </div>

            <div className="ds-stat-card">
              <div className="ds-stat-header">
                <div className="ds-stat-icon">
                  <span className="material-symbols-outlined">inventory_2</span>
                </div>
                <span className="ds-stat-badge ds-stat-badge--muted">3 Pending</span>
              </div>
              <p className="ds-stat-label">Active Listings</p>
              <h3 className="ds-stat-value">{stats.catalog_items || 0}</h3>
            </div>

            <div className="ds-stat-card">
              <div className="ds-stat-header">
                <div className="ds-stat-icon">
                  <span className="material-symbols-outlined">local_shipping</span>
                </div>
                <span className="ds-stat-badge ds-stat-badge--green">
                  <span className="material-symbols-outlined" style={{ fontSize: 14 }}>trending_up</span>
                  8.2%
                </span>
              </div>
              <p className="ds-stat-label">Total Orders</p>
              <h3 className="ds-stat-value">894</h3>
            </div>

            <div className="ds-stat-card">
              <div className="ds-stat-header">
                <div className="ds-stat-icon" style={{ background: "#ffdbce", color: "#a73a00" }}>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                </div>
                <span className="ds-stat-badge ds-stat-badge--muted">12 New</span>
              </div>
              <p className="ds-stat-label">Average Rating</p>
              <div className="ds-stat-stars">
                <h3 className="ds-stat-value">{stats.avg_rating || "0.0"}</h3>
                <div>
                  <span className="material-symbols-outlined">star</span>
                  <span className="material-symbols-outlined">star</span>
                  <span className="material-symbols-outlined">star</span>
                  <span className="material-symbols-outlined">star</span>
                  <span className="material-symbols-outlined half">star_half</span>
                </div>
              </div>
            </div>
          </div>

          {/* Chart + Reviews */}
          <div className="ds-panel-grid">
            <div className="ds-panel">
              <div className="ds-panel-header">
                <h3 className="ds-panel-title">Sales Performance</h3>
                <select className="ds-panel-select">
                  <option>Last 30 Days</option>
                  <option>This Year</option>
                  <option>All Time</option>
                </select>
              </div>
              <div className="ds-chart-area">
                <div className="ds-chart-y-labels">
                  <span>$15k</span>
                  <span>$10k</span>
                  <span>$5k</span>
                  <span>$0</span>
                </div>
                <div className="ds-chart-grid">
                  <div className="ds-chart-grid-line" />
                  <div className="ds-chart-grid-line" />
                  <div className="ds-chart-grid-line" />
                  <div className="ds-chart-grid-line" />
                </div>
                <div className="ds-chart-bars">
                  {[30, 45, 25, 60, 85, 50, 70].map((h, i) => (
                    <div
                      key={i}
                      className={`ds-chart-bar ${i === 4 ? "ds-chart-bar--highlight" : ""}`}
                      style={{ height: `${h}%` }}
                    >
                      <span className="ds-chart-bar-tooltip">${["4.5k","6.8k","3.9k","9.1k","12.8k","7.6k","10.5k"][i]}</span>
                    </div>
                  ))}
                </div>
                <div className="ds-chart-x-labels">
                  {DAYS.map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="ds-panel">
              <div className="ds-panel-header">
                <h3 className="ds-panel-title">Recent Reviews</h3>
                <a className="ds-panel-link" href="#">View All</a>
              </div>
              <div className="ds-reviews-list">
                <div className="ds-review-item">
                  <div className="ds-review-top">
                    <div className="ds-review-author">
                      <img
                        alt="Customer"
                        className="ds-review-avatar"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIYt5NGZyy3dWR4YOHTqPBC8e-TtyFONTj55xV6MEl9D9cISU02k4hnyen7K1QzQIdcunVSjwXQnZmdq8Qq-Hk3yg2tPNhQzbucLa-B4mC33rg4kGu7765aSVobIgZkPFoVBp1m2A2o9plgzkFy8jOWlqu3wj98uirwIpYrRsGUIt8TLuS9wEzg0IUc-kkcZ1XSM676vxiQK7jNsg8fMHjQZoy3t5B6HjhTg1bWBTBn77gbjeJ0AEDzYRftIlvyMPyJXRyFa8hayk"
                      />
                      <div>
                        <p className="ds-review-name">Mark D.</p>
                        <p className="ds-review-date">2 days ago</p>
                      </div>
                    </div>
                    <div className="ds-review-stars">
                      {[1,2,3,4,5].map((s) => (
                        <span key={s} className="material-symbols-outlined">star</span>
                      ))}
                    </div>
                  </div>
                  <p className="ds-review-text">&quot;Perfect fit for my 2018 F-150. Fast shipping and the part looked OEM quality. Will buy from this seller again.&quot;</p>
                </div>

                <div className="ds-review-item">
                  <div className="ds-review-top">
                    <div className="ds-review-author">
                      <div className="ds-review-avatar-placeholder">S</div>
                      <div>
                        <p className="ds-review-name">Sarah J.</p>
                        <p className="ds-review-date">5 days ago</p>
                      </div>
                    </div>
                    <div className="ds-review-stars">
                      {[1,2,3,4].map((s) => (
                        <span key={s} className="material-symbols-outlined">star</span>
                      ))}
                      <span className="material-symbols-outlined empty">star</span>
                    </div>
                  </div>
                  <p className="ds-review-text">&quot;Brake pads were decent, missing one tiny retaining clip but I reused the old one. Otherwise good transaction.&quot;</p>
                </div>

                <div className="ds-review-item">
                  <div className="ds-review-top">
                    <div className="ds-review-author">
                      <img
                        alt="Customer"
                        className="ds-review-avatar"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTmpmWnL7pzHG62q8pVenikvQEv_zI8TLFnR3nRFWWa1tWaOqPQGI-z6duZEpdoPRetd5_IjAb69b6U8Wd9IHShR_tMhAj0anHnip9F0k8eD7Eh-A9ESl7dNINBVCzbet2dn5WFb3qJFG2iBXPpTkzwmcuSXUgKxr_ZukbHRlzykxlUIXjHWUbB3kEOaRYTvN21NgbCnXpNPJCZNnzTvnHgaweXPg8pltVkFXCP_5ulVeYt1MRhYoitYUiAN0WJsn12bnPfYZdrP0"
                      />
                      <div>
                        <p className="ds-review-name">Tom W.</p>
                        <p className="ds-review-date">1 week ago</p>
                      </div>
                    </div>
                    <div className="ds-review-stars">
                      {[1,2,3,4,5].map((s) => (
                        <span key={s} className="material-symbols-outlined">star</span>
                      ))}
                    </div>
                  </div>
                  <p className="ds-review-text">&quot;Excellent communication when I asked about fitment. Alternator works perfectly.&quot;</p>
                </div>
              </div>
            </div>
          </div>

          {/* Top Selling Parts */}
          <div className="ds-table-wrap">
            <div className="ds-table-header">
              <h3 className="ds-table-title">Top Selling Parts</h3>
              <button className="ds-table-export-btn">
                <span className="material-symbols-outlined" style={{ fontSize: 18 }}>download</span>
                Export
              </button>
            </div>
            <div className="ds-table-scroll">
              <table className="ds-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>SKU</th>
                    <th>Price</th>
                    <th>Stock Status</th>
                    <th style={{ textAlign: "right", paddingRight: 8 }}>Total Sold</th>
                  </tr>
                </thead>
                <tbody>
                  {catalogItems.length > 0 ? (
                    catalogItems.slice(0, 5).map((item) => (
                      <tr key={item.id}>
                        <td>
                          <div className="ds-table-product">
                            <div className="ds-table-product-img-placeholder">
                              <span className="material-symbols-outlined">image</span>
                            </div>
                            <div>
                              <p className="ds-table-product-name">{item.replacement_name}</p>
                              <p className="ds-table-product-fit">{item.brand || "—"}</p>
                            </div>
                          </div>
                        </td>
                        <td className="ds-table-sku">SKU-{String(item.id).padStart(4, "0")}</td>
                        <td className="ds-table-price">${item.price.toFixed(2)}</td>
                        <td>
                          <span className="ds-stock-badge ds-stock-badge--in">
                            <span className="ds-stock-dot ds-stock-dot--in" />
                            In Stock
                          </span>
                        </td>
                        <td className="ds-table-sold">{item.rating > 0 ? item.reviews : 0}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} style={{ textAlign: "center", padding: "40px 0", color: "#45464d" }}>
                        No tienes piezas publicadas en el catálogo todavía.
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

export default BusinessmanDashboard;
