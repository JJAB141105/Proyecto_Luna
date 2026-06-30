import { useNavigate } from "react-router-dom";
import StarRating from "../StarRating/StarRating";
import "./ProductCard.css";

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
          <div className="product-card-stars"><StarRating rating={product.rating} size={16} /></div>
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
