import { useState, useEffect, useCallback } from "react";
import { get, post } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import "./AdminTab.css";

const INIT_FORM = { name: "", description: "" };

const AdminCriticalityTab = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [msg, setMsg] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(INIT_FORM);
  const [saving, setSaving] = useState(false);

  const loadItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await get("admin_catalog", { action: "list_criticalities" });
      setItems(res.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadItems(); }, [loadItems]);

  const openCreate = () => {
    setEditing(null);
    setForm(INIT_FORM);
    setShowForm(true);
    setMsg(null);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({ name: item.name || "", description: item.description || "" });
    setShowForm(true);
    setMsg(null);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    try {
      if (editing) {
        await post("admin_catalog", { action: "update_criticality", id: editing.id, ...form });
        setMsg({ type: "success", text: "Criticidad actualizada correctamente." });
      } else {
        await post("admin_catalog", { action: "create_criticality", ...form });
        setMsg({ type: "success", text: "Criticidad creada correctamente." });
      }
      setShowForm(false);
      loadItems();
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar este nivel de criticidad? Los repuestos asociados perderán su referencia.")) return;
    setMsg(null);
    try {
      await post("admin_catalog", { action: "delete_criticality", id });
      setMsg({ type: "success", text: "Criticidad eliminada correctamente." });
      loadItems();
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    }
  };

  if (loading) return <LoadingState message="Cargando niveles de criticidad..." />;
  if (error) return <ErrorState message={error} onRetry={loadItems} />;

  return (
    <div className="adt-page">
      {msg && (
        <div className={`adt-toast adt-toast--${msg.type}`}>
          <span className="material-symbols-outlined">{msg.type === "success" ? "check_circle" : "error"}</span>
          {msg.text}
        </div>
      )}
      <div className="adt-header">
        <div className="adt-header-left">
          <p className="adt-count">{items.length} nivel{items.length !== 1 ? "es" : ""} de criticidad</p>
        </div>
        <button className="adt-btn adt-btn-primary" onClick={openCreate}>
          <span className="material-symbols-outlined">add</span>
          Agregar Nivel
        </button>
      </div>

      {showForm && (
        <div className="adt-modal-overlay" onClick={() => setShowForm(false)}>
          <div className="adt-modal" onClick={(e) => e.stopPropagation()}>
            <div className="adt-modal-header">
              <h3>{editing ? "Editar Criticidad" : "Nuevo Nivel de Criticidad"}</h3>
              <button className="adt-modal-close" onClick={() => setShowForm(false)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form className="adt-form" onSubmit={handleSave}>
              <div className="adt-field">
                <label className="adt-label">Nombre *</label>
                <input className="adt-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required placeholder="Ej: Alta, Media, Baja" />
              </div>
              <div className="adt-field">
                <label className="adt-label">Descripción</label>
                <textarea className="adt-input adt-textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} />
              </div>
              <div className="adt-form-actions">
                <button type="button" className="adt-btn adt-btn-secondary" onClick={() => setShowForm(false)}>Cancelar</button>
                <button type="submit" className="adt-btn adt-btn-primary" disabled={saving}>
                  {saving ? "Guardando..." : (editing ? "Guardar Cambios" : "Crear Nivel")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="adt-table-wrap">
        <table className="adt-table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Descripción</th>
              <th>Repuestos</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {items.length > 0 ? items.map((item) => (
              <tr key={item.id}>
                <td className="adt-cell-name">{item.name}</td>
                <td>{item.description || "—"}</td>
                <td>{item.replacement_count || 0}</td>
                <td>
                  <div className="adt-actions">
                    <button className="adt-icon-btn" title="Editar" onClick={() => openEdit(item)}>
                      <span className="material-symbols-outlined">edit</span>
                    </button>
                    <button className="adt-icon-btn adt-icon-btn--danger" title="Eliminar" onClick={() => handleDelete(item.id)}>
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={5} className="adt-empty-cell">No hay niveles de criticidad registrados.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminCriticalityTab;
