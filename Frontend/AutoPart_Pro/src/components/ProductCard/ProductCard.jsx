import { useNavigate } from "react-router-dom";
import "./ProductCard.css";

const renderStars = (rating) => {
  return [1, 2, 3, 4, 5].map((star) => {
    let icon = "star";
    if (star > Math.floor(rating || 0)) {
      icon = star - (rating || 0) <= 0.5 ? "star_half" : "star";
    }
    return (
      <span
        key={star}
        className={`material-symbols-outlined product-card-star ${
          star <= (rating || 0) ? "filled" : star - (rating || 0) <= 0.5 ? "half" : "empty"
        }`}
      >
        {icon}
      </span>
    );
  });
};

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  return (
    <div className="product-card" onClick={() => navigate(`/pieza/${product.id}`)}>
      <div className="product-card-image-wrap">
        <img
          className="product-card-image"
          src={product.image_url}
          alt={product.name}
          loading="lazy"
        />
      </div>
      <div className="product-card-body">
        <span className="product-card-brand">{product.brand}</span>
        <h3 className="product-card-name">{product.name}</h3>

        {product.category && (
          <span className="product-card-category">{product.category}</span>
        )}

        <div className="product-card-rating">
          <div className="product-card-stars">{renderStars(product.rating)}</div>
          <span className="product-card-rating-value">{product.rating.toFixed(1)}</span>
          <span className="product-card-reviews">({product.reviews})</span>
        </div>

        <div className="product-card-footer">
          <span className="product-card-price">
            ${Number(product.price ?? 0).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
