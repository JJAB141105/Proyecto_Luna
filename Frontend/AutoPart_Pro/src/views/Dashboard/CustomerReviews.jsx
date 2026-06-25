import { useState, useEffect } from "react";
import { get } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import Pagination from "../../components/Pagination/Pagination";
import "./Dashboard.css";

const ITEMS_PER_PAGE = 5;

const CustomerReviews = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [ratings, setRatings] = useState([]);
  const [comments, setComments] = useState([]);
  const [ratingsPage, setRatingsPage] = useState(1);
  const [commentsPage, setCommentsPage] = useState(1);
  const userId = localStorage.getItem("user_id");

  const ratingsTotalPages = Math.ceil(ratings.length / ITEMS_PER_PAGE) || 1;
  const commentsTotalPages = Math.ceil(comments.length / ITEMS_PER_PAGE) || 1;

  const paginatedRatings = ratings.slice(
    (ratingsPage - 1) * ITEMS_PER_PAGE,
    ratingsPage * ITEMS_PER_PAGE
  );
  const paginatedComments = comments.slice(
    (commentsPage - 1) * ITEMS_PER_PAGE,
    commentsPage * ITEMS_PER_PAGE
  );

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
    if (diffDays === 0) return "Hoy";
    if (diffDays === 1) return "Ayer";
    if (diffDays < 7) return `hace ${diffDays} días`;
    if (diffDays < 30) return `hace ${Math.floor(diffDays / 7)} semanas`;
    return `hace ${Math.floor(diffDays / 30)} meses`;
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
      <div>
        <div className="ds-panel" style={{ height: "auto", marginBottom: 32 }}>
          <div className="ds-panel-header">
            <h3 className="ds-panel-title">
              <span className="material-symbols-outlined" style={{ fontSize: 22, verticalAlign: "middle", marginRight: 8, color: "#a73a00" }}>star</span>
              Calificaciones ({ratings.length})
            </h3>
          </div>
          <div className="ds-table-scroll" style={{ flex: "none" }}>
            <table className="ds-table">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Comprador</th>
                  <th>Calificación</th>
                  <th style={{ textAlign: "right" }}>Fecha</th>
                </tr>
              </thead>
              <tbody>
                {ratings.length > 0 ? (
                  paginatedRatings.map((r) => (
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
                      Sin calificaciones aún.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <Pagination page={ratingsPage} totalPages={ratingsTotalPages} onPageChange={setRatingsPage} />
        </div>

        <div className="ds-panel" style={{ height: "auto" }}>
          <div className="ds-panel-header">
            <h3 className="ds-panel-title">
              <span className="material-symbols-outlined" style={{ fontSize: 22, verticalAlign: "middle", marginRight: 8, color: "#a73a00" }}>reviews</span>
              Comentarios ({comments.length})
            </h3>
          </div>
          <div className="ds-table-scroll" style={{ flex: "none" }}>
            <table className="ds-table">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Comprador</th>
                  <th>Comentario</th>
                  <th style={{ textAlign: "right" }}>Fecha</th>
                </tr>
              </thead>
              <tbody>
                {comments.length > 0 ? (
                  paginatedComments.map((c) => (
                    <tr key={c.id}>
                      <td>
                        <p className="ds-table-product-name" style={{ fontSize: 14 }}>{c.replacement_name}</p>
                      </td>
                      <td style={{ color: "#45464d" }}>{c.buyer_name || "Anónimo"}</td>
                      <td style={{ color: "#45464d", fontSize: 13 }}>{c.message}</td>
                      <td style={{ textAlign: "right", color: "#45464d", fontSize: 13 }}>{timeAgo(c.last_update)}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} style={{ textAlign: "center", padding: "40px 0", color: "#45464d" }}>
                      Sin comentarios aún.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <Pagination page={commentsPage} totalPages={commentsTotalPages} onPageChange={setCommentsPage} />
        </div>
      </div>
    </>
  );
};

export default CustomerReviews;
