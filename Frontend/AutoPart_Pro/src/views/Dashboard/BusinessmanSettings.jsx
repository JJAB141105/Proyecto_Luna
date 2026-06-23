  import { useState, useEffect, useCallback } from "react";
import { get, post } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import "../Settings/BuyerSettings.css";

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
    <div className="bs-page">
      <h2 className="bs-title" style={{ marginTop: -12 }}>Account Settings</h2>

      {msg && (
        <div className={`bs-toast bs-toast--${msg.type}`} style={{ marginTop: 0 }}>
          <span className="material-symbols-outlined">
            {msg.type === "success" ? "check_circle" : "error"}
          </span>
          {msg.text}
        </div>
      )}

      <div className="bs-grid">
        <div className="bs-card">
          <h2 className="bs-card-title">
            <span className="material-symbols-outlined">person</span>
            Personal Information
          </h2>
          <form className="bs-form" onSubmit={handleProfileSubmit}>
            <div className="bs-field-row">
              <div className="bs-field">
                <label className="bs-label">Name</label>
                <input
                  className="bs-input"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm((p) => ({ ...p, name: e.target.value }))}
                />
              </div>
              <div className="bs-field">
                <label className="bs-label">Lastname</label>
                <input
                  className="bs-input"
                  value={profileForm.lastname}
                  onChange={(e) => setProfileForm((p) => ({ ...p, lastname: e.target.value }))}
                />
              </div>
            </div>
            <div className="bs-field">
              <label className="bs-label">Email</label>
              <input
                className="bs-input"
                type="email"
                value={profileForm.email}
                onChange={(e) => setProfileForm((p) => ({ ...p, email: e.target.value }))}
              />
            </div>
            <div className="bs-field-row">
              <div className="bs-field">
                <label className="bs-label">Phone</label>
                <input
                  className="bs-input"
                  value={profileForm.phone}
                  onChange={(e) => setProfileForm((p) => ({ ...p, phone: e.target.value }))}
                />
              </div>
              <div className="bs-field">
                <label className="bs-label">CI</label>
                <input className="bs-input" value={profile?.ci || ""} disabled />
              </div>
            </div>
            <div className="bs-field">
              <label className="bs-label">Address</label>
              <textarea
                className="bs-input bs-textarea"
                value={profileForm.address}
                onChange={(e) => setProfileForm((p) => ({ ...p, address: e.target.value }))}
              />
            </div>
            <button className="bs-btn bs-btn-primary" disabled={saving}>
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </div>

        <div className="bs-card">
          <h2 className="bs-card-title">
            <span className="material-symbols-outlined">store</span>
            Business / Trade Information
          </h2>
          <form className="bs-form" onSubmit={handleTradeSubmit}>
            <div className="bs-field">
              <label className="bs-label">Business Name</label>
              <input
                className="bs-input"
                value={tradeForm.trade_name}
                onChange={(e) => setTradeForm((t) => ({ ...t, trade_name: e.target.value }))}
              />
            </div>
            <div className="bs-field">
              <label className="bs-label">Business Address</label>
              <input
                className="bs-input"
                value={tradeForm.trade_address}
                onChange={(e) => setTradeForm((t) => ({ ...t, trade_address: e.target.value }))}
              />
            </div>
            <div className="bs-field">
              <label className="bs-label">Tax ID (RIF/J)</label>
              <input
                className="bs-input"
                value={tradeForm.id_fiscal}
                onChange={(e) => setTradeForm((t) => ({ ...t, id_fiscal: e.target.value }))}
              />
            </div>
            <button className="bs-btn bs-btn-primary" disabled={saving}>
              {saving ? "Saving..." : "Update Business Info"}
            </button>
          </form>
        </div>

        <div className="bs-card">
          <h2 className="bs-card-title">
            <span className="material-symbols-outlined">lock</span>
            Change Password
          </h2>
          <form className="bs-form" onSubmit={handlePasswordSubmit}>
            <div className="bs-field">
              <label className="bs-label">Current Password</label>
              <input
                className="bs-input"
                type="password"
                value={pwForm.current_password}
                onChange={(e) => setPwForm((p) => ({ ...p, current_password: e.target.value }))}
              />
            </div>
            <div className="bs-field-row">
              <div className="bs-field">
                <label className="bs-label">New Password</label>
                <input
                  className="bs-input"
                  type="password"
                  value={pwForm.new_password}
                  onChange={(e) => setPwForm((p) => ({ ...p, new_password: e.target.value }))}
                />
              </div>
              <div className="bs-field">
                <label className="bs-label">Confirm</label>
                <input
                  className="bs-input"
                  type="password"
                  value={pwForm.confirm_password}
                  onChange={(e) => setPwForm((p) => ({ ...p, confirm_password: e.target.value }))}
                />
              </div>
            </div>
            <button className="bs-btn bs-btn-primary" disabled={saving}>
              {saving ? "Saving..." : "Update Password"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BusinessmanSettings;
