import { useState, useEffect, useCallback } from "react";
import { get, post } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import "./Dashboard.css";

const BusinessmanSettings = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(null);
  const [profile, setProfile] = useState(null);
  const [profileForm, setProfileForm] = useState({
    name: "", lastname: "", email: "", phone: "", address: "",
  });
  const [tradeForm, setTradeForm] = useState({
    trade_name: "", trade_address: "", id_fiscal: "",
  });
  const [pwForm, setPwForm] = useState({
    current_password: "", new_password: "", confirm_password: "",
  });
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [showConfirmPw, setShowConfirmPw] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await get("businessman_settings", { action: "get_settings" });
      const p = res.data;
      setProfile(p);
      setProfileForm({
        name: p.name || "",
        lastname: p.lastname || "",
        email: p.email || "",
        phone: p.phone || "",
        address: p.address || "",
      });
      setTradeForm({
        trade_name: p.trade_name || "",
        trade_address: p.trade_address || "",
        id_fiscal: p.id_fiscal || "",
      });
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
      await post("businessman_settings", {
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

  const handleTradeSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    try {
      await post("businessman_settings", {
        action: "update_trade",
        ...tradeForm,
      });
      setMsg({ type: "success", text: "Información del comercio actualizada correctamente." });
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
      await post("businessman_settings", {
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

  if (loading) return <LoadingState message="Cargando configuración..." />;
  if (error) return <ErrorState message={error} onRetry={loadData} />;

  return (
    <div className="bms-container">
      {msg && (
        <div className={`ds-toast ds-toast--${msg.type}`}>
          <span className="material-symbols-outlined">
            {msg.type === "success" ? "check_circle" : "error"}
          </span>
          {msg.text}
        </div>
      )}

      <div className="bms-panels">

        <div className="bms-panel">
          <div className="bms-panel-header">
            <span className="material-symbols-outlined">person</span>
            <h3>Perfil</h3>
          </div>
          <form onSubmit={handleProfileSubmit} className="bms-form">
            <div className="bms-field-row">
              <div className="bms-field-col">
                <label className="bms-label">Nombre</label>
                <input
                  className="bms-input"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm((p) => ({ ...p, name: e.target.value }))}
                />
                <span className="field-hint">Ingresa tu primer nombre legal.</span>
              </div>
              <div className="bs-field-col">
                <label className="bms-label">Apellido</label>
                <input
                  className="bms-input"
                  value={profileForm.lastname}
                  onChange={(e) => setProfileForm((p) => ({ ...p, lastname: e.target.value }))}
                />
                <span className="field-hint">Ingresa tus apellidos completos.</span>
              </div>
            </div>
            <div className="bms-field-row">
              <div className="bms-field-col">
                <label className="bms-label">Correo Electrónico</label>
                <input
                  className="bms-input"
                  type="email"
                  value={profileForm.email}
                  onChange={(e) => setProfileForm((p) => ({ ...p, email: e.target.value }))}
                />
                <span className="field-hint">Dirección de correo principal para notificaciones.</span>
              </div>
              <div className="bms-field-col">
                <label className="bms-label">Teléfono</label>
                <input
                  className="bms-input"
                  value={profileForm.phone}
                  onChange={(e) => setProfileForm((p) => ({ ...p, phone: e.target.value }))}
                />
                <span className="field-hint">Ej: 0412-1234567.</span>
              </div>
            </div>
            <div className="bms-field-vert">
              <label className="bms-label">Cédula / RIF</label>
              <input className="bms-input" value={profile?.ci || ""} disabled />
              <span className="field-hint">Documento de identidad (campo bloqueado).</span>
            </div>
            <div className="bms-field-vert">
              <label className="bms-label">Dirección</label>
              <textarea
                className="bms-textarea"
                value={profileForm.address}
                onChange={(e) => setProfileForm((p) => ({ ...p, address: e.target.value }))}
              />
              <span className="field-hint">Dirección de habitación o residencia del vendedor.</span>
            </div>
            <div className="bms-submit-row">
              <button type="submit" className="bms-btn" disabled={saving}>
                <span className="material-symbols-outlined">save</span>
                {saving ? "Guardando..." : "Guardar Cambios"}
              </button>
            </div>
          </form>
        </div>

        <div className="bms-panel">
          <div className="bms-panel-header">
            <span className="material-symbols-outlined">store</span>
            <h3>Comercio</h3>
          </div>
          <form onSubmit={handleTradeSubmit} className="bms-form">
            <div className="bms-field-row">
              <div className="bms-field-col">
                <label className="bms-label">Nombre del Comercio</label>
                <input
                  className="bms-input"
                  value={tradeForm.trade_name}
                  onChange={(e) => setTradeForm((t) => ({ ...t, trade_name: e.target.value }))}
                />
                <span className="field-hint">Nombre comercial de la tienda o local físico.</span>
              </div>
              <div className="bms-field-col">
                <label className="bms-label">RIF / J</label>
                <input
                  className="bms-input"
                  value={tradeForm.id_fiscal}
                  onChange={(e) => setTradeForm((t) => ({ ...t, id_fiscal: e.target.value }))}
                />
                <span className="field-hint">Registro de Información Fiscal (ej. J-12345678-0).</span>
              </div>
            </div>
            <div className="bms-field-vert">
              <label className="bms-label">Dirección del Comercio</label>
              <input
                className="bms-input"
                value={tradeForm.trade_address}
                onChange={(e) => setTradeForm((t) => ({ ...t, trade_address: e.target.value }))}
              />
              <span className="field-hint">Ubicación exacta para que los compradores puedan retirar sus pedidos.</span>
            </div>
            <div className="bms-submit-row">
              <button type="submit" className="bms-btn" disabled={saving}>
                <span className="material-symbols-outlined">save</span>
                {saving ? "Guardando..." : "Actualizar Comercio"}
              </button>
            </div>
          </form>
        </div>

        <div className="bms-panel">
          <div className="bms-panel-header">
            <span className="material-symbols-outlined">lock</span>
            <h3>Cambiar Contraseña</h3>
          </div>
          <form onSubmit={handlePasswordSubmit} className="bms-form">
            <div className="bms-field-vert">
              <label className="bms-label">Contraseña Actual</label>
              <div className="input-wrapper password-wrapper">
                <input
                  className="bms-input bms-input--pw"
                  type={showCurrentPw ? "text" : "password"}
                  value={pwForm.current_password}
                  onChange={(e) => setPwForm((p) => ({ ...p, current_password: e.target.value }))}
                />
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
            <div className="bms-field-row">
              <div className="bms-field-col">
                <label className="bms-label">Nueva Contraseña</label>
                <div className="input-wrapper password-wrapper">
                  <input
                    className="bms-input bms-input--pw"
                    type={showNewPw ? "text" : "password"}
                    value={pwForm.new_password}
                    onChange={(e) => setPwForm((p) => ({ ...p, new_password: e.target.value }))}
                  />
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
              <div className="bms-field-col">
                <label className="bms-label">Confirmar Nueva Contraseña</label>
                <div className="input-wrapper password-wrapper">
                  <input
                    className="bms-input bms-input--pw"
                    type={showConfirmPw ? "text" : "password"}
                    value={pwForm.confirm_password}
                    onChange={(e) => setPwForm((p) => ({ ...p, confirm_password: e.target.value }))}
                  />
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
            <div className="bms-submit-row">
              <button type="submit" className="bms-btn" disabled={saving}>
                <span className="material-symbols-outlined">lock_reset</span>
                {saving ? "Guardando..." : "Actualizar Contraseña"}
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
};

export default BusinessmanSettings;
