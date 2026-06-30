import { useState, useEffect } from "react";
import { get } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import StarRating from "../../components/StarRating/StarRating";
import AdminProductDetail from "./AdminProductDetail";
import "./AdminTradeDetail.css";

const AdminTradeDetail = ({ tradeId, onBack }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [viewProduct, setViewProduct] = useState(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await get("admin_trades", { action: "detail", id: tradeId });
        setData(res.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [tradeId]);

  if (loading) return <LoadingState message="Cargando detalle del comercio..." />;
  if (error) return <ErrorState message={error} onRetry={() => window.location.reload()} />;
  if (!data) return null;

  const { trade, sellers, products } = data;

  return (
    <div className="adtd-page">
      {viewProduct && (
        <AdminProductDetail productId={viewProduct} onClose={() => setViewProduct(null)} />
      )}

      <div className="adtd-header">
        <button className="adtd-back-btn" onClick={onBack}>
          <span className="material-symbols-outlined">arrow_back</span>
          Volver a Comercios
        </button>
      </div>

      <div className="adtd-card">
        <div className="adtd-card-header">
          <h2 className="adtd-card-title">{trade.name}</h2>
          <span className="adtd-card-badge">ID: {trade.id}</span>
        </div>
        <div className="adtd-card-body">
          <div className="adtd-info-row">
            <span className="adtd-info-label">RIF</span>
            <span className="adtd-info-value">{trade.id_fiscal || "—"}</span>
          </div>
          <div className="adtd-info-row">
            <span className="adtd-info-label">Dirección</span>
            <span className="adtd-info-value">{trade.address || "—"}</span>
          </div>
        </div>
      </div>

      <div className="adtd-section">
        <h3 className="adtd-section-title">
          <span className="material-symbols-outlined">group</span>
          Vendedores ({sellers.length})
        </h3>
        <div className="adtd-table-wrap">
          <table className="adtd-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Apellido</th>
                <th>Email</th>
                <th>Teléfono</th>
              </tr>
            </thead>
            <tbody>
              {sellers.length > 0 ? sellers.map((s) => (
                <tr key={s.businessman_id}>
                  <td className="adtd-cell-name">{s.name}</td>
                  <td>{s.lastname}</td>
                  <td>{s.email}</td>
                  <td>{s.phone || "—"}</td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={4} className="adtd-empty-cell">No hay vendedores asociados.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="adtd-section">
        <h3 className="adtd-section-title">
          <span className="material-symbols-outlined">build</span>
          Productos ({products.length})
        </h3>
        <div className="adtd-table-wrap">
          <table className="adtd-table">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Marca</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Calificación</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {products.length > 0 ? products.map((p) => (
                <tr key={p.id}>
                  <td className="adtd-cell-name">{p.name}</td>
                  <td>{p.brand || "—"}</td>
                  <td>{p.category || "—"}</td>
                  <td>${parseFloat(p.price).toFixed(2)}</td>
                  <td>
                    <div className="adtd-rating-cell">
                      <StarRating rating={parseFloat(p.avg_rating)} size={14} />
                      <span>{parseFloat(p.avg_rating).toFixed(1)}</span>
                    </div>
                  </td>
                  <td>
                    <button className="adtd-view-btn" onClick={() => setViewProduct(p.id)}>
                      Ver reseñas
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={6} className="adtd-empty-cell">No hay productos publicados por este comercio.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminTradeDetail;
