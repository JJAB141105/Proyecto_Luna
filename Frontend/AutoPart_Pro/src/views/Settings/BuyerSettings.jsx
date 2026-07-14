import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { get, post, clearTokens } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import "./BuyerSettings.css";

const BuyerSettings = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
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

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await get("buyer_settings", { action: "get_settings" });
      const p = res.data.profile;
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

  const handleDeleteAccount = async (e) => {
    e.preventDefault();
    setDeleteError(null);
    if (!deletePassword) {
      setDeleteError("Ingresa tu contraseña para confirmar.");
      return;
    }
    setDeleting(true);
    try {
      await post("delete_account", { password: deletePassword });
      clearTokens();
      navigate("/", { replace: true });
    } catch (err) {
      setDeleteError(err.message);
    } finally {
      setDeleting(false);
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

      <div className="bs-panels">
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

        <div className="bs-panel bs-panel--danger">
          <div className="bs-panel-header">
            <span className="material-symbols-outlined">delete_forever</span>
            <h3>Eliminar Cuenta</h3>
          </div>
          <div className="bs-form">
            <p className="bs-delete-warning">
              Esta acción es irreversible. Se eliminarán todos tus datos personales,
              vehículos registrados, calificaciones y comentarios.
            </p>
            <button className="bs-btn bs-btn-danger" onClick={() => setShowDeleteModal(true)}>
              <span className="material-symbols-outlined">delete_forever</span>
              Eliminar mi cuenta
            </button>
          </div>
        </div>
      </div>

      {showDeleteModal && (
        <div className="bs-modal-overlay" onClick={() => { if (!deleting) { setShowDeleteModal(false); setDeleteError(null); setDeletePassword(""); } }}>
          <div className="bs-modal" onClick={(e) => e.stopPropagation()}>
            <div className="bs-modal-header">
              <span className="material-symbols-outlined">warning</span>
              <h3>Confirmar eliminación</h3>
            </div>
            <form className="bs-modal-body" onSubmit={handleDeleteAccount}>
              <p className="bs-delete-warning">
                Para confirmar la eliminación definitiva de tu cuenta, ingresa tu contraseña actual.
              </p>
              {deleteError && (
                <div className="bs-toast bs-toast--error">
                  <span className="material-symbols-outlined">error</span>
                  {deleteError}
                </div>
              )}
              <div className="bs-field-col">
                <label className="bs-label">Contraseña</label>
                <input className="bs-input" type="password" value={deletePassword} onChange={(e) => setDeletePassword(e.target.value)} disabled={deleting} autoFocus />
              </div>
              <div className="bs-modal-actions">
                <button type="button" className="bs-btn bs-btn-cancel" onClick={() => { setShowDeleteModal(false); setDeleteError(null); setDeletePassword(""); }} disabled={deleting}>
                  Cancelar
                </button>
                <button type="submit" className="bs-btn bs-btn-danger" disabled={deleting}>
                  {deleting ? "Eliminando..." : "Eliminar cuenta"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BuyerSettings;
