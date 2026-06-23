import { useState, useEffect } from "react";
import { get } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import "./Dashboard.css";

const Sales = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState(null);
  const [catalogItems, setCatalogItems] = useState([]);
  const [salesData, setSalesData] = useState([]);
  const [dateFilter, setDateFilter] = useState("");
  const userId = localStorage.getItem("user_id");

  const fetchData = async (date) => {
    setLoading(true);
    setError(null);
    try {
      const overviewParams = { action: "overview", user_id: userId };
      const salesParams = { action: "sales", user_id: userId };
      if (date) {
        overviewParams.from = date;
        overviewParams.to = date;
        salesParams.from = date;
        salesParams.to = date;
      }
      const [overviewRes, salesRes] = await Promise.all([
        get("dashboard_businessman", overviewParams),
        get("dashboard_businessman", salesParams),
      ]);
      setStats(overviewRes.data.stats);
      setCatalogItems(overviewRes.data.catalog || []);
      setSalesData(salesRes.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(dateFilter);
  }, [userId, dateFilter]);

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  };

  const renderStars = (rating) => {
    const num = parseFloat(rating) || 0;
    const full = Math.floor(num);
    const half = num % 1 >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    return (
      <>
        {Array.from({ length: full }, (_, i) => (
          <span key={`f${i}`} className="material-symbols-outlined" style={{ fontSize: 20, color: "#fd651e", fontVariationSettings: "'FILL' 1" }}>star</span>
        ))}
        {half === 1 && <span className="material-symbols-outlined" style={{ fontSize: 20, color: "#fd651e", fontVariationSettings: "'FILL' 1" }}>star_half</span>}
        {Array.from({ length: empty }, (_, i) => (
          <span key={`e${i}`} className="material-symbols-outlined" style={{ fontSize: 20 }}>star</span>
        ))}
      </>
    );
  };

  if (loading) return <LoadingState message="Cargando ventas..." />;
  if (error) return <ErrorState message={error} onRetry={fetchData} />;
  if (!stats) return null;

  const maxRevenue = salesData.length > 0 ? Math.max(...salesData.map((s) => s.revenue)) : 0;

  const generateYLabels = () => {
    if (maxRevenue <= 0) return ["$0", "$0", "$0", "$0"];
    const step = Math.ceil(maxRevenue / 3);
    return [`$${(step * 3).toFixed(0)}`, `$${(step * 2).toFixed(0)}`, `$${step.toFixed(0)}`, "$0"];
  };

  const yLabels = generateYLabels();
  const maxY = parseFloat(yLabels[0].replace("$", ""));

  return (
    <>
      <div className="ds-stats-grid">
        <div className="ds-stat-card">
          <div className="ds-stat-header">
            <div className="ds-stat-icon">
              <span className="material-symbols-outlined">payments</span>
            </div>
          </div>
          <p className="ds-stat-label">Total Sales (This Month)</p>
          <h3 className="ds-stat-value">${stats.total_value ? stats.total_value.toFixed(2) : "0.00"}</h3>
        </div>

        <div className="ds-stat-card">
          <div className="ds-stat-header">
            <div className="ds-stat-icon">
              <span className="material-symbols-outlined">local_shipping</span>
            </div>
          </div>
          <p className="ds-stat-label">Total Orders</p>
          <h3 className="ds-stat-value">{stats.total_orders || 0}</h3>
        </div>

        <div className="ds-stat-card">
          <div className="ds-stat-header">
            <div className="ds-stat-icon" style={{ background: "#ffdbce", color: "#a73a00" }}>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            </div>
          </div>
          <p className="ds-stat-label">Average Rating</p>
          <div className="ds-stat-stars">
            <h3 className="ds-stat-value">{stats.avg_rating || "0.0"}</h3>
            <div>{renderStars(stats.avg_rating)}</div>
          </div>
        </div>

        <div className="ds-stat-card">
          <div className="ds-stat-header">
            <div className="ds-stat-icon">
              <span className="material-symbols-outlined">receipt_long</span>
            </div>
          </div>
          <p className="ds-stat-label">Avg Order Value</p>
          <h3 className="ds-stat-value">
            ${stats.total_orders > 0 ? (stats.total_value / stats.total_orders).toFixed(2) : "0.00"}
          </h3>
        </div>
      </div>

      <div className="ds-panel" style={{ marginBottom: 32 }}>
        <div className="ds-panel-header">
          <h3 className="ds-panel-title">Sales Performance</h3>
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="ds-panel-date-input"
          />
        </div>
        <div className="ds-chart-area">
          <div className="ds-chart-y-labels">
            {yLabels.map((l, i) => (
              <span key={i}>{l}</span>
            ))}
          </div>
          <div className="ds-chart-grid">
            <div className="ds-chart-grid-line" />
            <div className="ds-chart-grid-line" />
            <div className="ds-chart-grid-line" />
            <div className="ds-chart-grid-line" />
          </div>
          <div className="ds-chart-bars">
            {salesData.length > 0 ? (
              salesData.map((sale, i) => {
                const pct = maxY > 0 ? (sale.revenue / maxY) * 100 : 0;
                return (
                  <div
                    key={i}
                    className={`ds-chart-bar ${pct >= 80 ? "ds-chart-bar--highlight" : ""}`}
                    style={{ height: `${Math.max(pct, 2)}%` }}
                  >
                    <span className="ds-chart-bar-tooltip">${sale.revenue.toFixed(2)}</span>
                  </div>
                );
              })
            ) : (
              <p style={{ textAlign: "center", width: "100%", color: "#45464d", fontSize: 13, padding: 24 }}>
                No sales data available
              </p>
            )}
          </div>
          <div className="ds-chart-x-labels">
            {salesData.length > 0 ? (
              salesData.map((sale, i) => (
                <span key={i}>{formatDate(sale.date)}</span>
              ))
            ) : (
              <>
                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span>
                <span>Fri</span><span>Sat</span><span>Sun</span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="ds-table-wrap">
        <div className="ds-table-header">
          <h3 className="ds-table-title">Top Selling Parts</h3>
        </div>
        <div className="ds-table-scroll">
          <table className="ds-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>SKU</th>
                <th>Price</th>
                <th>Rating</th>
                <th style={{ textAlign: "right", paddingRight: 8 }}>Reviews</th>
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
                      {item.rating > 0 ? (
                        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                          <span className="material-symbols-outlined" style={{ fontSize: 16, color: "#fd651e", fontVariationSettings: "'FILL' 1" }}>star</span>
                          {item.rating.toFixed(1)}
                        </div>
                      ) : "—"}
                    </td>
                    <td className="ds-table-sold">{item.reviews || 0}</td>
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
    </>
  );
};

export default Sales;
