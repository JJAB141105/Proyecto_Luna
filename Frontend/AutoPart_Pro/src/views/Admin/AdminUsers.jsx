import { useState, useEffect, useCallback } from "react";
import { get, post } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import Pagination from "../../components/Pagination/Pagination";
import "./AdminUsers.css";

const INIT_FORM = { name: "", lastname: "", email: "", password: "", phone: "", address: "", ci: "" };
const PAGE_SIZE = 10;

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [msg, setMsg] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(INIT_FORM);
  const [saving, setSaving] = useState(false);
  const [page, setPage] = useState(1);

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

  useEffect(() => { loadUsers(); }, [loadUsers]);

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
        const payload = { id: editing.id, ...form };
        if (!payload.password) delete payload.password;
        await post("admin_users", { action: "update", ...payload });
        setMsg({ type: "success", text: "Usuario actualizado correctamente." });
      } else {
        await post("admin_users", { action: "create", ...form });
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
    if (!window.confirm("¿Eliminar este usuario? Esta acción no se puede deshacer.")) return;
    setMsg(null);
    try {
      await post("admin_users", { action: "delete", id });
      setMsg({ type: "success", text: "Usuario eliminado correctamente." });
      loadUsers();
    } catch (err) {
      setMsg({ type: "error", text: err.message });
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
          <h2 className="adu-title">Usuarios Registrados</h2>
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
                  <span className="adu-hint">Ej: Juan.</span>
                </div>
                <div className="adu-field">
                  <label className="adu-label">Apellido *</label>
                  <input className="adu-input" value={form.lastname} onChange={(e) => setForm({ ...form, lastname: e.target.value })} required />
                  <span className="adu-hint">Ej: Pérez.</span>
                </div>
              </div>
              <div className="adu-field">
                <label className="adu-label">Correo Electrónico *</label>
                <input className="adu-input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                <span className="adu-hint">Dirección de correo para iniciar sesión.</span>
              </div>
              <div className="adu-field">
                <label className="adu-label">{editing ? "Nueva Contraseña (dejar vacío para mantener)" : "Contraseña *"}</label>
                <input className="adu-input" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required={!editing} minLength={6} />
                <span className="adu-hint">Mínimo 6 caracteres de seguridad.</span>
              </div>
              <div className="adu-row">
                <div className="adu-field">
                  <label className="adu-label">Teléfono</label>
                  <input className="adu-input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  <span className="adu-hint">Ej: 0414-1234567.</span>
                </div>
                <div className="adu-field">
                  <label className="adu-label">Cédula</label>
                  <input className="adu-input" value={form.ci} onChange={(e) => setForm({ ...form, ci: e.target.value })} />
                  <span className="adu-hint">Ej: V-12345678.</span>
                </div>
              </div>
              <div className="adu-field">
                <label className="adu-label">Dirección</label>
                <input className="adu-input" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
                <span className="adu-hint">Ubicación o dirección física de entrega del usuario.</span>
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
                <td>{u.name}</td>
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
                    <button className="adu-icon-btn adu-icon-btn--danger" title="Eliminar" onClick={() => handleDelete(u.id)}>
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={7} className="adu-empty-cell">No hay usuarios registrados.</td>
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
