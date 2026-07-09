import { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="contact-page">
      <div className="contact-container">
        <div className="contact-info">
          <h1 className="contact-title">Contacto</h1>
          <p className="contact-subtitle">
            Estamos aquí para ayudarte. Utiliza cualquiera de los siguientes
            canales para comunicarte con nuestro equipo.
          </p>

          <div className="contact-info-card">
            <div className="contact-info-item">
              <span className="material-symbols-outlined contact-info-icon">location_on</span>
              <div>
                <p className="contact-info-label">Dirección</p>
                <p className="contact-info-value">Av. Principal, Edificio AutoPart, Piso 2, Maracay, Aragua, Venezuela</p>
              </div>
            </div>
            <div className="contact-info-item">
              <span className="material-symbols-outlined contact-info-icon">call</span>
              <div>
                <p className="contact-info-label">Teléfono</p>
                <p className="contact-info-value">+58 (241) 123-4567</p>
              </div>
            </div>
            <div className="contact-info-item">
              <span className="material-symbols-outlined contact-info-icon">mail</span>
              <div>
                <p className="contact-info-label">Correo Electrónico</p>
                <p className="contact-info-value">soporte@autopartpro.com</p>
              </div>
            </div>
            <div className="contact-info-item">
              <span className="material-symbols-outlined contact-info-icon">schedule</span>
              <div>
                <p className="contact-info-label">Horario de Atención</p>
                <p className="contact-info-value">Lunes a Viernes: 8:00 AM - 6:00 PM<br />Sábados: 9:00 AM - 1:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          {sent ? (
            <div className="contact-success">
              <span className="material-symbols-outlined contact-success-icon">check_circle</span>
              <h2 className="contact-success-title">Mensaje Enviado</h2>
              <p className="contact-success-text">
                Gracias por contactarnos. Te responderemos a la brevedad posible.
              </p>
              <button className="contact-btn" onClick={() => { setSent(false); setForm({ name: "", email: "", subject: "", message: "" }); }}>
                Enviar otro mensaje
              </button>
            </div>
          ) : (
            <>
              <h2 className="contact-form-title">Envíanos un Mensaje</h2>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-field">
                  <label className="contact-label">Nombre Completo</label>
                  <input className="contact-input" name="name" value={form.name} onChange={handleChange} placeholder="Tu nombre" required />
                </div>
                <div className="contact-field">
                  <label className="contact-label">Correo Electrónico</label>
                  <input className="contact-input" type="email" name="email" value={form.email} onChange={handleChange} placeholder="tucorreo@ejemplo.com" required />
                </div>
                <div className="contact-field">
                  <label className="contact-label">Asunto</label>
                  <input className="contact-input" name="subject" value={form.subject} onChange={handleChange} placeholder="Motivo de tu mensaje" required />
                </div>
                <div className="contact-field">
                  <label className="contact-label">Mensaje</label>
                  <textarea className="contact-textarea" name="message" value={form.message} onChange={handleChange} placeholder="Escribe tu mensaje aquí..." rows={5} required />
                </div>
                <button className="contact-btn" type="submit">Enviar Mensaje</button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
