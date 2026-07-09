import { useState, useEffect, useCallback } from "react";
import { get, post } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import "./AdminSettings.css";

const AdminSettings = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(null);
  const [profile, setProfile] = useState(null);
  const [profileForm, setProfileForm] = useState({
    name: "", lastname: "", email: "", phone: "", address: "",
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
      const res = await get("admin_settings", { action: "get_settings" });
      const p = res.data;
      setProfile(p);
      setProfileForm({
        name: p.name || "",
        lastname: p.lastname || "",
        email: p.email || "",
        phone: p.phone || "",
        address: p.address || "",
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
      await post("admin_settings", {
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
      await post("admin_settings", {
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
    <div className="as-container">
      {msg && (
        <div className={`as-toast as-toast--${msg.type}`}>
          <span className="material-symbols-outlined">
            {msg.type === "success" ? "check_circle" : "error"}
          </span>
          {msg.text}
        </div>
      )}

      <div className="as-panels">
        <div className="as-panel">
          <div className="as-panel-header">
            <span className="material-symbols-outlined">person</span>
            <h3>Perfil</h3>
          </div>
          <form onSubmit={handleProfileSubmit} className="as-form">
            <div className="as-field-row">
              <div className="as-field-col">
                <label className="as-label">Nombre</label>
                <input
                  className="as-input"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm((p) => ({ ...p, name: e.target.value }))}
                />
                <span className="field-hint">Ingresa tu primer nombre legal.</span>
              </div>
              <div className="as-field-col">
                <label className="as-label">Apellido</label>
                <input
                  className="as-input"
                  value={profileForm.lastname}
                  onChange={(e) => setProfileForm((p) => ({ ...p, lastname: e.target.value }))}
                />
                <span className="field-hint">Ingresa tus apellidos completos.</span>
              </div>
            </div>
            <div className="as-field-row">
              <div className="as-field-col">
                <label className="as-label">Correo Electrónico</label>
                <input
                  className="as-input"
                  type="email"
                  value={profileForm.email}
                  onChange={(e) => setProfileForm((p) => ({ ...p, email: e.target.value }))}
                />
                <span className="field-hint">Dirección de correo principal para administración.</span>
              </div>
              <div className="as-field-col">
                <label className="as-label">Teléfono</label>
                <input
                  className="as-input"
                  value={profileForm.phone}
                  onChange={(e) => setProfileForm((p) => ({ ...p, phone: e.target.value }))}
                />
                <span className="field-hint">Ej: 0412-1234567.</span>
              </div>
            </div>
            <div className="as-field-vert">
              <label className="as-label">Cédula / RIF</label>
              <input className="as-input" value={profile?.ci || ""} disabled />
              <span className="field-hint">Documento de identidad nacional (campo bloqueado).</span>
            </div>
            <div className="as-field-vert">
              <label className="as-label">Dirección</label>
              <textarea
                className="as-textarea"
                value={profileForm.address}
                onChange={(e) => setProfileForm((p) => ({ ...p, address: e.target.value }))}
              />
              <span className="field-hint">Dirección residencial o de oficina del administrador.</span>
            </div>
            <div className="as-submit-row">
              <button type="submit" className="as-btn" disabled={saving}>
                <span className="material-symbols-outlined">save</span>
                {saving ? "Guardando..." : "Guardar Cambios"}
              </button>
            </div>
          </form>
        </div>

        <div className="as-panel">
          <div className="as-panel-header">
            <span className="material-symbols-outlined">lock</span>
            <h3>Cambiar Contraseña</h3>
          </div>
          <form onSubmit={handlePasswordSubmit} className="as-form">
            <div className="as-field-vert">
              <label className="as-label">Contraseña Actual</label>
              <div className="input-wrapper password-wrapper">
                <input
                  className="as-input as-input--pw"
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
            <div className="as-field-row">
              <div className="as-field-col">
                <label className="as-label">Nueva Contraseña</label>
                <div className="input-wrapper password-wrapper">
                  <input
                    className="as-input as-input--pw"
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
              <div className="as-field-col">
                <label className="as-label">Confirmar Nueva Contraseña</label>
                <div className="input-wrapper password-wrapper">
                  <input
                    className="as-input as-input--pw"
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
            <div className="as-submit-row">
              <button type="submit" className="as-btn" disabled={saving}>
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

export default AdminSettings;
