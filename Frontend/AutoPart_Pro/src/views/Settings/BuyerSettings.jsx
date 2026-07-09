import { useState, useEffect, useCallback } from "react";
import { get, post } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import BecomeSellerForm from "./BecomeSellerForm";
import "./BuyerSettings.css";

const BuyerSettings = () => {
  const [profile, setProfile] = useState(null);
  const [vehicles, setVehicles] = useState([]);
  const [brands, setBrands] = useState([]);
  const [models, setModels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(null);

  const [profileForm, setProfileForm] = useState({
    name: "", lastname: "", email: "", phone: "", address: "",
  });
  const [pwForm, setPwForm] = useState({
    current_password: "", new_password: "", confirm_password: "",
  });
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);
  const [vehicleForm, setVehicleForm] = useState({
    plate: "", year: "", id_brand: "", id_model: "",
  });

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [settingsRes, brandsRes] = await Promise.all([
        get("buyer_settings", { action: "get_settings" }),
        get("buyer_settings", { action: "get_brands" }),
      ]);
      const p = settingsRes.data.profile;
      setProfile(p);
      setProfileForm({
        name: p.name || "",
        lastname: p.lastname || "",
        email: p.email || "",
        phone: p.phone || "",
        address: p.address || "",
      });
      setVehicles(settingsRes.data.vehicles || []);
      setBrands(brandsRes.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    try {
      await post("buyer_settings", {
        action: "update_profile",
        ...profileForm,
      });
      setMsg({ type: "success", text: "Perfil actualizado correctamente." });
      loadData();
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setMsg(null);
    if (pwForm.new_password !== pwForm.confirm_password) {
      setMsg({ type: "error", text: "Las contraseñas nuevas no coinciden." });
      return;
    }
    if (pwForm.new_password.length < 6) {
      setMsg({ type: "error", text: "La contraseña debe tener al menos 6 caracteres." });
      return;
    }
    setSaving(true);
    try {
      await post("buyer_settings", {
        action: "change_password",
        current_password: pwForm.current_password,
        new_password: pwForm.new_password,
      });
      setMsg({ type: "success", text: "Contraseña actualizada correctamente." });
      setPwForm({ current_password: "", new_password: "", confirm_password: "" });
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const loadModels = async (idBrand) => {
    if (!idBrand) { setModels([]); return; }
    try {
      const res = await get("buyer_settings", { action: "get_models", id_brand: idBrand });
      setModels(res.data || []);
    } catch {
      setModels([]);
    }
  };

  const handleBrandChange = (e) => {
    const idBrand = e.target.value;
    setVehicleForm((prev) => ({ ...prev, id_brand: idBrand, id_model: "" }));
    loadModels(idBrand);
  };

  const handleVehicleSubmit = async (e) => {
    e.preventDefault();
    setMsg(null);
    if (!vehicleForm.plate || !vehicleForm.year || !vehicleForm.id_model) {
      setMsg({ type: "error", text: "Completa todos los campos del vehículo." });
      return;
    }
    setSaving(true);
    try {
      await post("buyer_settings", {
        action: "add_vehicle",
        plate: vehicleForm.plate,
        year: parseInt(vehicleForm.year, 10),
        id_model: parseInt(vehicleForm.id_model, 10),
      });
      setMsg({ type: "success", text: "Vehículo agregado correctamente." });
      setVehicleForm({ plate: "", year: "", id_brand: "", id_model: "" });
      setModels([]);
      loadData();
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteVehicle = async (id) => {
    if (!window.confirm("¿Eliminar este vehículo?")) return;
    setMsg(null);
    try {
      await post("buyer_settings", {
        action: "delete_vehicle",
        id,
      });
      setMsg({ type: "success", text: "Vehículo eliminado." });
      loadData();
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    }
  };

  if (loading) return <LoadingState message="Cargando configuración..." />;
  if (error) return <ErrorState message={error} onRetry={loadData} />;

  return (
    <div className="bs-container">
      {msg && (
        <div className={`bs-toast bs-toast--${msg.type}`}>
          <span className="material-symbols-outlined">
            {msg.type === "success" ? "check_circle" : "error"}
          </span>
          {msg.text}
        </div>
      )}

      <div className="bs-panels" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <div className="bs-panel">
          <div className="bs-panel-header">
            <span className="material-symbols-outlined">person</span>
            <h3>Información Personal</h3>
          </div>
          <form className="bs-form" onSubmit={handleProfileSubmit}>
            <div className="bs-field-row">
              <div className="bs-field-col">
                <label className="bs-label">Nombre</label>
                <input className="bs-input" value={profileForm.name} onChange={(e) => setProfileForm((p) => ({ ...p, name: e.target.value }))} />
                <span className="field-hint">Ingresa tu primer nombre legal.</span>
              </div>
              <div className="bs-field-col">
                <label className="bs-label">Apellido</label>
                <input className="bs-input" value={profileForm.lastname} onChange={(e) => setProfileForm((p) => ({ ...p, lastname: e.target.value }))} />
                <span className="field-hint">Ingresa tus apellidos completos.</span>
              </div>
            </div>
            <div className="bs-field-col">
              <label className="bs-label">Email</label>
              <input className="bs-input" type="email" value={profileForm.email} onChange={(e) => setProfileForm((p) => ({ ...p, email: e.target.value }))} />
              <span className="field-hint">Dirección de correo principal para notificaciones.</span>
            </div>
            <div className="bs-field-row">
              <div className="bs-field-col">
                <label className="bs-label">Teléfono</label>
                <input className="bs-input" value={profileForm.phone} onChange={(e) => setProfileForm((p) => ({ ...p, phone: e.target.value }))} />
                <span className="field-hint">Ej: 0412-1234567.</span>
              </div>
              <div className="bs-field-col">
                <label className="bs-label">CI (Cédula)</label>
                <input className="bs-input" value={profile?.ci || ""} disabled />
                <span className="field-hint">Número de identidad (campo bloqueado).</span>
              </div>
            </div>
            <div className="bs-field-col">
              <label className="bs-label">Dirección</label>
              <textarea className="bs-input bs-textarea" value={profileForm.address} onChange={(e) => setProfileForm((p) => ({ ...p, address: e.target.value }))} />
              <span className="field-hint">Dirección de domicilio para entregas o contacto.</span>
            </div>
            <div className="bs-submit-row">
              <button className="bs-btn bs-btn-primary" disabled={saving}>
                <span className="material-symbols-outlined">save</span>
                {saving ? "Guardando..." : "Guardar Cambios"}
              </button>
            </div>
          </form>
        </div>

        <div className="bs-panel">
          <div className="bs-panel-header">
            <span className="material-symbols-outlined">lock</span>
            <h3>Cambiar Contraseña</h3>
          </div>
          <form className="bs-form" onSubmit={handlePasswordSubmit}>
            <div className="bs-field-col">
              <label className="bs-label">Contraseña Actual</label>
              <div className="input-wrapper password-wrapper">
                <input className="bs-input bs-input--pw" type={showCurrentPw ? "text" : "password"} value={pwForm.current_password} onChange={(e) => setPwForm((p) => ({ ...p, current_password: e.target.value }))} />
                <span className="material-symbols-outlined password-toggle"
                  onMouseDown={() => setShowCurrentPw(true)}
                  onMouseUp={() => setShowCurrentPw(false)}
                  onMouseLeave={() => setShowCurrentPw(false)}
                  onTouchStart={() => setShowCurrentPw(true)}
                  onTouchEnd={() => setShowCurrentPw(false)}
                >
                  {showCurrentPw ? "visibility" : "visibility_off"}
                </span>
              </div>
              <span className="field-hint">Introduce tu contraseña actual para confirmar tu identidad.</span>
            </div>
            <div className="bs-field-row">
              <div className="bs-field-col">
                <label className="bs-label">Nueva Contraseña</label>
                <div className="input-wrapper password-wrapper">
                  <input className="bs-input bs-input--pw" type={showNewPw ? "text" : "password"} value={pwForm.new_password} onChange={(e) => setPwForm((p) => ({ ...p, new_password: e.target.value }))} />
                  <span className="material-symbols-outlined password-toggle"
                    onMouseDown={() => setShowNewPw(true)}
                    onMouseUp={() => setShowNewPw(false)}
                    onMouseLeave={() => setShowNewPw(false)}
                    onTouchStart={() => setShowNewPw(true)}
                    onTouchEnd={() => setShowNewPw(false)}
                  >
                    {showNewPw ? "visibility" : "visibility_off"}
                  </span>
                </div>
                <span className="field-hint">Mínimo 6 caracteres de seguridad.</span>
              </div>
              <div className="bs-field-col">
                <label className="bs-label">Confirmar Nueva Contraseña</label>
                <div className="input-wrapper password-wrapper">
                  <input className="bs-input bs-input--pw" type={showConfirmPw ? "text" : "password"} value={pwForm.confirm_password} onChange={(e) => setPwForm((p) => ({ ...p, confirm_password: e.target.value }))} />
                  <span className="material-symbols-outlined password-toggle"
                    onMouseDown={() => setShowConfirmPw(true)}
                    onMouseUp={() => setShowConfirmPw(false)}
                    onMouseLeave={() => setShowConfirmPw(false)}
                    onTouchStart={() => setShowConfirmPw(true)}
                    onTouchEnd={() => setShowConfirmPw(false)}
                  >
                    {showConfirmPw ? "visibility" : "visibility_off"}
                  </span>
                </div>
                <span className="field-hint">Repite la nueva contraseña exactamente.</span>
              </div>
            </div>
            <div className="bs-submit-row">
              <button className="bs-btn bs-btn-primary" disabled={saving}>
                <span className="material-symbols-outlined">lock_reset</span>
                {saving ? "Guardando..." : "Actualizar Contraseña"}
              </button>
            </div>
          </form>
        </div>

        <div className="bs-panel">
          <div className="bs-panel-header">
            <span className="material-symbols-outlined">directions_car</span>
            <h3>Mis Vehículos</h3>
          </div>
          <div className="bs-form">
            {vehicles.length > 0 ? (
              <div className="bs-vehicle-list">
                {vehicles.map((v) => (
                  <div key={v.id} className="bs-vehicle-item">
                    <div className="bs-vehicle-info">
                      <strong>{v.brand} {v.model}</strong>
                      <span>Placa: {v.plate} · Año: {v.year}</span>
                    </div>
                    <button className="bs-btn bs-btn-danger-sm" onClick={() => handleDeleteVehicle(v.id)}>
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="bs-empty">No tienes vehículos registrados.</p>
            )}

            <h4 className="bs-subtitle">Agregar Vehículo</h4>
            <form onSubmit={handleVehicleSubmit} className="bs-form-inner">
              <div className="bs-field-col">
                <label className="bs-label">Placa</label>
                <input className="bs-input" placeholder="ABC1234" value={vehicleForm.plate} onChange={(e) => setVehicleForm((p) => ({ ...p, plate: e.target.value }))} />
                <span className="field-hint">Identificador de placa vehicular (letras y números).</span>
              </div>
              <div className="bs-field-row">
                <div className="bs-field-col">
                  <label className="bs-label">Año</label>
                  <input className="bs-input" type="number" min="1990" max="2030" placeholder="2024" value={vehicleForm.year} onChange={(e) => setVehicleForm((p) => ({ ...p, year: e.target.value }))} />
                  <span className="field-hint">Rango permitido: 1990 - 2030.</span>
                </div>
                <div className="bs-field-col">
                  <label className="bs-label">Marca</label>
                  <select className="bs-input" value={vehicleForm.id_brand} onChange={handleBrandChange}>
                    <option value="">Seleccionar</option>
                    {brands.map((b) => (
                      <option key={b.id} value={b.id}>{b.name}</option>
                    ))}
                  </select>
                  <span className="field-hint">Fabricante del vehículo.</span>
                </div>
              </div>
              <div className="bs-field-col">
                <label className="bs-label">Modelo</label>
                <select className="bs-input" value={vehicleForm.id_model} onChange={(e) => setVehicleForm((p) => ({ ...p, id_model: e.target.value }))} disabled={!vehicleForm.id_brand}>
                  <option value="">Seleccionar</option>
                  {models.map((m) => (
                    <option key={m.id} value={m.id}>{m.name}</option>
                  ))}
                </select>
                <span className="field-hint">Modelo asociado a la marca seleccionada.</span>
              </div>
              <div className="bs-submit-row">
                <button className="bs-btn bs-btn-primary" disabled={saving}>
                  <span className="material-symbols-outlined">add</span>
                  {saving ? "Guardando..." : "Agregar Vehículo"}
                </button>
              </div>
            </form>
          </div>
        </div>

        <BecomeSellerForm />
      </div>
    </div>
  );
};

export default BuyerSettings;
