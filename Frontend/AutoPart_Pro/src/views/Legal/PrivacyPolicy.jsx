import { Link } from "react-router-dom";
import "./PrivacyPolicy.css";

const PrivacyPolicy = () => {
  return (
    <div className="legal-page">
      <div className="legal-container">
        <Link to="/" className="legal-back-link">
          <span className="material-symbols-outlined legal-back-icon">arrow_back</span>
          Volver al inicio
        </Link>
        <h1 className="legal-title">Política de Privacidad</h1>
        <p className="legal-date">Última actualización: Julio 2026</p>

        <section className="legal-section">
          <h2 className="legal-section-title">1. Información que Recopilamos</h2>
          <p className="legal-text">
            Recopilamos la información que nos proporciona directamente al crear
            una cuenta, incluyendo su nombre, dirección de correo electrónico,
            número de teléfono y dirección física. También recopilamos
            información sobre sus vehículos registrados y su actividad en la
            plataforma.
          </p>
        </section>

        <section className="legal-section">
          <h2 className="legal-section-title">2. Uso de la Información</h2>
          <p className="legal-text">
            Utilizamos su información para operar y mejorar la plataforma,
            personalizar recomendaciones de repuestos, facilitar la comunicación
            entre compradores y vendedores, y enviar notificaciones relacionadas
            con el servicio.
          </p>
        </section>

        <section className="legal-section">
          <h2 className="legal-section-title">3. Protección de Datos</h2>
          <p className="legal-text">
            Implementamos medidas de seguridad técnicas y organizativas para
            proteger su información personal contra accesos no autorizados,
            pérdida o alteración. Sus contraseñas se almacenan utilizando
            algoritmos de hash seguros.
          </p>
        </section>

        <section className="legal-section">
          <h2 className="legal-section-title">4. Compartición de Datos</h2>
          <p className="legal-text">
            No vendemos su información personal a terceros. La información de
            contacto de los vendedores solo se comparte con compradores
            interesados en sus productos. Podemos compartir datos agregados y
            anónimos para fines estadísticos.
          </p>
        </section>

        <section className="legal-section">
          <h2 className="legal-section-title">5. Cookies y Tecnologías Similares</h2>
          <p className="legal-text">
            Utilizamos cookies esenciales para el funcionamiento de la
            plataforma, incluyendo tokens de autenticación. No utilizamos
            cookies de rastreo de terceros con fines publicitarios.
          </p>
        </section>

        <section className="legal-section">
          <h2 className="legal-section-title">6. Sus Derechos</h2>
          <p className="legal-text">
            Usted tiene derecho a acceder, corregir o eliminar su información
            personal en cualquier momento a través de la configuración de su
            cuenta. También puede solicitar la eliminación completa de su
            cuenta contactando al soporte.
          </p>
        </section>

        <section className="legal-section">
          <h2 className="legal-section-title">7. Cambios a esta Política</h2>
          <p className="legal-text">
            Notificaremos cualquier cambio significativo a esta política a
            través de la plataforma o por correo electrónico. El uso continuado
            del servicio después de los cambios constituye la aceptación de la
            política actualizada.
          </p>
        </section>

        <section className="legal-section">
          <h2 className="legal-section-title">8. Contacto</h2>
          <p className="legal-text">
            Si tiene preguntas sobre esta política de privacidad, puede
            contactarnos a través de los canales de soporte disponibles en la
            plataforma.
          </p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
