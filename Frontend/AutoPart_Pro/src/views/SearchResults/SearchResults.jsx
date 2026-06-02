import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import "./SearchResults.css";

const ProductsGrid = ({ products }) => {
  return (
    <div className="search-results-grid">
      {products.map((product) => (
        <div key={product.id} className="search-results-card">
          {product.fitsYourVehicle && (
            <div className="search-results-card-badge">
              <span className="material-symbols-outlined">check_circle</span>
              Fits Your Vehicle
            </div>
          )}
          <div className="search-results-card-image">
            <img
              src={product.image_url}
              alt={product.name}
              loading="lazy"
            />
          </div>
          <div className="search-results-card-body">
            <span className="search-results-card-brand">{product.brand}</span>
            <h3 className="search-results-card-name">{product.name}</h3>
            {product.sku && (
              <p className="search-results-card-sku">SKU: {product.sku}</p>
            )}
            <div className="search-results-card-rating">
              <div className="stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className={`material-symbols-outlined ${
                      star <= (product.rating || 0) ? "" : "muted"
                    }`}
                  >
                    {star <= Math.floor(product.rating || 0)
                      ? "star"
                      : star - (product.rating || 0) <= 0.5
                        ? "star_half"
                        : "star"}
                  </span>
                ))}
              </div>
              {product.reviews > 0 && (
                <span className="review-count">({product.reviews})</span>
              )}
            </div>
            <div className="search-results-card-footer">
              <span className="search-results-card-price">
                ${(() => {
                  const rawPrice = product.price;
                  const value =
                    typeof rawPrice === "number"
                      ? rawPrice
                      : parseFloat(String(rawPrice).replace(/[^0-9.-]+/g, ""));
                  return Number.isFinite(value) ? value.toFixed(2) : "0.00";
                })()}
              </span>
              <button
                className="search-results-card-add-btn"
                aria-label="Añadir al carrito"
                title="Añadir al carrito"
              >
                <span className="material-symbols-outlined">
                  add_shopping_cart
                </span>
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const SkeletonLoader = () => {
  return (
    <>
      <div className="search-results-skeleton">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="search-results-skeleton-card">
            <div className="search-results-skeleton-image" />
            <div className="search-results-skeleton-body">
              <div className="search-results-skeleton-line short" />
              <div className="search-results-skeleton-line long" />
              <div className="search-results-skeleton-line medium" />
              <div className="search-results-skeleton-price" />
            </div>
          </div>
        ))}
      </div>
      <p className="search-results-loading-text">Buscando repuestos...</p>
    </>
  );
};

const EmptyState = ({ query }) => {
  return (
    <div className="search-results-empty">
      <span className="material-symbols-outlined">search_off</span>
      <h2>No encontramos resultados</h2>
      <p>
        No encontramos resultados para{" "}
        <strong>"{query}"</strong>. Intenta buscando por marca, modelo o nombre
        de la pieza.
      </p>
    </div>
  );
};

const Pagination = () => {
  return (
    <div className="search-results-pagination">
      <button className="pagination-arrow" disabled>
        <span className="material-symbols-outlined">chevron_left</span>
      </button>
      <button className="active">1</button>
      <button>2</button>
      <button>3</button>
      <span className="pagination-dots">...</span>
      <button>12</button>
      <button className="pagination-arrow">
        <span className="material-symbols-outlined">chevron_right</span>
      </button>
    </div>
  );
};

const Sidebar = () => {
  return (
    <aside className="search-results-sidebar">
      <div className="search-results-sidebar-inner">
        <div className="search-results-filter-section">
          <h3>
            Categoría
            <span className="material-symbols-outlined">expand_less</span>
          </h3>
          <div className="search-results-filter-options">
            <label>
              <input type="checkbox" defaultChecked />
              Pastillas de Freno
            </label>
            <label>
              <input type="checkbox" defaultChecked />
              Rotores
            </label>
            <label>
              <input type="checkbox" />
              Calipers
            </label>
            <label>
              <input type="checkbox" />
              Líneas de Freno
            </label>
          </div>
        </div>

        <hr />

        <div className="search-results-filter-section">
          <h3>
            Marca
            <span className="material-symbols-outlined">expand_less</span>
          </h3>
          <div className="search-results-filter-options">
            <label>
              <input type="checkbox" />
              Brembo
            </label>
            <label>
              <input type="checkbox" />
              StopTech
            </label>
            <label>
              <input type="checkbox" />
              EBC Brakes
            </label>
            <label>
              <input type="checkbox" />
              Power Stop
            </label>
          </div>
        </div>

        <hr />

        <div className="search-results-filter-section">
          <h3>
            Rango de Precio
            <span className="material-symbols-outlined">expand_less</span>
          </h3>
          <div className="price-range-inputs">
            <div className="input-group">
              <span>$</span>
              <input type="number" placeholder="Min" />
            </div>
            <span style={{ color: "#45464d", fontSize: "14px" }}>–</span>
            <div className="input-group">
              <span>$</span>
              <input type="number" placeholder="Max" />
            </div>
          </div>
        </div>

        <hr />

        <div className="search-results-filter-section">
          <h3>
            Calificación
            <span className="material-symbols-outlined">expand_less</span>
          </h3>
          <div className="search-results-filter-options">
            <label className="star-rating-option">
              <input type="radio" name="rating" />
              <div className="stars">
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined muted">star</span>
              </div>
              <span className="label-suffix">& Up</span>
            </label>
            <label className="star-rating-option">
              <input type="radio" name="rating" />
              <div className="stars">
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined">star</span>
                <span className="material-symbols-outlined muted">star</span>
                <span className="material-symbols-outlined muted">star</span>
              </div>
              <span className="label-suffix">& Up</span>
            </label>
          </div>
        </div>

        <hr />

        <button className="clear-filters-btn">Limpiar Filtros</button>
      </div>
    </aside>
  );
};

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query") || "";

  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query.trim()) {
      setProducts([]);
      setLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();

    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(
          `http://localhost/Proyectos_2025/Proyecto_Lunaaaa/Backend/API/index.php?url=search&search=${encodeURIComponent(query)}`
        );

        if (!response.ok) {
          throw new Error(`Error del servidor (${response.status})`);
        }

        const data = await response.json();
        const items = Array.isArray(data)
          ? data
          : data.products || [];

        setProducts(items);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => controller.abort();
  }, [query]);

  const renderContent = () => {
    if (error) {
      return <div className="search-results-error">{error}</div>;
    }

    if (loading) {
      return <SkeletonLoader />;
    }

    if (products.length === 0) {
      return <EmptyState query={query} />;
    }

    return (
      <>
        <div className="search-results-toolbar">
          <div className="search-results-active-filters">
            <span className="active-filter-tag">
              Pastillas de Freno
              <button>
                <span className="material-symbols-outlined">close</span>
              </button>
            </span>
            <span className="active-filter-tag">
              Rotores
              <button>
                <span className="material-symbols-outlined">close</span>
              </button>
            </span>
          </div>
          <div className="sort-selector">
            <span>Ordenar por:</span>
            <select>
              <option>Recomendados</option>
              <option>Precio: Menor a Mayor</option>
              <option>Precio: Mayor a Menor</option>
              <option>Mejor Valorados</option>
            </select>
          </div>
        </div>

        <ProductsGrid products={products} />
        <Pagination />
      </>
    );
  };

  return (
    <div className="search-results-page">
      <nav className="search-results-breadcrumb">
        <Link to="/">Home</Link>
        <span className="material-symbols-outlined">chevron_right</span>
        <span style={{ color: "#0b1c30", fontWeight: 600 }}>
          Resultados de Búsqueda
        </span>
      </nav>

      <div className="search-results-header">
        <h1>
          Resultados para <span>"{query}"</span>
        </h1>
        <p className="search-results-count">
          {loading
            ? "Buscando..."
            : `${products.length} producto${products.length !== 1 ? "s" : ""} encontrado${products.length !== 1 ? "s" : ""}`}
        </p>
      </div>

      {error && <div className="search-results-error">{error}</div>}

      <div className="search-results-layout">
        <Sidebar />
        <main className="search-results-main">{renderContent()}</main>
      </div>
    </div>
  );
};

export default SearchResults;
