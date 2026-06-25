import { useState, useEffect, useCallback } from "react";
import { get, post } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import "./Dashboard.css";

const panel = {
  background: "#ffffff",
  borderRadius: 8,
  border: "1px solid #e5eeff",
  padding: 16,
  boxShadow: "0 4px 20px rgba(0,0,0,0.03)",
};
const panelHeader = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  marginBottom: 0,
};
const panelTitle = {
  fontSize: 22,
  fontWeight: 600,
  color: "#0b1c30",
  lineHeight: 1.3,
};
const form = {
  display: "flex",
  flexDirection: "column",
  gap: 10,
};
const fieldRow = {
  display: "flex",
  gap: 8,
  flexWrap: "wrap",
};
const fieldCol = {
  flex: "1 1 200px",
  display: "flex",
  flexDirection: "column",
  gap: 1,
};
const fieldVert = {
  display: "flex",
  flexDirection: "column",
  gap: 1,
};
const label = {
  display: "block",
  fontSize: 14,
  fontWeight: 500,
  marginBottom: 2,
  color: "#45464d",
};
const input = {
  width: "100%",
  padding: "6px 10px",
  border: "1px solid #d1d5db",
  borderRadius: 6,
  fontSize: 14,
  fontFamily: "inherit",
  outline: "none",
  boxSizing: "border-box",
};
const textarea = { ...input, minHeight: 56, resize: "vertical" };
const btn = {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  padding: "8px 16px",
  background: "#fd651e",
  border: "none",
  borderRadius: 6,
  color: "#ffffff",
  fontSize: 14,
  fontWeight: 600,
  cursor: "pointer",
  fontFamily: "inherit",
};

const BusinessmanSettings = () => {
  const userId = localStorage.getItem("user_id");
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

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await get("businessman_settings", { action: "get_settings", user_id: userId });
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
  }, [userId]);

  useEffect(() => { loadData(); }, [loadData]);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    try {
      await post("businessman_settings", {
        action: "update_profile",
        user_id: userId,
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
        user_id: userId,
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
        user_id: userId,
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
    <>
      {msg && (
        <div style={{
          display: "flex", alignItems: "center", gap: 8,
          padding: "12px 16px", borderRadius: 6, marginBottom: 16, fontWeight: 500,
          background: msg.type === "success" ? "#f0fdf4" : "#fef2f2",
          color: msg.type === "success" ? "#166534" : "#991b1b",
          border: `1px solid ${msg.type === "success" ? "#bbf7d0" : "#fecaca"}`,
        }}>
          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>
            {msg.type === "success" ? "check_circle" : "error"}
          </span>
          {msg.text}
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>

        <div style={panel}>
          <div style={panelHeader}>
            <span className="material-symbols-outlined" style={{ fontSize: 22, color: "#a73a00" }}>person</span>
            <h3 style={panelTitle}>Perfil</h3>
          </div>
          <form onSubmit={handleProfileSubmit} style={form}>
            <div style={fieldRow}>
              <div style={fieldCol}>
                <label style={label}>Nombre</label>
                <input style={input} value={profileForm.name} onChange={(e) => setProfileForm((p) => ({ ...p, name: e.target.value }))} />
              </div>
              <div style={fieldCol}>
                <label style={label}>Apellido</label>
                <input style={input} value={profileForm.lastname} onChange={(e) => setProfileForm((p) => ({ ...p, lastname: e.target.value }))} />
              </div>
            </div>
            <div style={fieldRow}>
              <div style={fieldCol}>
                <label style={label}>Correo Electrónico</label>
                <input style={input} type="email" value={profileForm.email} onChange={(e) => setProfileForm((p) => ({ ...p, email: e.target.value }))} />
              </div>
              <div style={fieldCol}>
                <label style={label}>Teléfono</label>
                <input style={input} value={profileForm.phone} onChange={(e) => setProfileForm((p) => ({ ...p, phone: e.target.value }))} />
              </div>
            </div>
            <div style={fieldRow}>
              <div style={fieldCol}>
                <label style={label}>Dirección</label>
                <textarea style={textarea} value={profileForm.address} onChange={(e) => setProfileForm((p) => ({ ...p, address: e.target.value }))} />
              </div>
              <div style={fieldCol}>
                <label style={label}>Cédula / RIF</label>
                <input style={input} value={profile?.ci || ""} disabled />
              </div>
            </div>
            <div style={{ marginTop: 4 }}>
              <button type="submit" style={btn} disabled={saving}>
                <span className="material-symbols-outlined" style={{ fontSize: 18 }}>save</span>
                {saving ? "Guardando..." : "Guardar Cambios"}
              </button>
            </div>
          </form>
        </div>

        <div style={panel}>
          <div style={panelHeader}>
            <span className="material-symbols-outlined" style={{ fontSize: 22, color: "#a73a00" }}>store</span>
            <h3 style={panelTitle}>Comercio</h3>
          </div>
          <form onSubmit={handleTradeSubmit} style={form}>
            <div style={fieldRow}>
              <div style={fieldCol}>
                <label style={label}>Nombre del Comercio</label>
                <input style={input} value={tradeForm.trade_name} onChange={(e) => setTradeForm((t) => ({ ...t, trade_name: e.target.value }))} />
              </div>
              <div style={fieldCol}>
                <label style={label}>RIF / J</label>
                <input style={input} value={tradeForm.id_fiscal} onChange={(e) => setTradeForm((t) => ({ ...t, id_fiscal: e.target.value }))} />
              </div>
            </div>
            <div style={fieldVert}>
              <label style={label}>Dirección del Comercio</label>
              <input style={input} value={tradeForm.trade_address} onChange={(e) => setTradeForm((t) => ({ ...t, trade_address: e.target.value }))} />
            </div>
            <div style={{ marginTop: 4 }}>
              <button type="submit" style={btn} disabled={saving}>
                <span className="material-symbols-outlined" style={{ fontSize: 18 }}>save</span>
                {saving ? "Guardando..." : "Actualizar Comercio"}
              </button>
            </div>
          </form>
        </div>

        <div style={panel}>
          <div style={panelHeader}>
            <span className="material-symbols-outlined" style={{ fontSize: 22, color: "#a73a00" }}>lock</span>
            <h3 style={panelTitle}>Cambiar Contraseña</h3>
          </div>
          <form onSubmit={handlePasswordSubmit} style={form}>
            <div style={fieldRow}>
              <div style={fieldCol}>
                <label style={label}>Contraseña Actual</label>
                <input style={input} type="password" value={pwForm.current_password} onChange={(e) => setPwForm((p) => ({ ...p, current_password: e.target.value }))} />
              </div>
              <div style={fieldCol}>
                <label style={label}>Nueva Contraseña</label>
                <input style={input} type="password" value={pwForm.new_password} onChange={(e) => setPwForm((p) => ({ ...p, new_password: e.target.value }))} />
              </div>
            </div>
            <div style={fieldVert}>
              <label style={label}>Confirmar</label>
              <input style={input} type="password" value={pwForm.confirm_password} onChange={(e) => setPwForm((p) => ({ ...p, confirm_password: e.target.value }))} />
            </div>
            <div style={{ marginTop: 4 }}>
              <button type="submit" style={btn} disabled={saving}>
                <span className="material-symbols-outlined" style={{ fontSize: 18 }}>lock_reset</span>
                {saving ? "Guardando..." : "Actualizar Contraseña"}
              </button>
            </div>
          </form>
        </div>

      </div>
    </>
  );
};

export default BusinessmanSettings;
