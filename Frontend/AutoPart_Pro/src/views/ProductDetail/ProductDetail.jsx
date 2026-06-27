import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { get, post } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import "./ProductDetail.css";

const renderStars = (rating) => {
  return [1, 2, 3, 4, 5].map((star) => {
    let icon = "star";
    if (star > Math.floor(rating || 0)) {
      icon = star - (rating || 0) <= 0.5 ? "star_half" : "star";
    }
    return (
      <span
        key={star}
        className={`material-symbols-outlined ${
          star <= (rating || 0) ? "pd-star-filled" : star - (rating || 0) <= 0.5 ? "pd-star-half" : "pd-star-empty"
        }`}
      >
        {icon}
      </span>
    );
  });
};

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [product, setProduct] = useState(null);
  const [comments, setComments] = useState([]);
  const [compatibility, setCompatibility] = useState([]);
  const [offers, setOffers] = useState([]);
  const [commentPage, setCommentPage] = useState(1);
  const COMMENTS_PER_PAGE = 5;

  const [reviewRating, setReviewRating] = useState(0);
  const [reviewHover, setReviewHover] = useState(0);
  const [reviewComment, setReviewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const fetchDetail = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await get("detail", { id });
      setProduct(result.data.product);
      setComments(result.data.comments || []);
      setCompatibility(result.data.compatibility || []);
      setOffers(result.data.offers || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetail();
  }, [id]);

  const userId = localStorage.getItem("user_id");
  const userType = localStorage.getItem("user_type");
  const isBuyer = userType === "buyer" && userId;

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (reviewRating === 0) return;

    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(false);

    try {
      await post("add-review", {
        id_replacement: Number(id),
        rating: reviewRating,
        comment: reviewComment.trim(),
      });
      setSubmitSuccess(true);
      setReviewRating(0);
      setReviewComment("");
      fetchDetail();
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <LoadingState message="Cargando detalle del repuesto..." />;

  if (error) return <ErrorState message={error} onRetry={fetchDetail} />;

  if (!product) {
    return (
      <div className="pd-page">
        <ErrorState message="Repuesto no encontrado" onRetry={() => navigate("/")} />
      </div>
    );
  }

  const ratingPercent = product.reviews > 0
    ? Math.round((product.rating / 5) * 100)
    : 0;

  const commentTotalPages = Math.ceil(comments.length / COMMENTS_PER_PAGE) || 1;
  const paginatedComments = comments.slice(
    (commentPage - 1) * COMMENTS_PER_PAGE,
    commentPage * COMMENTS_PER_PAGE
  );

  return (
    <div className="pd-page">
      <nav className="pd-breadcrumb">
        <Link to="/">Inicio</Link>
        <span className="material-symbols-outlined">chevron_right</span>
        <Link to={`/search?query=${encodeURIComponent(product.category || "")}`}>
          {product.category || "Repuestos"}
        </Link>
        <span className="material-symbols-outlined">chevron_right</span>
        <span className="pd-breadcrumb-current">{product.name}</span>
      </nav>

      <div className="pd-main">
        <div className="pd-image-section">
          <div className="pd-image-wrap">
            <img src={product.image_url} alt={product.name} />
          </div>
        </div>

        <div className="pd-info-section">
          <span className="pd-brand">{product.brand}</span>
          <h1 className="pd-title">{product.name}</h1>

          <div className="pd-tags">
            {product.category && (
              <span className="pd-tag pd-tag-category">{product.category}</span>
            )}
            {product.criticality && (
              <span className={`pd-tag pd-tag-criticality pd-criticality--${(product.criticality || "").toLowerCase()}`}>
                {product.criticality}
              </span>
            )}
          </div>

          <div className="pd-rating-summary">
            <div className="pd-stars">{renderStars(product.rating)}</div>
            <span className="pd-rating-value">{product.rating.toFixed(1)}</span>
            <span className="pd-rating-count">({product.reviews} reseñas)</span>
          </div>

          <div className="pd-price-block">
            <span className="pd-price-label">Precio referencial:</span>
            <span className="pd-price">${product.price.toFixed(2)}</span>
          </div>

          <p className="pd-description">{product.description}</p>
        </div>
      </div>

      <section className="pd-section">
        <h2 className="pd-section-title">
          <span className="material-symbols-outlined" style={{ color: "#fd651e", fontVariationSettings: "'FILL' 1" }}>star</span>
          Calificaciones y Reseñas
        </h2>

        {isBuyer && (
          <form className="pd-review-form" onSubmit={handleReviewSubmit}>
            <h3 className="pd-review-form-title">Tu Reseña</h3>

            <div className="pd-review-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={`material-symbols-outlined pd-review-star ${star <= (reviewHover || reviewRating) ? "pd-review-star-active" : ""}`}
                  onClick={() => setReviewRating(star)}
                  onMouseEnter={() => setReviewHover(star)}
                  onMouseLeave={() => setReviewHover(0)}
                >
                  star
                </span>
              ))}
            </div>

            <textarea
              className="pd-review-textarea"
              placeholder="Comparte tu experiencia con esta pieza (opcional)..."
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              rows={4}
            />

            <button
              type="submit"
              className="pd-review-submit"
              disabled={isSubmitting || reviewRating === 0}
            >
              {isSubmitting ? "Publicando..." : "Publicar Reseña"}
            </button>

            {submitError && <p className="pd-review-error">{submitError}</p>}
            {submitSuccess && <p className="pd-review-success">¡Reseña publicada correctamente!</p>}
          </form>
        )}

        <div className="pd-reviews-layout">
          <div className="pd-reviews-summary">
            <div className="pd-reviews-average">
              <span className="pd-reviews-big-number">{product.rating.toFixed(1)}</span>
              <div className="pd-reviews-big-stars">{renderStars(product.rating)}</div>
              <span className="pd-reviews-total">{product.reviews} reseñas</span>
            </div>

            <div className="pd-rating-bar-container">
              <div className="pd-rating-bar-track">
                <div
                  className="pd-rating-bar-fill"
                  style={{ width: ratingPercent + "%" }}
                />
              </div>
              <span className="pd-rating-bar-label">{ratingPercent}% de satisfacción</span>
            </div>
          </div>

          <div className="pd-comments-list">
            {comments.length > 0 ? (
              paginatedComments.map((c) => (
                <div key={c.id} className="pd-comment">
                  <div className="pd-comment-header">
                    <div className="pd-comment-avatar">
                      <span className="material-symbols-outlined">person</span>
                    </div>
                    <div className="pd-comment-meta">
                      <strong className="pd-comment-author">{c.buyer_name}</strong>
                      <span className="pd-comment-date">
                        {new Date(c.created_at).toLocaleDateString("es-ES", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                  </div>
                  <p className="pd-comment-text">{c.message}</p>
                </div>
              ))
            ) : (
              <p className="pd-no-comments">
                No hay reseñas todavía para esta pieza. Sé el primero en calificarla.
              </p>
            )}
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 6, marginTop: 16 }}>
              <button
                disabled={commentPage <= 1}
                onClick={() => setCommentPage((p) => p - 1)}
                style={{
                  padding: "6px 12px", border: "1px solid #d1d5db", borderRadius: 6,
                  background: commentPage <= 1 ? "#f8f9ff" : "#ffffff",
                  color: commentPage <= 1 ? "#c6c6cd" : "#0b1c30",
                  cursor: commentPage <= 1 ? "default" : "pointer",
                  fontWeight: 600, fontSize: 13, fontFamily: "inherit",
                }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: 16, verticalAlign: "middle" }}>chevron_left</span>
                Anterior
              </button>
              <span style={{ fontSize: 14, color: "#45464d" }}>
                Página {commentPage} de {commentTotalPages}
              </span>
              <button
                disabled={commentPage >= commentTotalPages}
                onClick={() => setCommentPage((p) => p + 1)}
                style={{
                  padding: "6px 12px", border: "1px solid #d1d5db", borderRadius: 6,
                  background: commentPage >= commentTotalPages ? "#f8f9ff" : "#ffffff",
                  color: commentPage >= commentTotalPages ? "#c6c6cd" : "#0b1c30",
                  cursor: commentPage >= commentTotalPages ? "default" : "pointer",
                  fontWeight: 600, fontSize: 13, fontFamily: "inherit",
                }}
              >
                Siguiente
                <span className="material-symbols-outlined" style={{ fontSize: 16, verticalAlign: "middle" }}>chevron_right</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {offers.length > 0 && (
        <section className="pd-section">
          <h2 className="pd-section-title">
            <span className="material-symbols-outlined">store</span>
            Disponible en Comercios
          </h2>
          <p className="pd-section-subtitle">
            Precios referenciales publicados por vendedores registrados (sin transacción en línea).
          </p>
          <div className="pd-offers-grid">
            {offers.map((offer) => (
              <div key={offer.id} className="pd-offer-card">
                <div className="pd-offer-info">
                  <strong>{offer.trade_name}</strong>
                  {offer.trade_address && <span>{offer.trade_address}</span>}
                </div>
                <span className="pd-offer-price">${offer.price.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {compatibility.length > 0 && (
        <section className="pd-section">
          <h2 className="pd-section-title">
            <span className="material-symbols-outlined">directions_car</span>
            Vehículos Compatibles
          </h2>
          <p className="pd-section-subtitle">
            Esta pieza es 100% compatible con los siguientes vehículos:
          </p>
          <div className="pd-compat-grid">
            {compatibility.map((comp, idx) => (
              <div key={idx} className="pd-compat-card">
                <span className="pd-compat-icon material-symbols-outlined">
                  check_circle
                </span>
                <div className="pd-compat-info">
                  <strong>{comp.brand_name} {comp.model_name}</strong>
                  <span>Años {comp.start_year} – {comp.end_year}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="pd-actions">
        <button className="pd-back-btn" onClick={() => navigate(-1)}>
          <span className="material-symbols-outlined">arrow_back</span>
          Volver
        </button>
        <Link to={`/search?query=${encodeURIComponent(product.category || "")}`} className="pd-search-btn">
          <span className="material-symbols-outlined">search</span>
          Ver más en {product.category}
        </Link>
      </div>
    </div>
  );
};

export default ProductDetail;
