import { useState, useEffect, useCallback } from "react";
import { get, post } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import Pagination from "../../components/Pagination/Pagination";
import "./AdminTab.css";

const INIT_FORM = { name: "", id_brand: "", id_function_tec: "", id_criticality: "", description: "" };
const PAGE_SIZE = 10;

const AdminReplacementTab = () => {
  const [items, setItems] = useState([]);
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  const [criticalities, setCriticalities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [msg, setMsg] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(INIT_FORM);
  const [saving, setSaving] = useState(false);
  const [page, setPage] = useState(1);

  const loadRefs = useCallback(async () => {
    try {
      const [bRes, cRes, crRes] = await Promise.all([
        get("admin_catalog", { action: "list_brands" }),
        get("admin_catalog", { action: "list_categories" }),
        get("admin_catalog", { action: "list_criticalities" }),
      ]);
      setBrands(bRes.data || []);
      setCategories(cRes.data || []);
      setCriticalities(crRes.data || []);
    } catch {
      /* non-critical */
    }
  }, []);

  const loadItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await get("admin_catalog", { action: "list" });
      setItems(res.data || []);
      setPage(1);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRefs();
    loadItems();
  }, [loadRefs, loadItems]);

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
      id_brand: item.brand_id || "",
      id_function_tec: item.category_id || "",
      id_criticality: item.criticality_id || "",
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
        id_function_tec: parseInt(form.id_function_tec, 10) || 0,
        id_criticality: parseInt(form.id_criticality, 10) || 0,
        description: form.description,
      };
      if (editing) {
        await post("admin_catalog", { action: "update", id: editing.id, ...payload });
        setMsg({ type: "success", text: "Repuesto actualizado correctamente." });
      } else {
        await post("admin_catalog", { action: "create", ...payload });
        setMsg({ type: "success", text: "Repuesto creado correctamente." });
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
    if (!window.confirm("¿Eliminar este repuesto? Se eliminarán todas sus referencias en catálogos.")) return;
    setMsg(null);
    try {
      await post("admin_catalog", { action: "delete", id });
      setMsg({ type: "success", text: "Repuesto eliminado correctamente." });
      loadItems();
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    }
  };

  if (loading) return <LoadingState message="Cargando repuestos..." />;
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
          <p className="adt-count">{items.length} repuesto{items.length !== 1 ? "s" : ""}</p>
        </div>
        <button className="adt-btn adt-btn-primary" onClick={openCreate}>
          <span className="material-symbols-outlined">add</span>
          Agregar Repuesto
        </button>
      </div>

      {showForm && (
        <div className="adt-modal-overlay" onClick={() => setShowForm(false)}>
          <div className="adt-modal" onClick={(e) => e.stopPropagation()}>
            <div className="adt-modal-header">
              <h3>{editing ? "Editar Repuesto" : "Nuevo Repuesto"}</h3>
              <button className="adt-modal-close" onClick={() => setShowForm(false)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form className="adt-form" onSubmit={handleSave}>
              <div className="adt-field">
                <label className="adt-label">Nombre del Repuesto *</label>
                <input className="adt-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                <span className="adt-hint">Nombre descriptivo del repuesto genérico (ej. Pastillas de freno).</span>
              </div>
              <div className="adt-row-3">
                <div className="adt-field">
                  <label className="adt-label">Marca</label>
                  <select className="adt-input" value={form.id_brand} onChange={(e) => setForm({ ...form, id_brand: e.target.value })}>
                    <option value="">Sin marca</option>
                    {brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                  </select>
                  <span className="adt-hint">Marca fabricante.</span>
                </div>
                <div className="adt-field">
                  <label className="adt-label">Categoría</label>
                  <select className="adt-input" value={form.id_function_tec} onChange={(e) => setForm({ ...form, id_function_tec: e.target.value })}>
                    <option value="">Sin categoría</option>
                    {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                  <span className="adt-hint">Función técnica.</span>
                </div>
                <div className="adt-field">
                  <label className="adt-label">Criticidad</label>
                  <select className="adt-input" value={form.id_criticality} onChange={(e) => setForm({ ...form, id_criticality: e.target.value })}>
                    <option value="">Sin criticidad</option>
                    {criticalities.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                  <span className="adt-hint">Nivel de importancia.</span>
                </div>
              </div>
              <div className="adt-field">
                <label className="adt-label">Descripción</label>
                <textarea className="adt-input adt-textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} />
                <span className="adt-hint">Detalles técnicos del repuesto o notas de compatibilidad general.</span>
              </div>
              <div className="adt-form-actions">
                <button type="button" className="adt-btn adt-btn-secondary" onClick={() => setShowForm(false)}>Cancelar</button>
                <button type="submit" className="adt-btn adt-btn-primary" disabled={saving}>
                  {saving ? "Guardando..." : (editing ? "Guardar Cambios" : "Crear Repuesto")}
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
              <th>Categoría</th>
              <th>Criticidad</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {items.length > 0 ? items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map((item) => (
              <tr key={item.id}>
                <td className="adt-cell-name">{item.name}</td>
                <td>{item.brand || "—"}</td>
                <td>{item.category || "—"}</td>
                {/* quiero que la criticidad se muestre en un color diferente segun sea una de las 3 */}
                <td>
                  {item.criticality ? (
                    <span className={`adt-badge adt-badge--criticality adt-badge--criticality-${item.criticality.toLowerCase()}`}>
                      {item.criticality}
                    </span>
                  ) : "—"}
                </td>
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
                <td colSpan={6} className="adt-empty-cell">No hay repuestos registrados.</td>
              </tr>
            )}
          </tbody>
        </table>
        {items.length > 0 && (
          <div style={{ padding: "12px 20px", borderTop: "1px solid #e5eeff" }}>
            <Pagination page={page} totalPages={Math.ceil(items.length / PAGE_SIZE) || 1} onPageChange={setPage} />
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminReplacementTab;
