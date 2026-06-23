import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { get } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import "./Dashboard.css";

const BusinessmanDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  const [reviews, setReviews] = useState([]);
  const userId = localStorage.getItem("user_id");

  const fetchDashboard = async () => {
    setLoading(true);
    setError(null);
    try {
      const [overviewRes, reviewsRes] = await Promise.all([
        get("dashboard_businessman", { action: "overview", user_id: userId }),
        get("dashboard_businessman", { action: "reviews", user_id: userId }),
      ]);
      setData(overviewRes.data);
      setReviews(reviewsRes.data?.comments || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, [userId]);

  const timeAgo = (dateStr) => {
    if (!dateStr) return "";
    const now = new Date();
    const date = new Date(dateStr);
    const diffMs = now - date;
    const diffDays = Math.floor(diffMs / 86400000);
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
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

  if (loading) return <LoadingState message="Cargando panel del vendedor..." />;
  if (error) return <ErrorState message={error} onRetry={fetchDashboard} />;
  if (!data) return null;

  const { stats } = data;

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
              <span className="material-symbols-outlined">inventory_2</span>
            </div>
          </div>
          <p className="ds-stat-label">Active Listings</p>
          <h3 className="ds-stat-value">{stats.catalog_items || 0}</h3>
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
      </div>

      <div className="ds-actions" style={{ marginBottom: 32 }}>
        <Link to="/dashboard/vendedor/ventas" className="ds-action-btn">
          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>bar_chart</span>
          View Sales Details
        </Link>
        <Link to="/dashboard/vendedor/inventario" className="ds-action-btn">
          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>inventory_2</span>
          Go to Inventory
        </Link>
      </div>

      <div className="ds-panel">
        <div className="ds-panel-header">
          <h3 className="ds-panel-title">Recent Reviews</h3>
        </div>
        <div className="ds-reviews-list">
          {reviews.length > 0 ? (
            reviews.slice(0, 5).map((review) => (
              <div key={review.id} className="ds-review-item">
                <div className="ds-review-top">
                  <div className="ds-review-author">
                    <div className="ds-review-avatar-placeholder">
                      {review.buyer_name?.charAt(0)?.toUpperCase() || "?"}
                    </div>
                    <div>
                      <p className="ds-review-name">{review.buyer_name || "Anonymous"}</p>
                      <p className="ds-review-date">{timeAgo(review.last_update)}</p>
                    </div>
                  </div>
                </div>
                <p className="ds-review-text" style={{ fontSize: 12, color: "#45464d", marginBottom: 4 }}>
                  on <strong>{review.replacement_name}</strong>
                </p>
                <p className="ds-review-text">&quot;{review.message}&quot;</p>
              </div>
            ))
          ) : (
            <p style={{ textAlign: "center", padding: 24, color: "#45464d" }}>
              No reviews yet.
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default BusinessmanDashboard;
