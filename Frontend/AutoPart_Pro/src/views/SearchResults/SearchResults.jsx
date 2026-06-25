import { useState, useEffect, useCallback } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { get } from "../../config/api";
import ProductCard from "../../components/ProductCard/ProductCard";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import "./SearchResults.css";

const renderStars = (rating) => {
  return [1, 2, 3, 4, 5].map((star) => (
    <span
      key={star}
      className={`material-symbols-outlined ${
        star <= (rating || 0) ? "" : "muted"
      }`}
    >
      {star <= Math.floor(rating || 0)
        ? "star"
        : star - (rating || 0) <= 0.5
          ? "star_half"
          : "star"}
    </span>
  ));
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

const Pagination = ({ meta, onPageChange }) => {
  if (!meta || meta.total === 0) return null;

  const totalPages = Math.ceil(meta.total / meta.limit);
  if (totalPages <= 1) return null;

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="search-results-pagination">
      <button
        className="pagination-arrow"
        disabled={meta.page <= 1}
        onClick={() => onPageChange(meta.page - 1)}
      >
        <span className="material-symbols-outlined">chevron_left</span>
      </button>
      {pages.map((p) => (
        <button
          key={p}
          className={p === meta.page ? "active" : ""}
          onClick={() => onPageChange(p)}
        >
          {p}
        </button>
      ))}
      <button
        className="pagination-arrow"
        disabled={meta.page >= totalPages}
        onClick={() => onPageChange(meta.page + 1)}
      >
        <span className="material-symbols-outlined">chevron_right</span>
      </button>
    </div>
  );
};

const Sidebar = ({ filters, onFilterChange, availableCategories, availableBrands, sidebarOpen, onClose }) => {
  return (
    <aside className={`search-results-sidebar ${sidebarOpen ? "open" : ""}`}>
      <div className="search-results-sidebar-inner">
        <div className="search-results-sidebar-header">
          <h3>Filtros</h3>
          <button className="search-results-sidebar-close" onClick={onClose}>
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        <div className="search-results-filter-section">
          <h3>
            Categoría
            <span className="material-symbols-outlined">expand_less</span>
          </h3>
          <div className="search-results-filter-options">
            {availableCategories.map((cat) => (
              <label key={cat.id}>
                <input
                  type="checkbox"
                  checked={filters.category === String(cat.id)}
                  onChange={() =>
                    onFilterChange("category", filters.category === String(cat.id) ? "" : String(cat.id))
                  }
                />
                {cat.name}
              </label>
            ))}
          </div>
        </div>

        <hr />

        <div className="search-results-filter-section">
          <h3>
            Marca
            <span className="material-symbols-outlined">expand_less</span>
          </h3>
          <div className="search-results-filter-options">
            {availableBrands.map((brand) => (
              <label key={brand.id}>
                <input
                  type="checkbox"
                  checked={filters.brand === String(brand.id)}
                  onChange={() =>
                    onFilterChange("brand", filters.brand === String(brand.id) ? "" : String(brand.id))
                  }
                />
                {brand.name}
              </label>
            ))}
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
              <input
                type="number"
                placeholder="Min"
                value={filters.min_price || ""}
                onChange={(e) => onFilterChange("min_price", e.target.value)}
              />
            </div>
            <span className="price-range-separator">–</span>
            <div className="input-group">
              <span>$</span>
              <input
                type="number"
                placeholder="Max"
                value={filters.max_price || ""}
                onChange={(e) => onFilterChange("max_price", e.target.value)}
              />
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
            {[4, 3].map((star) => (
              <label key={star} className="star-rating-option">
                <input
                  type="radio"
                  name="rating"
                  checked={filters.min_rating === String(star)}
                  onChange={() =>
                    onFilterChange("min_rating", filters.min_rating === String(star) ? "" : String(star))
                  }
                />
                <div className="stars">{renderStars(star)}</div>
                <span className="label-suffix">& Up</span>
              </label>
            ))}
          </div>
        </div>

        <hr />

        <button className="clear-filters-btn" onClick={() => onFilterChange("clear")}>
          Limpiar Filtros
        </button>
      </div>
    </aside>
  );
};

const SearchResults = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("query") || "";
  const currentPage = searchParams.get("page") || "1";
  const categoryParam = searchParams.get("category") || "";
  const brandParam = searchParams.get("brand") || "";
  const minPriceParam = searchParams.get("min_price") || "";
  const maxPriceParam = searchParams.get("max_price") || "";
  const minRatingParam = searchParams.get("min_rating") || "";
  const sortParam = searchParams.get("sort") || "rating_desc";

  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState(null);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    category: categoryParam,
    brand: brandParam,
    min_price: minPriceParam,
    max_price: maxPriceParam,
    min_rating: minRatingParam,
    sort: sortParam,
  });
  const [availableCategories, setAvailableCategories] = useState([]);
  const [availableBrands, setAvailableBrands] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    get("filters")
      .then((result) => {
        setAvailableCategories(result.data.categories || []);
        setAvailableBrands(result.data.brands || []);
      })
      .catch(() => {});
  }, []);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {
        search: query.trim() || "",
        page: currentPage,
        limit: 12,
      };

      if (filters.category) params.category = filters.category;
      if (filters.brand) params.brand = filters.brand;
      if (filters.min_price) params.min_price = filters.min_price;
      if (filters.max_price) params.max_price = filters.max_price;
      if (filters.min_rating) params.min_rating = filters.min_rating;
      if (filters.sort) params.sort = filters.sort;

      const result = await get("search", params);
      setProducts(result.data || []);
      setMeta(result.meta || null);
    } catch (err) {
      setError(err.message);
      setProducts([]);
      setMeta(null);
    } finally {
      setLoading(false);
    }
  }, [query, currentPage, filters]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters };
    if (key === "clear") {
      const reset = { category: "", brand: "", min_price: "", max_price: "", min_rating: "", sort: "rating_desc" };
      setFilters(reset);
      const params = new URLSearchParams({ query });
      params.set("sort", "rating_desc");
      setSearchParams(params);
      return;
    }
    newFilters[key] = value;
    setFilters(newFilters);

    const params = new URLSearchParams({ query });
    Object.entries(newFilters).forEach(([k, v]) => {
      if (v) params.set(k, v);
    });
    params.set("page", "1");
    setSearchParams(params);
  };

  const handleSortChange = (e) => {
    const sortMap = {
      "Mejor Valorados": "rating_desc",
      "Precio: Menor a Mayor": "price_asc",
      "Precio: Mayor a Menor": "price_desc",
      "Recomendados": "",
    };
    const sortVal = sortMap[e.target.value] || "";
    handleFilterChange("sort", sortVal);
  };

  const handlePageChange = (page) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", String(page));
    setSearchParams(params);
  };

  const sortLabels = ["Mejor Valorados", "Precio: Menor a Mayor", "Precio: Mayor a Menor", "Recomendados"];

  const renderContent = () => {
    if (error) {
      return <ErrorState message={error} onRetry={fetchProducts} />;
    }

    if (loading) {
      return <LoadingState message="Buscando repuestos..." />;
    }

    if (products.length === 0) {
      return <EmptyState query={query} />;
    }

    return (
      <>
        <div className="search-results-toolbar">
          <div className="search-results-active-filters">
            {filters.category && availableCategories.find((c) => String(c.id) === filters.category) && (
              <span className="active-filter-tag">
                {availableCategories.find((c) => String(c.id) === filters.category).name}
                <button onClick={() => handleFilterChange("category", "")}>
                  <span className="material-symbols-outlined">close</span>
                </button>
              </span>
            )}
            {filters.brand && availableBrands.find((b) => String(b.id) === filters.brand) && (
              <span className="active-filter-tag">
                {availableBrands.find((b) => String(b.id) === filters.brand).name}
                <button onClick={() => handleFilterChange("brand", "")}>
                  <span className="material-symbols-outlined">close</span>
                </button>
              </span>
            )}
          </div>
          <button className="search-results-filter-toggle" onClick={() => setSidebarOpen(true)}>
            <span className="material-symbols-outlined">filter_list</span>
            Filtros
          </button>
          <div className="sort-selector">
            <span>Ordenar por:</span>
            <select
              value={sortLabels[["rating_desc", "price_asc", "price_desc", ""].indexOf(filters.sort)] || "Mejor Valorados"}
              onChange={handleSortChange}
            >
              <option>Mejor Valorados</option>
              <option>Precio: Menor a Mayor</option>
              <option>Precio: Mayor a Menor</option>
              <option>Recomendados</option>
            </select>
          </div>
        </div>

        <div className="search-results-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <Pagination meta={meta} onPageChange={handlePageChange} />
      </>
    );
  };

  return (
    <div className="search-results-page">
      <nav className="search-results-breadcrumb">
        <Link to="/">Home</Link>
        <span className="material-symbols-outlined">chevron_right</span>
        <span className="search-results-breadcrumb-current">
          Resultados de Búsqueda
        </span>
      </nav>

      <div className="search-results-header">
        <h1>
          {query.trim() ? (
            <>
              Resultados para <span>"{query}"</span>
            </>
          ) : (
            <>Catálogo de Repuestos</>
          )}
        </h1>
        <p className="search-results-count">
          {loading
            ? "Buscando..."
            : meta
              ? `${meta.total} producto${meta.total !== 1 ? "s" : ""} encontrado${meta.total !== 1 ? "s" : ""}`
              : ""}
        </p>
      </div>

      <div className="search-results-layout">
        <div className={`search-results-sidebar-overlay ${sidebarOpen ? "open" : ""}`} onClick={() => setSidebarOpen(false)} />
        <Sidebar
          filters={filters}
          onFilterChange={handleFilterChange}
          availableCategories={availableCategories}
          availableBrands={availableBrands}
          sidebarOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <main className="search-results-main">{renderContent()}</main>
      </div>
    </div>
  );
};

export default SearchResults;
