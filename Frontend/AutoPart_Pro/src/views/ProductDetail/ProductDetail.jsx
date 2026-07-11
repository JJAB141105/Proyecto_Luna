import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";
import RoutingEngine from "../../components/RoutingEngine/RoutingEngine";
import { get, post } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import StarRating from "../../components/StarRating/StarRating";
import ProductCard from "../../components/ProductCard/ProductCard";
import "./ProductDetail.css";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [product, setProduct] = useState(null);
  const [comments, setComments] = useState([]);
  const [compatibility, setCompatibility] = useState([]);
  const [offers, setOffers] = useState([]);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [commentPage, setCommentPage] = useState(1);
  const COMMENTS_PER_PAGE = 5;

  const [ratingValue, setRatingValue] = useState(0);
  const [ratingHover, setRatingHover] = useState(0);
  const [ratingSubmitting, setRatingSubmitting] = useState(false);
  const [ratingError, setRatingError] = useState(null);
  const [ratingSuccess, setRatingSuccess] = useState(false);
  const [alreadyRated, setAlreadyRated] = useState(false);

  const [commentText, setCommentText] = useState("");
  const [commentSubmitting, setCommentSubmitting] = useState(false);
  const [commentError, setCommentError] = useState(null);
  const [commentSuccess, setCommentSuccess] = useState(false);
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editingCommentText, setEditingCommentText] = useState("");
  const [editingSubmitting, setEditingSubmitting] = useState(false);
  const [openMenuId, setOpenMenuId] = useState(null);

  const [userCoords, setUserCoords] = useState({ lat: null, lng: null });
  const [geoError, setGeoError] = useState(null);
  const [geoLoading, setGeoLoading] = useState(true);

  useEffect(() => {
    if (!navigator.geolocation) {
      setGeoError("Tu navegador no soporta geolocalización.");
      setGeoLoading(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setGeoLoading(false);
      },
      () => {
        setGeoError("No pudimos obtener tu ubicación. La ruta no estará disponible.");
        setGeoLoading(false);
      },
      { timeout: 8000, enableHighAccuracy: true },
    );
  }, []);

  const fetchDetail = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await get("detail", { id });
      const p = result.data.product;
      setProduct(p);
      setComments(result.data.comments || []);
      setCompatibility(result.data.compatibility || []);
      setOffers(result.data.offers || []);
      if (p.user_rating) {
        setAlreadyRated(true);
        setRatingValue(p.user_rating);
      } else {
        setAlreadyRated(false);
        setRatingValue(0);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchRelated = async () => {
    try {
      const result = await get("recommend", { action: "related", id });
      setRelatedProducts(result.data || []);
    } catch {
    }
  };

  useEffect(() => {
    fetchDetail();
    fetchRelated();
  }, [id]);

  useEffect(() => {
    const handleClick = () => setOpenMenuId(null);
    if (openMenuId) {
      document.addEventListener("click", handleClick);
      return () => document.removeEventListener("click", handleClick);
    }
  }, [openMenuId]);

  const userId = localStorage.getItem("user_id");
  const userType = localStorage.getItem("user_type");
  const isBuyer = userType === "buyer" && userId;

  const sendRating = async (value) => {
    setRatingSubmitting(true);
    setRatingError(null);
    setRatingSuccess(false);
    try {
      await post("add_rating", {
        id_replacement: Number(product?.replacement_id || id),
        rating: value,
      });
      setRatingSuccess(true);
      setRatingValue(0);
      setRatingHover(0);
      fetchDetail();
      setTimeout(() => setRatingSuccess(false), 3000);
    } catch (err) {
      setRatingError(err.message);
    } finally {
      setRatingSubmitting(false);
    }
  };

  const submitRating = () => sendRating(ratingValue);
  const removeRating = () => sendRating(0);

  const submitComment = async () => {
    if (!commentText.trim()) return;
    setCommentSubmitting(true);
    setCommentError(null);
    setCommentSuccess(false);
    try {
      await post("add_comment", {
        id_replacement: Number(product?.replacement_id || id),
        message: commentText.trim(),
      });
      setCommentSuccess(true);
      setCommentText("");
      fetchDetail();
    } catch (err) {
      setCommentError(err.message);
    } finally {
      setCommentSubmitting(false);
    }
  };

  const editComment = async (commentId) => {
    setEditingSubmitting(true);
    setCommentError(null);
    try {
      await post("edit_comment", { id: commentId, message: editingCommentText.trim() });
      setEditingCommentId(null);
      setEditingCommentText("");
      setOpenMenuId(null);
      fetchDetail();
    } catch (err) {
      setCommentError(err.message);
    } finally {
      setEditingSubmitting(false);
    }
  };

  const deleteComment = async (commentId) => {
    setCommentError(null);
    try {
      await post("delete_comment", { id: commentId });
      setOpenMenuId(null);
      fetchDetail();
    } catch (err) {
      setCommentError(err.message);
    }
  };

  const formatDateTime = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }) + " | " + d.toLocaleTimeString("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
    });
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
    <div className="pd-page" style={{ marginTop: "24px" }}>
      <div className="pd-main">
        <div className="pd-image-section">
          <div className="pd-image-wrap">
            {product.image_url ? (
              <img src={product.image_url.startsWith("http") ? product.image_url : `http://localhost/Proyecto_Luna_Avion/Backend/API/${product.image_url}`} alt={product.name} />
            ) : (
              <div className="pd-image-placeholder">
                <span className="material-symbols-outlined" style={{ fontSize: 64, color: "#c6c6cd" }}>image</span>
              </div>
            )}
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
            <div className="pd-stars"><StarRating rating={product.rating} size={22} /></div>
            <span className="pd-rating-value">{product.rating.toFixed(1)}</span>
            <span className="pd-rating-count">({product.reviews} reseñas)</span>
          </div>

          <div className="pd-price-block">
            <span className="pd-price-label">Precio:</span>
            <span className="pd-price">${product.price.toFixed(2)}</span>
          </div>

          {product.trade_name && (
            <div className="pd-trade-block">
              <span className="material-symbols-outlined pd-trade-icon">store</span>
              <div className="pd-trade-info">
                <span className="pd-trade-label">Vendido por:</span>
                <span className="pd-trade-name">{product.trade_name}</span>
                {product.trade_address && (
                  <span className="pd-trade-address">{product.trade_address}</span>
                )}
              </div>
            </div>
          )}

          <p className="pd-description">{product.description}</p>
        </div>
      </div>

      <section className="pd-section">
        <h2 className="pd-section-title">
          <span className="material-symbols-outlined" style={{ color: "#fd651e", fontVariationSettings: "'FILL' 1" }}>star</span>
          Calificaciones y Comentarios
        </h2>

        {isBuyer && (
          <div className="pd-feedback-blocks">
            <div className="pd-rating-block">
              <h3 className="pd-feedback-title">
                {alreadyRated ? "Actualizar calificación" : "Calificar este producto"}
              </h3>
              {alreadyRated && (
                <p className="pd-current-rating">
                  Tu calificación actual: <strong>{product.user_rating}</strong> / 5
                </p>
              )}
              <div className="pd-rating-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className={`material-symbols-outlined pd-feedback-star ${star <= (ratingHover || ratingValue) ? "pd-rating-star-active" : ""}`}
                    onClick={() => setRatingValue(star)}
                    onMouseEnter={() => setRatingHover(star)}
                    onMouseLeave={() => setRatingHover(0)}
                  >
                    star
                  </span>
                ))}
              </div>
              <div className="pd-rating-actions">
                <button
                  className="pd-rating-btn"
                  onClick={submitRating}
                  disabled={ratingSubmitting || ratingValue === 0}
                >
                  {ratingSubmitting
                    ? "Guardando..."
                    : alreadyRated
                      ? "Actualizar Calificación"
                      : "Calificar"}
                </button>
                {alreadyRated && (
                  <button
                    className="pd-rating-delete-btn"
                    onClick={removeRating}
                    disabled={ratingSubmitting}
                  >
                    {ratingSubmitting ? "Eliminando..." : "Quitar mi calificación"}
                  </button>
                )}
              </div>
              {ratingError && <p className="pd-feedback-error">{ratingError}</p>}
              {ratingSuccess && <p className="pd-feedback-success">¡Calificación guardada!</p>}
            </div>

            <div className="pd-comment-block">
              <h3 className="pd-feedback-title">Dejar un comentario</h3>
              <textarea
                className="pd-comment-textarea"
                placeholder="Escribe tu comentario sobre esta pieza..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                rows={3}
              />
              <button
                className="pd-comment-btn"
                onClick={submitComment}
                disabled={commentSubmitting || !commentText.trim()}
              >
                {commentSubmitting ? "Publicando..." : "Enviar Comentario"}
              </button>
              {commentError && <p className="pd-feedback-error">{commentError}</p>}
              {commentSuccess && <p className="pd-feedback-success">¡Comentario publicado!</p>}
            </div>
          </div>
        )}

        <div className="pd-reviews-layout">
          <div className="pd-reviews-summary">
            <div className="pd-reviews-average">
              <span className="pd-reviews-big-number">{product.rating.toFixed(1)}</span>
              <div className="pd-reviews-big-stars"><StarRating rating={product.rating} size={28} /></div>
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
                        {formatDateTime(c.created_at)}
                      </span>
                    </div>
                    {Number(userId) === c.id_buyer && (
                      <div className="pd-comment-menu-wrap">
                        <button
                          className="pd-comment-menu-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenMenuId(openMenuId === c.id ? null : c.id);
                          }}
                        >
                          <span className="material-symbols-outlined">more_horiz</span>
                        </button>
                        {openMenuId === c.id && (
                          <div className="pd-comment-menu" onClick={(e) => e.stopPropagation()}>
                            <button
                              className="pd-comment-menu-item"
                              onClick={() => {
                                setEditingCommentId(c.id);
                                setEditingCommentText(c.message);
                                setOpenMenuId(null);
                              }}
                            >
                              <span className="material-symbols-outlined">edit</span>
                              Editar
                            </button>
                            <button
                              className="pd-comment-menu-item pd-comment-menu-item--danger"
                              onClick={() => {
                                if (window.confirm("¿Eliminar este comentario?")) {
                                  setOpenMenuId(null);
                                  deleteComment(c.id);
                                } else {
                                  setOpenMenuId(null);
                                }
                              }}
                            >
                              <span className="material-symbols-outlined">delete</span>
                              Eliminar
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  {editingCommentId === c.id ? (
                    <div className="pd-comment-edit">
                      <textarea
                        className="pd-comment-edit-textarea"
                        value={editingCommentText}
                        onChange={(e) => setEditingCommentText(e.target.value)}
                        rows={3}
                      />
                      <div className="pd-comment-edit-actions">
                        <button
                          className="pd-comment-edit-save"
                          onClick={() => editComment(c.id)}
                          disabled={editingSubmitting || !editingCommentText.trim()}
                        >
                          {editingSubmitting ? "Guardando..." : "Guardar"}
                        </button>
                        <button
                          className="pd-comment-edit-cancel"
                          onClick={() => {
                            setEditingCommentId(null);
                            setEditingCommentText("");
                          }}
                        >
                          Cancelar
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="pd-comment-text">{c.message}</p>
                  )}
                </div>
              ))
            ) : (
              <p className="pd-no-comments">
                No hay comentarios todavía para esta pieza.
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

      {product.trade_latitude && product.trade_longitude && (
        <section className="pd-section">
          <h2 className="pd-section-title">
            <span className="material-symbols-outlined">location_on</span>
            Ubicación y Contacto del Vendedor
          </h2>
          <div className="pd-map-container">
            <MapContainer
              center={[product.trade_latitude, product.trade_longitude]}
              zoom={15}
              className="pd-map"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={[product.trade_latitude, product.trade_longitude]}>
                <Popup>
                  <div className="pd-map-popup">
                    <strong>{product.trade_name}</strong>
                    {product.trade_phone && <span>Tel: {product.trade_phone}</span>}
                    {product.trade_address && <span>{product.trade_address}</span>}
                  </div>
                </Popup>
              </Marker>
              {userCoords.lat !== null && !geoLoading && (
                <RoutingEngine
                  userLat={userCoords.lat}
                  userLng={userCoords.lng}
                  tradeLat={product.trade_latitude}
                  tradeLng={product.trade_longitude}
                />
              )}
            </MapContainer>
            {geoLoading && (
              <div className="pd-geo-notice pd-geo-notice--loading">
                <span className="material-symbols-outlined">my_location</span>
                Obteniendo tu ubicación...
              </div>
            )}
            {geoError && !geoLoading && (
              <div className="pd-geo-notice pd-geo-notice--error">
                <span className="material-symbols-outlined">location_off</span>
                {geoError}
              </div>
            )}
            {userCoords.lat !== null && (
              <p className="pd-geo-route-hint">
                <span className="material-symbols-outlined">directions</span>
                La línea naranja muestra la ruta desde tu ubicación hasta el comercio.
              </p>
            )}
          </div>
        </section>
      )}

      {relatedProducts.length > 0 && (
        <section className="pd-section">
          <h2 className="pd-section-title">
            <span className="material-symbols-outlined" style={{ color: "#fd651e" }}>auto_awesome</span>
            Piezas Relacionadas
          </h2>
          <div className="pd-related-grid">
            {relatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      <div className="pd-actions">
        <button className="pd-back-btn" onClick={() => navigate(-1)}>
          <span className="material-symbols-outlined">arrow_back</span>
          Volver
        </button>
        <Link to={`/search?query=&category=${encodeURIComponent(product.category_id || "")}&page=1`} className="pd-search-btn">
          <span className="material-symbols-outlined">search</span>
          Ver más en {product.category}
        </Link>
      </div>
    </div>
  );
};

export default ProductDetail;
