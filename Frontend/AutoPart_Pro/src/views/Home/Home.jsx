import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { get } from "../../config/api";
import ProductCard from "../../components/ProductCard/ProductCard";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import "./Home.css";

const features = [
  {
    icon: "verified",
    title: "Calidad Garantizada",
    text: "Provenimos directamente de fabricantes de confianza para asegurar que cada pieza cumple o supera las especificaciones del equipo original.",
  },
  {
    icon: "star",
    title: "Opiniones de Compradores",
    text: "Cada pieza cuenta con calificaciones y reseñas de otros compradores para que puedas elegir con confianza.",
  },
  {
    icon: "support_agent",
    title: "Soporte Especializado",
    text: "¿Dudas sobre la compatibilidad? Nuestro equipo de especialistas certificados está disponible 7 días a la semana para ayudarte.",
  },
];

const categoryIcons = {
  Frenos: "stop_circle",
  Motor: "settings",
  Iluminación: "lightbulb",
  Filtración: "filter_alt",
  Suspensión: "sensors",
  Transmisión: "settings_input_component",
  Eléctrico: "bolt",
  Accesorios: "construction",
};

const Home = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [apiProducts, setApiProducts] = useState([]);
  const [apiCategories, setApiCategories] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const token = localStorage.getItem("access_token");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [homeResult, recResult] = await Promise.allSettled([
          get("home"),
          get("recommend"),
        ]);

        if (homeResult.status === "fulfilled") {
          setApiProducts(homeResult.value.data.products || []);
          setApiCategories(homeResult.value.data.categories || []);
        } else {
          setError(homeResult.reason.message);
        }

        if (recResult.status === "fulfilled") {
          setRecommendations(recResult.value.data.recommendations || []);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleSearch = () => {
    const query = search || "repuestos";
    navigate(`/search?query=${encodeURIComponent(query)}`);
  };

  const handleCategorySearch = (catName) => {
    navigate(`/search?query=${encodeURIComponent(catName)}`);
  };

  return (
    <div className="home-container">
      <section className="home-hero">
        <div className="home-hero-bg" />
        <div className="home-hero-overlay" />
        <div className="home-hero-content">
          <h1 className="home-hero-title">
            Ingeniería de Precisión para Cada Trayecto
          </h1>
          <p className="home-hero-subtitle">
            Consigue repuestos de calidad OEM para reparaciones profesionales o
            mejoras de rendimiento. Ajuste garantizado.
          </p>
          <div className="home-vehicle-selector">
            <input
              type="text"
              className="home-vehicle-input"
              placeholder="Buscar..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
            <button className="home-hero-btn" onClick={handleSearch}>
              <span className="material-symbols-outlined home-hero-btn-icon">
                search
              </span>
              Buscar Repuestos
            </button>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-section-inner">
          <h2 className="home-section-title">Compra por Categoría</h2>
          <div className="home-categories-grid">
            {apiCategories.map((cat) => (
              <a
                key={cat.id}
                className="home-category-card"
                href={`/search?query=${encodeURIComponent(cat.name)}`}
                onClick={(e) => { e.preventDefault(); handleCategorySearch(cat.name); }}
              >
                <div className="home-category-icon-wrap">
                  <span className="material-symbols-outlined home-category-icon">
                    {categoryIcons[cat.name] || "category"}
                  </span>
                </div>
                <span className="home-category-label">
                  {cat.name}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-section-inner">
          <div className="home-deals-header">
            <h2 className="home-section-title">Los Mejor Valorados</h2>
            <button
              className="home-deals-view-all"
              onClick={() => navigate("/search?query=repuestos&sort=rating_desc")}
            >
              Ver Todos
            </button>
          </div>

          <div className="home-deals-grid">
            {loading ? (
              <div style={{ gridColumn: "1 / -1" }}>
                <LoadingState message="Cargando repuestos destacados..." />
              </div>
            ) : error ? (
              <div style={{ gridColumn: "1 / -1" }}>
                <ErrorState message={error} onRetry={() => window.location.reload()} />
              </div>
            ) : (apiProducts.length > 0 ? apiProducts : []).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        </div>
      </section>

      {recommendations.length > 0 && (
        <section className="home-section">
          <div className="home-section-inner">
            <h2 className="home-section-title">
              {token ? "Recomendado para ti" : "Recomendaciones"}
            </h2>
            <div className="home-deals-grid">
              {recommendations.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="home-features">
        <div className="home-section-inner">
          <div className="home-features-grid">
            {features.map((feat) => (
              <div key={feat.title} className="home-feature-card">
                <div className="home-feature-icon-wrap">
                  <span className="material-symbols-outlined home-feature-icon">
                    {feat.icon}
                  </span>
                </div>
                <h3 className="home-feature-title">{feat.title}</h3>
                <p className="home-feature-text">{feat.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
