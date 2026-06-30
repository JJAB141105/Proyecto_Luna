import { useState, useEffect } from "react";
import { get } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import StarRating from "../../components/StarRating/StarRating";
import "./AdminProductDetail.css";

const AdminProductDetail = ({ productId, onClose }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await get("admin_trades", { action: "detail_product", id: productId });
        setData(res.data);
      } catch {
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [productId]);

  return (
    <div className="apd-overlay" onClick={onClose}>
      <div className="apd-modal" onClick={(e) => e.stopPropagation()}>
        <div className="apd-modal-header">
          <h2 className="apd-title">Detalle del Repuesto</h2>
          <button className="apd-close-btn" onClick={onClose}>
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {loading ? (
          <div style={{ padding: "40px" }}>
            <LoadingState message="Cargando detalle..." />
          </div>
        ) : data ? (
          <div className="apd-body">
            <div className="apd-product-card">
              <div className="apd-product-top">
                <h3 className="apd-product-name">{data.product.name}</h3>
                <span className="apd-product-id">ID: {data.product.id}</span>
              </div>

              <div className="apd-product-info">
                <div className="apd-info-row">
                  <span className="apd-info-label">Marca</span>
                  <span className="apd-info-value">{data.product.brand || "Genérica"}</span>
                </div>
                <div className="apd-info-row">
                  <span className="apd-info-label">Categoría</span>
                  <span className="apd-info-value">{data.product.category || "Sin categoría"}</span>
                </div>
                <div className="apd-info-row">
                  <span className="apd-info-label">Criticidad</span>
                  <span className="apd-info-value">{data.product.criticality || "No especificada"}</span>
                </div>
                <div className="apd-info-row">
                  <span className="apd-info-label">Descripción</span>
                  <span className="apd-info-value">{data.product.description || "Sin descripción"}</span>
                </div>
                <div className="apd-info-row">
                  <span className="apd-info-label">Calificación promedio</span>
                  <span className="apd-info-value">
                    <div className="apd-rating-block">
                      <StarRating rating={parseFloat(data.product.avg_rating)} size={20} />
                      <span className="apd-rating-text">
                        {parseFloat(data.product.avg_rating).toFixed(1)} / 5
                        <span className="apd-rating-count">({data.product.review_count} reseñas)</span>
                      </span>
                    </div>
                  </span>
                </div>
              </div>
            </div>

            <div className="apd-comments-section">
              <h3 className="apd-comments-title">
                <span className="material-symbols-outlined">reviews</span>
                Comentarios de compradores ({data.comments.length})
              </h3>

              {data.comments.length > 0 ? (
                <div className="apd-comments-list">
                  {data.comments.map((c) => (
                    <div key={c.id} className="apd-comment">
                      <div className="apd-comment-header">
                        <div className="apd-comment-avatar">
                          <span className="material-symbols-outlined">person</span>
                        </div>
                        <div className="apd-comment-meta">
                          <strong className="apd-comment-author">{c.buyer_name} {c.buyer_lastname || ""}</strong>
                          <span className="apd-comment-date">
                            {new Date(c.created_at).toLocaleDateString("es-ES", {
                              year: "numeric", month: "long", day: "numeric",
                            })}
                          </span>
                        </div>
                      </div>
                      <p className="apd-comment-text">{c.message}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="apd-no-comments">No hay comentarios para esta pieza.</p>
              )}
            </div>
          </div>
        ) : (
          <div className="apd-body">
            <p className="apd-no-comments">No se pudo cargar el detalle del repuesto.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminProductDetail;
