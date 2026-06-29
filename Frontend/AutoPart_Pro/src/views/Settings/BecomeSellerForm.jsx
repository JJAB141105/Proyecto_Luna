import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { post } from "../../config/api";
import { DASHBOARD_PATHS } from "../../components/ProtectedRoute/ProtectedRoute";
import "./BecomeSeller.css";

const BecomeSellerForm = () => {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(null);
  const [form, setForm] = useState({
    name: "",
    id_fiscal: "",
    address: "",
    phone: "",
    description: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setMsg({ type: "error", text: "El nombre del comercio es obligatorio." });
      return;
    }
    setSaving(true);
    setMsg(null);
    try {
      const res = await post("upgrade_to_seller", form);
      localStorage.setItem("token", res.token);
      localStorage.setItem("user_type", res.user_type);
      localStorage.setItem("user_id", String(res.user_id));
      const destination = DASHBOARD_PATHS[res.user_type] || "/";
      navigate(destination, { replace: true });
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="become-panel">
      <div className="become-panel-header">
        <span className="material-symbols-outlined become-header-icon">storefront</span>
        <h3 className="become-panel-title">Convertirse en Vendedor</h3>
      </div>
      <div className="become-body">
        {msg && (
          <div className={`become-toast become-toast--${msg.type}`}>
            <span className="material-symbols-outlined become-toast-icon">
              {msg.type === "success" ? "check_circle" : "error"}
            </span>
            {msg.text}
          </div>
        )}

        <p className="become-info-text">
          Completa los datos de tu comercio para comenzar a publicar repuestos
          y recibir calificaciones de compradores.
        </p>

        <form className="become-form" onSubmit={handleSubmit}>
          <div className="become-field-col">
            <label className="become-label">
              Nombre del Comercio <span className="become-required">*</span>
            </label>
            <input
              className="become-input"
              name="name"
              placeholder="Ej: Repuestos El Trebol"
              value={form.name}
              onChange={handleChange}
              disabled={saving}
            />
            <span className="become-hint">Nombre comercial o razon social de tu tienda.</span>
          </div>

          <div className="become-field-row">
            <div className="become-field-col">
              <label className="become-label">RIF / Identificacion Fiscal</label>
              <input
                className="become-input"
                name="id_fiscal"
                placeholder="Ej: J-12345678-0"
                value={form.id_fiscal}
                onChange={handleChange}
                disabled={saving}
              />
              <span className="become-hint">Registro de informacion fiscal del comercio.</span>
            </div>
            <div className="become-field-col">
              <label className="become-label">Telefono Comercial</label>
              <input
                className="become-input"
                name="phone"
                placeholder="Ej: 0241-1234567"
                value={form.phone}
                onChange={handleChange}
                disabled={saving}
              />
              <span className="become-hint">Linea telefonica directa del comercio.</span>
            </div>
          </div>

          <div className="become-field-col">
            <label className="become-label">Direccion Fisica</label>
            <input
              className="become-input"
              name="address"
              placeholder="Ej: Av. Intercomunal, Local 12"
              value={form.address}
              onChange={handleChange}
              disabled={saving}
            />
            <span className="become-hint">Ubicacion donde se encuentra tu tienda o deposito.</span>
          </div>

          <div className="become-field-col">
            <label className="become-label">Descripcion del Comercio</label>
            <textarea
              className="become-input become-textarea"
              name="description"
              placeholder="Describe brevemente tu negocio, los productos que ofreces y tu experiencia..."
              value={form.description}
              onChange={handleChange}
              disabled={saving}
              rows={3}
            />
            <span className="become-hint">
              Una descripcion clara ayuda a los compradores a conocer tu comercio.
            </span>
          </div>

          <div className="become-submit-row">
            <button className="become-btn" type="submit" disabled={saving}>
              <span className="material-symbols-outlined">arrow_upward</span>
              {saving ? "Procesando..." : "Convertirse en Vendedor"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BecomeSellerForm;
