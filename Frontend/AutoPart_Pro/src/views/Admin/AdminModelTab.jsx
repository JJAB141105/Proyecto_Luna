import { useState, useEffect, useCallback } from "react";
import { get, post } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import "./AdminTab.css";

const INIT_FORM = { name: "", id_brand: "", description: "" };

const AdminModelTab = () => {
  const [items, setItems] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [msg, setMsg] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(INIT_FORM);
  const [saving, setSaving] = useState(false);
  const [brandFilter, setBrandFilter] = useState("");

  const loadBrands = useCallback(async () => {
    try {
      const res = await get("admin_catalog", { action: "list_brands" });
      setBrands(res.data || []);
    } catch {
      /* non-critical */
    }
  }, []);

  const loadItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = { action: "list_models" };
      if (brandFilter) params.id_brand = brandFilter;
      const res = await get("admin_catalog", params);
      setItems(res.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [brandFilter]);

  useEffect(() => {
    loadBrands();
    loadItems();
  }, [loadBrands, loadItems]);

  const openCreate = () => {
    setEditing(null);
    setForm(INIT_FORM);
    setShowForm(true);
    setMsg(null);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({
      name: item.name || "",
      id_brand: item.id_brand || "",
      description: item.description || "",
    });
    setShowForm(true);
    setMsg(null);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    try {
      const payload = {
        name: form.name,
        id_brand: parseInt(form.id_brand, 10) || 0,
        description: form.description,
      };
      if (editing) {
        await post("admin_catalog", { action: "update_model", id: editing.id, ...payload });
        setMsg({ type: "success", text: "Modelo actualizado correctamente." });
      } else {
        await post("admin_catalog", { action: "create_model", ...payload });
        setMsg({ type: "success", text: "Modelo creado correctamente." });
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
    if (!window.confirm("¿Eliminar este modelo? Los vehículos y compatibilidades asociados se eliminarán.")) return;
    setMsg(null);
    try {
      await post("admin_catalog", { action: "delete_model", id });
      setMsg({ type: "success", text: "Modelo eliminado correctamente." });
      loadItems();
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    }
  };

  if (loading) return <LoadingState message="Cargando modelos..." />;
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
          <div className="adt-field" style={{ maxWidth: 220 }}>
            <select className="adt-input" value={brandFilter} onChange={(e) => setBrandFilter(e.target.value)}>
              <option value="">Todas las marcas</option>
              {brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
            </select>
          </div>
          <p className="adt-count">{items.length} modelo{items.length !== 1 ? "s" : ""}</p>
        </div>
        <button className="adt-btn adt-btn-primary" onClick={openCreate}>
          <span className="material-symbols-outlined">add</span>
          Agregar Modelo
        </button>
      </div>

      {showForm && (
        <div className="adt-modal-overlay" onClick={() => setShowForm(false)}>
          <div className="adt-modal" onClick={(e) => e.stopPropagation()}>
            <div className="adt-modal-header">
              <h3>{editing ? "Editar Modelo" : "Nuevo Modelo"}</h3>
              <button className="adt-modal-close" onClick={() => setShowForm(false)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form className="adt-form" onSubmit={handleSave}>
              <div className="adt-field">
                <label className="adt-label">Marca *</label>
                <select className="adt-input" value={form.id_brand} onChange={(e) => setForm({ ...form, id_brand: e.target.value })} required>
                  <option value="">Seleccionar...</option>
                  {brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
              </div>
              <div className="adt-field">
                <label className="adt-label">Nombre del Modelo *</label>
                <input className="adt-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div className="adt-field">
                <label className="adt-label">Descripción</label>
                <textarea className="adt-input adt-textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} />
              </div>
              <div className="adt-form-actions">
                <button type="button" className="adt-btn adt-btn-secondary" onClick={() => setShowForm(false)}>Cancelar</button>
                <button type="submit" className="adt-btn adt-btn-primary" disabled={saving}>
                  {saving ? "Guardando..." : (editing ? "Guardar Cambios" : "Crear Modelo")}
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
              <th>Marca</th>
              <th>Descripción</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {items.length > 0 ? items.map((item) => (
              <tr key={item.id}>
                <td className="adt-cell-name">{item.name}</td>
                <td>{item.brand_name || "—"}</td>
                <td>{item.description || "—"}</td>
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
                <td colSpan={5} className="adt-empty-cell">No hay modelos registrados.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminModelTab;
