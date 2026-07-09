import { Link } from "react-router-dom";
import "./TermsOfService.css";

const TermsOfService = () => {
  return (
    <div className="legal-page">
      <div className="legal-container">
        <Link to="/" className="legal-back-link">
          <span className="material-symbols-outlined legal-back-icon">arrow_back</span>
          Volver al inicio
        </Link>
        <h1 className="legal-title">Términos de Servicio</h1>
        <p className="legal-date">Última actualización: Julio 2026</p>

        <section className="legal-section">
          <h2 className="legal-section-title">1. Aceptación de los Términos</h2>
          <p className="legal-text">
            Al acceder y utilizar la plataforma AutoPart Pro, usted acepta cumplir
            con estos Términos de Servicio. Si no está de acuerdo con alguna parte
            de los términos, no podrá acceder al servicio.
          </p>
        </section>

        <section className="legal-section">
          <h2 className="legal-section-title">2. Descripción del Servicio</h2>
          <p className="legal-text">
            AutoPart Pro es una plataforma intermediaria que conecta compradores
            con vendedores de repuestos y accesorios automotrices. No realizamos
            ventas directas ni gestionamos pagos entre las partes. Actuamos
            exclusivamente como un catálogo informativo y motor de recomendaciones.
          </p>
        </section>

        <section className="legal-section">
          <h2 className="legal-section-title">3. Registro de Cuenta</h2>
          <p className="legal-text">
            Para acceder a ciertas funcionalidades, debe crear una cuenta
            proporcionando información veraz y actualizada. Usted es responsable
            de mantener la confidencialidad de sus credenciales y de todas las
            actividades que ocurran bajo su cuenta.
          </p>
        </section>

        <section className="legal-section">
          <h2 className="legal-section-title">4. Responsabilidades del Usuario</h2>
          <p className="legal-text">
            Los vendedores son responsables de la veracidad de la información
            publicada, incluyendo precios, descripciones y disponibilidad de
            repuestos. Los compradores se comprometen a utilizar la plataforma
            de manera ética y respetuosa.
          </p>
        </section>

        <section className="legal-section">
          <h2 className="legal-section-title">5. Limitación de Responsabilidad</h2>
          <p className="legal-text">
            AutoPart Pro no se hace responsable por la calidad, seguridad o
            legalidad de los productos anunciados, ni por la veracidad de las
            calificaciones o comentarios realizados por los usuarios. La
            plataforma actúa únicamente como intermediaria informativa.
          </p>
        </section>

        <section className="legal-section">
          <h2 className="legal-section-title">6. Modificaciones</h2>
          <p className="legal-text">
            Nos reservamos el derecho de modificar estos términos en cualquier
            momento. Las modificaciones entrarán en vigor inmediatamente después
            de su publicación en la plataforma.
          </p>
        </section>

        <section className="legal-section">
          <h2 className="legal-section-title">7. Contacto</h2>
          <p className="legal-text">
            Para consultas sobre estos términos, puede contactarnos a través de
            los canales de soporte disponibles en la plataforma.
          </p>
        </section>
      </div>
    </div>
  );
};

export default TermsOfService;
