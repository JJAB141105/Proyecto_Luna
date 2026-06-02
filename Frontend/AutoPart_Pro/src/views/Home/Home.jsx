import React, { useState } from "react";
import "./Home.css";

const categories = [
  { icon: "settings", label: "Motores" },
  { icon: "tire_repair", label: "Neumáticos" },
  { icon: "stop_circle", label: "Frenos" },
  { icon: "lightbulb", label: "Iluminación" },
  { icon: "airline_seat_recline_normal", label: "Interior" },
];

const products = [
  {
    badge: "-20%",
    badgeStyle: "home-badge-danger",
    brand: "Brembo",
    title: "Juego de Pastillas de Freno Cerámicas Premium (Delanteras)",
    rating: 4.5,
    reviews: 124,
    oldPrice: "$89.99",
    price: "$71.99",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCH7stSvuPe53CYR6wj6DOggv0Xj_Ty5vIYuQ1lGDTMAktx4ZxgIWk9LaWZpk5mQbmPcZsvhT93C__3bqIH9STHiTQEcMYDPYaM8ouSnTaEvzmy507_zk_5BYvKnkovZr2emcaBEQf-wRG7GzUpRBLwgxUgbfVgfe9vXMbpZwFtjqEsmGH3gS5UnUFPWAyV_jFR9JHfx7cWailIMoAduFnI4Q6xn73V36CBPTM4qTbq8ovOkbHow-1nWjlkl_KaGH0ERk8smYe_f4",
  },
  {
    badge: null,
    badgeStyle: "",
    brand: "Sylvania",
    title: "Foco Halógeno SilverStar Ultra (Paquete de 2)",
    rating: 4.0,
    reviews: 85,
    oldPrice: null,
    price: "$45.50",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMGtG_oT4ESixzx_a8uqjdUnjYCYAh-iJQ3Ftq6XD9opyPczthyv-0s-sXBeGUyyxVNRsZ8Za46ZCLAp-UnAA9V6OuGQc3EtMItIZTGvceOxD9qV5pzqII8G4Uob1-0lop6qtAFLn9sunZGZgPwYkZTH24Qob5xd3JA_lQ0i7DkEosBGyZ9tnpV5AE-v3T6X4nOklHpHoX5LR16D07Bt0ESKqxzLek30kouajgGmNgteUdHHWEhIF3AEuaKM9Hj1twrO8SKXMF5rM",
  },
  {
    badge: "Popular",
    badgeStyle: "home-badge-primary",
    brand: "NGK",
    title: "Bujía de Iridio IX (Paquete de 4)",
    rating: 5.0,
    reviews: 412,
    oldPrice: null,
    price: "$32.00",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBuIviLb_ONOmkunJoOVTxh-NKZTEL_3xdat_ybEAuUxkoKdxcydkRqaqDami3czOUi8LR8BY-vqxCrMyT5Fz0aqFKpfYTaOeazh6Pkingp6LazjwTlYXaoW_vgxynX4rInC80YfGDLVWcBlGC4ox6Q-x0ufVJkc4k1baHHDUQpwX1cIIOSLwqKh64ZPBIGNxuB1CNJPOWULSWdmB5coPpM--AUOASYTTYbFe1veBmn-eVu3_uIJA-mQe3_4c7BtTczWtYVfjWCOxk",
  },
  {
    badge: null,
    badgeStyle: "",
    brand: "K&N",
    title: "Filtro de Aire de Alto Rendimiento",
    rating: 4.5,
    reviews: 89,
    oldPrice: null,
    price: "$54.99",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBggEF3MBMoUhc6QQqif4WOOwDqq_dIcE2dafGsB-W-1McA3XJqqTqm7d2h_JyHLNfVhruszcSu-nT-taF6L9OzWr35onbZWgJszIm97iUPHL5DJkajpWDfo2nXbOzA0DUHZ9NvofA7ZiHCfogsknHJtU-4HsU2l2PikFjdANSnceYGakrv_21tVR8wVRazVE9Dcn6wPiNMksRTXVF2xzLDdFKDL2YIQC95zF1TjHsI18Z1bsDyM-i9MXssqbBZOT9XTmHnT_-M-IU",
  },
];

const features = [
  {
    icon: "verified",
    title: "Garantía de Calidad OEM",
    text: "Provenimos directamente de fabricantes de confianza para asegurar que cada pieza cumple o supera las especificaciones del equipo original.",
  },
  {
    icon: "local_shipping",
    title: "Envío Rápido y Gratuito",
    text: "Vuelve a la carretera más rápido. Envío estándar gratuito en pedidos superiores a $50, con opciones exprés disponibles.",
  },
  {
    icon: "support_agent",
    title: "Soporte Especializado",
    text: "¿Dudas sobre la compatibilidad? Nuestro equipo de especialistas certificados está disponible 7 días a la semana para ayudarte.",
  },
];

const renderStars = (rating) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      stars.push(
        <span key={i} className="home-star home-star-filled">star</span>,
      );
    } else if (i - rating <= 0.5) {
      stars.push(
        <span key={i} className="home-star home-star-half">star_half</span>,
      );
    } else {
      stars.push(
        <span key={i} className="home-star">star</span>,
      );
    }
  }
  return stars;
};

const Home = () => {
  const [year, setYear] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="home-container">
      <nav className="home-navbar">
        <div className="home-nav-brand">
          <span className="material-symbols-outlined home-nav-brand-icon">
            precision_manufacturing
          </span>
          <span className="home-nav-brand-name">AutoPart Pro</span>
        </div>
        <div className="home-nav-links">
          <a href="#">Motor</a>
          <a href="#">Frenos</a>
          <a href="#">Suspensión</a>
          <a href="#">Transmisión</a>
          <a href="#">Eléctrico</a>
          <a href="#">Accesorios</a>
        </div>
        <div className="home-nav-actions">
          <button className="home-nav-btn" aria-label="Carrito">
            <span className="material-symbols-outlined">shopping_cart</span>
          </button>
          <button className="home-nav-btn" aria-label="Usuario">
            <span className="material-symbols-outlined">person</span>
          </button>
        </div>
      </nav>

      <header className="home-mobile-header">
        <div className="home-mobile-brand">
          <span className="material-symbols-outlined home-mobile-brand-icon">
            precision_manufacturing
          </span>
          <span className="home-mobile-brand-name">AutoPart Pro</span>
        </div>
        <div className="home-mobile-actions">
          <button className="home-mobile-btn" aria-label="Carrito">
            <span className="material-symbols-outlined">shopping_cart</span>
          </button>
          <button
            className="home-mobile-btn"
            aria-label="Menú"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="home-mobile-menu">
          <a href="#">Motor</a>
          <a href="#">Frenos</a>
          <a href="#">Suspensión</a>
          <a href="#">Transmisión</a>
          <a href="#">Eléctrico</a>
          <a href="#">Accesorios</a>
        </div>
      )}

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
            <div className="home-select-group">
              <label className="home-select-label">Año</label>
              <select
                className="home-select"
                value={year}
                onChange={(e) => setYear(e.target.value)}
              >
                <option value="">Seleccionar</option>
                <option value="2024">2024</option>
                <option value="2023">2023</option>
                <option value="2022">2022</option>
                <option value="2021">2021</option>
                <option value="2020">2020</option>
              </select>
            </div>
            <div className="home-select-group">
              <label className="home-select-label">Marca</label>
              <select
                className="home-select"
                value={make}
                onChange={(e) => setMake(e.target.value)}
                disabled={!year}
              >
                <option value="">Seleccionar</option>
              </select>
            </div>
            <div className="home-select-group">
              <label className="home-select-label">Modelo</label>
              <select
                className="home-select"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                disabled={!make}
              >
                <option value="">Seleccionar</option>
              </select>
            </div>
            <button className="home-hero-btn">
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
            {categories.map((cat) => (
              <a key={cat.label} className="home-category-card" href="#">
                <div className="home-category-icon-wrap">
                  <span className="material-symbols-outlined home-category-icon">
                    {cat.icon}
                  </span>
                </div>
                <span className="home-category-label">{cat.label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-section-inner">
          <div className="home-deals-header">
            <h2 className="home-section-title">Ofertas del Día</h2>
            <a className="home-deals-view-all" href="#">
              Ver Todo
              <span className="material-symbols-outlined home-deals-arrow">
                arrow_forward
              </span>
            </a>
          </div>
          <div className="home-deals-grid">
            {products.map((product, idx) => (
              <div key={idx} className="home-product-card">
                <div className="home-product-image-wrap">
                  {product.badge && (
                    <span className={`home-badge ${product.badgeStyle}`}>
                      {product.badge}
                    </span>
                  )}
                  <img
                    className="home-product-image"
                    src={product.img}
                    alt={product.title}
                  />
                </div>
                <div className="home-product-info">
                  <span className="home-product-brand">{product.brand}</span>
                  <h3 className="home-product-title">{product.title}</h3>
                  <div className="home-product-rating">
                    <div className="home-stars">
                      {renderStars(product.rating)}
                    </div>
                    <span className="home-reviews">({product.reviews})</span>
                  </div>
                  <div className="home-product-bottom">
                    <div className="home-product-pricing">
                      {product.oldPrice && (
                        <span className="home-old-price">
                          {product.oldPrice}
                        </span>
                      )}
                      <span className="home-price">{product.price}</span>
                    </div>
                    <button
                      className="home-cart-btn"
                      aria-label="Agregar al carrito"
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
        </div>
      </section>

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

      <footer className="home-footer">
        <div className="home-footer-inner">
          <div className="home-footer-brand">
            <span className="home-footer-logo">AutoPart Pro</span>
            <p className="home-footer-copy">
              &copy; 2026 AutoPart Pro. Todos los derechos reservados.
              Ingeniería de Precisión para Cada Trayecto.
            </p>
          </div>
          <div className="home-footer-links">
            <a href="#">Política de Privacidad</a>
            <a href="#">Términos del Servicio</a>
            <a href="#">Envíos y Devoluciones</a>
            <a href="#">Contacto</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
