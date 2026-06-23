import { useState, useEffect } from "react";
import { get } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import "./Dashboard.css";

const CustomerReviews = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [ratings, setRatings] = useState([]);
  const [comments, setComments] = useState([]);
  const userId = localStorage.getItem("user_id");

  const fetchReviews = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await get("dashboard_businessman", { action: "reviews", user_id: userId });
      setRatings(res.data?.ratings || []);
      setComments(res.data?.comments || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchReviews(); }, [userId]);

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

  const renderStars = (value) => {
    const full = Math.floor(value);
    const empty = 5 - full;
    return (
      <span style={{ display: "inline-flex", gap: 1, verticalAlign: "middle" }}>
        {Array.from({ length: full }, (_, i) => (
          <span key={`f${i}`} className="material-symbols-outlined" style={{ fontSize: 16, color: "#fd651e", fontVariationSettings: "'FILL' 1" }}>star</span>
        ))}
        {Array.from({ length: empty }, (_, i) => (
          <span key={`e${i}`} className="material-symbols-outlined" style={{ fontSize: 16, color: "#c6c6cd", fontVariationSettings: "'FILL' 1" }}>star</span>
        ))}
      </span>
    );
  };

  if (loading) return <LoadingState message="Cargando reseñas..." />;
  if (error) return <ErrorState message={error} onRetry={fetchReviews} />;

  return (
    <>
      <h2 style={{ fontSize: 24, fontWeight: 600, color: "#0b1c30", marginBottom: 24 }}>
        Customer Reviews
      </h2>

      <div className="ds-panel" style={{ marginBottom: 32 }}>
        <div className="ds-panel-header">
          <h3 className="ds-panel-title">Ratings ({ratings.length})</h3>
        </div>
        <div className="ds-table-scroll">
          <table className="ds-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Buyer</th>
                <th>Rating</th>
                <th style={{ textAlign: "right" }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {ratings.length > 0 ? (
                ratings.map((r) => (
                  <tr key={r.id}>
                    <td>
                      <p className="ds-table-product-name" style={{ fontSize: 14 }}>{r.replacement_name}</p>
                    </td>
                    <td style={{ color: "#45464d" }}>{r.buyer_name}</td>
                    <td>{renderStars(r.value)}</td>
                    <td style={{ textAlign: "right", color: "#45464d", fontSize: 13 }}>{timeAgo(r.last_update)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} style={{ textAlign: "center", padding: "40px 0", color: "#45464d" }}>
                    No ratings yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="ds-panel">
        <div className="ds-panel-header">
          <h3 className="ds-panel-title">Comments ({comments.length})</h3>
        </div>
        <div className="ds-reviews-list" style={{ maxHeight: "none" }}>
          {comments.length > 0 ? (
            comments.map((c) => (
              <div key={c.id} className="ds-review-item">
                <div className="ds-review-top">
                  <div className="ds-review-author">
                    <div className="ds-review-avatar-placeholder">
                      {c.buyer_name?.charAt(0)?.toUpperCase() || "?"}
                    </div>
                    <div>
                      <p className="ds-review-name">{c.buyer_name || "Anonymous"}</p>
                      <p className="ds-review-date">{timeAgo(c.last_update)}</p>
                    </div>
                  </div>
                </div>
                <p className="ds-review-text" style={{ fontSize: 12, color: "#45464d", marginBottom: 4 }}>
                  on <strong>{c.replacement_name}</strong>
                </p>
                <p className="ds-review-text">&quot;{c.message}&quot;</p>
              </div>
            ))
          ) : (
            <p style={{ textAlign: "center", padding: 24, color: "#45464d" }}>
              No comments yet.
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default CustomerReviews;
