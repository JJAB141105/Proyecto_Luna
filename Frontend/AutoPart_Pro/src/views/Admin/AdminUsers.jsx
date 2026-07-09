import { useState, useEffect, useCallback } from "react";
import { get, post } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import Pagination from "../../components/Pagination/Pagination";
import "./AdminUsers.css";

const INIT_FORM = { name: "", lastname: "", email: "", password: "", phone: "", address: "", ci: "", role: "buyer", id_trade: "", new_trade_name: "", new_trade_address: "", new_trade_id_fiscal: "", new_trade_phone: "" };
const PAGE_SIZE = 10;

const PasswordInput = ({ value, onChange, placeholder, required, showPassword, setShowPassword }) => (
  <div className="input-wrapper password-wrapper">
    <input className="adu-input adu-input--pw" type={showPassword ? "text" : "password"} value={value} onChange={onChange} placeholder={placeholder} required={required} />
    <span className="material-symbols-outlined password-toggle"
      onMouseDown={() => setShowPassword(true)}
      onMouseUp={() => setShowPassword(false)}
      onMouseLeave={() => setShowPassword(false)}
      onTouchStart={() => setShowPassword(true)}
      onTouchEnd={() => setShowPassword(false)}
    >
      {showPassword ? "visibility" : "visibility_off"}
    </span>
  </div>
);

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [trades, setTrades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [msg, setMsg] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(INIT_FORM);
  const [saving, setSaving] = useState(false);
  const [page, setPage] = useState(1);
  const [upgradeTarget, setUpgradeTarget] = useState(null);
  const [upgradeForm, setUpgradeForm] = useState({ mode: "existing", id_trade: "", new_trade_name: "", new_trade_address: "", new_trade_id_fiscal: "", new_trade_phone: "" });
  const [upgradeSaving, setUpgradeSaving] = useState(false);
  const [showPwCreate, setShowPwCreate] = useState(false);
  const [showPwEdit, setShowPwEdit] = useState(false);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await get("admin_users", { action: "list" });
      setUsers(res.data || []);
      setPage(1);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadTrades = useCallback(async () => {
    try {
      const res = await get("admin_trades", { action: "list" });
      setTrades(res.data || []);
    } catch {
    }
  }, []);

  useEffect(() => { loadUsers(); loadTrades(); }, [loadUsers, loadTrades]);

  const openCreate = () => {
    setEditing(null);
    setForm(INIT_FORM);
    setShowForm(true);
    setMsg(null);
  };

  const openEdit = (user) => {
    setEditing(user);
    setForm({
      name: user.name || "",
      lastname: user.lastname || "",
      email: user.email || "",
      password: "",
      phone: user.phone || "",
      address: user.address || "",
      ci: user.ci || "",
      role: user.role || "buyer",
      id_trade: "",
      new_trade_name: "",
      new_trade_address: "",
      new_trade_id_fiscal: "",
      new_trade_phone: "",
    });
    setShowForm(true);
    setMsg(null);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    try {
      if (editing) {
        const payload = { action: "update", id: editing.id };
        for (const k of ["name", "lastname", "email", "phone", "address", "ci"]) {
          if (form[k] !== editing[k]) payload[k] = form[k];
        }
        if (form.password) payload.password = form.password;
        await post("admin_users", payload);
        setMsg({ type: "success", text: "Usuario actualizado correctamente." });
      } else {
        const payload = {
          action: "create",
          name: form.name,
          lastname: form.lastname,
          email: form.email,
          password: form.password,
          phone: form.phone,
          address: form.address,
          ci: form.ci,
          role: form.role,
        };
        if (form.role === "businessman") {
          if (form.id_trade) {
            payload.id_trade = Number(form.id_trade);
          } else {
            payload.new_trade_name = form.new_trade_name;
            payload.new_trade_address = form.new_trade_address;
            payload.new_trade_id_fiscal = form.new_trade_id_fiscal;
            payload.new_trade_phone = form.new_trade_phone;
          }
        }
        await post("admin_users", payload);
        setMsg({ type: "success", text: "Usuario creado correctamente." });
      }
      setShowForm(false);
      loadUsers();
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar este usuario?")) return;
    setMsg(null);
    try {
      await post("admin_users", { action: "delete", id });
      setMsg({ type: "success", text: "Usuario eliminado correctamente." });
      loadUsers();
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    }
  };

  const openUpgrade = (user) => {
    setUpgradeTarget(user);
    setUpgradeForm({ mode: "existing", id_trade: "", new_trade_name: "", new_trade_address: "", new_trade_id_fiscal: "", new_trade_phone: "" });
    loadTrades();
  };

  const handleUpgrade = async (e) => {
    e.preventDefault();
    setUpgradeSaving(true);
    setMsg(null);
    try {
      const payload = {
        action: "upgrade_to_seller",
        id_buyer: upgradeTarget.id,
      };
      if (upgradeForm.mode === "existing" && upgradeForm.id_trade) {
        payload.id_trade = Number(upgradeForm.id_trade);
      } else {
        payload.new_trade_name = upgradeForm.new_trade_name;
        payload.new_trade_address = upgradeForm.new_trade_address;
        payload.new_trade_id_fiscal = upgradeForm.new_trade_id_fiscal;
        payload.new_trade_phone = upgradeForm.new_trade_phone;
      }
      await post("admin_users", payload);
      setMsg({ type: "success", text: "Usuario ascendido a vendedor correctamente." });
      setUpgradeTarget(null);
      loadUsers();
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    } finally {
      setUpgradeSaving(false);
    }
  };

  if (loading) return <LoadingState message="Cargando usuarios..." />;
  if (error) return <ErrorState message={error} onRetry={loadUsers} />;

  return (
    <div className="adu-page">
      {msg && (
        <div className={`adu-toast adu-toast--${msg.type}`}>
          <span className="material-symbols-outlined">
            {msg.type === "success" ? "check_circle" : "error"}
          </span>
          {msg.text}
        </div>
      )}

      <div className="adu-header">
        <div className="adu-header-left">
          <h2 className="adu-title">Usuarios</h2>
          <p className="adu-count">{users.length} usuario{users.length !== 1 ? "s" : ""}</p>
        </div>
        <button className="adu-btn adu-btn-primary" onClick={openCreate}>
          <span className="material-symbols-outlined">add</span>
          Agregar Usuario
        </button>
      </div>

      {showForm && (
        <div className="adu-modal-overlay" onClick={() => setShowForm(false)}>
          <div className="adu-modal" onClick={(e) => e.stopPropagation()}>
            <div className="adu-modal-header">
              <h3>{editing ? "Editar Usuario" : "Nuevo Usuario"}</h3>
              <button className="adu-modal-close" onClick={() => setShowForm(false)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form className="adu-form" onSubmit={handleSave}>
              <div className="adu-row">
                <div className="adu-field">
                  <label className="adu-label">Nombre *</label>
                  <input className="adu-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div className="adu-field">
                  <label className="adu-label">Apellido *</label>
                  <input className="adu-input" value={form.lastname} onChange={(e) => setForm({ ...form, lastname: e.target.value })} required />
                </div>
              </div>
              <div className="adu-field">
                <label className="adu-label">Email *</label>
                <input className="adu-input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              </div>

                  {!editing && (
                <>
                  <div className="adu-field">
                    <label className="adu-label">Contraseña *</label>
                    <PasswordInput value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required showPassword={showPwCreate} setShowPassword={setShowPwCreate} />
                  </div>
                  <div className="adu-field">
                    <label className="adu-label">Rol</label>
                    <select className="adu-input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                      <option value="buyer">Comprador</option>
                      <option value="businessman">Vendedor</option>
                    </select>
                  </div>
                  {form.role === "businessman" && (
                    <div className="adu-trade-section">
                      <div className="adu-field">
                        <label className="adu-label">Vincular a comercio existente</label>
                        <select className="adu-input" value={form.id_trade} onChange={(e) => setForm({ ...form, id_trade: e.target.value })}>
                          <option value="">-- Seleccionar comercio --</option>
                          {trades.map((t) => (
                            <option key={t.id} value={t.id}>{t.name}</option>
                          ))}
                        </select>
                      </div>
                      <div className="adu-separator"><span>o crear nuevo</span></div>
                      <div className="adu-row">
                        <div className="adu-field">
                          <label className="adu-label">Nuevo comercio - Nombre</label>
                          <input className="adu-input" placeholder="Nombre del comercio" value={form.new_trade_name} onChange={(e) => setForm({ ...form, new_trade_name: e.target.value })} />
                        </div>
                        <div className="adu-field">
                          <label className="adu-label">Dirección</label>
                          <input className="adu-input" placeholder="Dirección" value={form.new_trade_address} onChange={(e) => setForm({ ...form, new_trade_address: e.target.value })} />
                        </div>
                      </div>
                      <div className="adu-row">
                        <div className="adu-field">
                          <label className="adu-label">RIF</label>
                          <input className="adu-input" placeholder="RIF" value={form.new_trade_id_fiscal} onChange={(e) => setForm({ ...form, new_trade_id_fiscal: e.target.value })} />
                        </div>
                        <div className="adu-field">
                          <label className="adu-label">Teléfono</label>
                          <input className="adu-input" placeholder="Teléfono" value={form.new_trade_phone} onChange={(e) => setForm({ ...form, new_trade_phone: e.target.value })} />
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
              {editing && (
                <div className="adu-field">
                  <label className="adu-label">Nueva contraseña (dejar vacío para mantener)</label>
                  <PasswordInput value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="••••••••" showPassword={showPwEdit} setShowPassword={setShowPwEdit} />
                </div>
              )}
              <div className="adu-row">
                <div className="adu-field">
                  <label className="adu-label">Teléfono</label>
                  <input className="adu-input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div className="adu-field">
                  <label className="adu-label">CI</label>
                  <input className="adu-input" value={form.ci} onChange={(e) => setForm({ ...form, ci: e.target.value })} />
                </div>
              </div>
              <div className="adu-field">
                <label className="adu-label">Dirección</label>
                <input className="adu-input" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
              </div>
              <div className="adu-form-actions">
                <button type="button" className="adu-btn adu-btn-secondary" onClick={() => setShowForm(false)}>Cancelar</button>
                <button type="submit" className="adu-btn adu-btn-primary" disabled={saving}>
                  {saving ? "Guardando..." : (editing ? "Guardar Cambios" : "Crear Usuario")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {upgradeTarget && (
        <div className="adu-modal-overlay" onClick={() => setUpgradeTarget(null)}>
          <div className="adu-modal" onClick={(e) => e.stopPropagation()}>
            <div className="adu-modal-header">
              <h3>Ascender a Vendedor: {upgradeTarget.name} {upgradeTarget.lastname}</h3>
              <button className="adu-modal-close" onClick={() => setUpgradeTarget(null)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form className="adu-form" onSubmit={handleUpgrade}>
              <div className="adu-field">
                <label className="adu-label">Opción de comercio</label>
                <div className="adu-radio-group">
                  <label className="adu-radio">
                    <input type="radio" name="upgradeMode" checked={upgradeForm.mode === "existing"} onChange={() => setUpgradeForm({ ...upgradeForm, mode: "existing" })} />
                    Vincular a comercio existente
                  </label>
                  <label className="adu-radio">
                    <input type="radio" name="upgradeMode" checked={upgradeForm.mode === "new"} onChange={() => setUpgradeForm({ ...upgradeForm, mode: "new" })} />
                    Registrar comercio nuevo
                  </label>
                </div>
              </div>

              {upgradeForm.mode === "existing" ? (
                <div className="adu-field">
                  <label className="adu-label">Seleccionar comercio *</label>
                  <select className="adu-input" value={upgradeForm.id_trade} onChange={(e) => setUpgradeForm({ ...upgradeForm, id_trade: e.target.value })} required>
                    <option value="">-- Seleccionar --</option>
                    {trades.map((t) => (
                      <option key={t.id} value={t.id}>{t.name} {t.id_fiscal ? `(${t.id_fiscal})` : ""}</option>
                    ))}
                  </select>
                </div>
              ) : (
                <>
                  <div className="adu-field">
                    <label className="adu-label">Nombre del comercio *</label>
                    <input className="adu-input" value={upgradeForm.new_trade_name} onChange={(e) => setUpgradeForm({ ...upgradeForm, new_trade_name: e.target.value })} required />
                  </div>
                  <div className="adu-row">
                    <div className="adu-field">
                      <label className="adu-label">Dirección</label>
                      <input className="adu-input" value={upgradeForm.new_trade_address} onChange={(e) => setUpgradeForm({ ...upgradeForm, new_trade_address: e.target.value })} />
                    </div>
                    <div className="adu-field">
                      <label className="adu-label">RIF</label>
                      <input className="adu-input" value={upgradeForm.new_trade_id_fiscal} onChange={(e) => setUpgradeForm({ ...upgradeForm, new_trade_id_fiscal: e.target.value })} />
                    </div>
                  </div>
                  <div className="adu-field">
                    <label className="adu-label">Teléfono</label>
                    <input className="adu-input" value={upgradeForm.new_trade_phone} onChange={(e) => setUpgradeForm({ ...upgradeForm, new_trade_phone: e.target.value })} />
                  </div>
                </>
              )}

              <div className="adu-form-actions">
                <button type="button" className="adu-btn adu-btn-secondary" onClick={() => setUpgradeTarget(null)}>Cancelar</button>
                <button type="submit" className="adu-btn adu-btn-primary" disabled={upgradeSaving}>
                  {upgradeSaving ? "Ascendiendo..." : "Ascender a Vendedor"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="adu-table-wrap">
        <table className="adu-table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Apellido</th>
              <th>Email</th>
              <th>Teléfono</th>
              <th>Rol</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? users.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map((u) => (
              <tr key={u.id}>
                <td className="adu-cell-name">{u.name}</td>
                <td>{u.lastname}</td>
                <td>{u.email}</td>
                <td>{u.phone || "—"}</td>
                <td>
                  <span className={`adu-role-badge adu-role-badge--${u.role}`}>
                    {u.role === "admin" ? "Admin" : u.role === "businessman" ? "Vendedor" : "Comprador"}
                  </span>
                </td>
                <td>
                  <div className="adu-actions">
                    <button className="adu-icon-btn" title="Editar" onClick={() => openEdit(u)}>
                      <span className="material-symbols-outlined">edit</span>
                    </button>
                    {u.role === "buyer" && (
                      <button className="adu-icon-btn adu-icon-btn--upgrade" title="Ascender a Vendedor" onClick={() => openUpgrade(u)}>
                        <span className="material-symbols-outlined">trending_up</span>
                      </button>
                    )}
                    <button className="adu-icon-btn adu-icon-btn--danger" title="Eliminar" onClick={() => handleDelete(u.id)}>
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={6} className="adu-empty-cell">No hay usuarios registrados.</td>
              </tr>
            )}
          </tbody>
        </table>
        {users.length > 0 && (
          <div style={{ padding: "12px 20px", borderTop: "1px solid #e5eeff" }}>
            <Pagination page={page} totalPages={Math.ceil(users.length / PAGE_SIZE) || 1} onPageChange={setPage} />
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminUsers;
