import { useState, useEffect, useCallback } from "react";
import { get, post } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import Pagination from "../../components/Pagination/Pagination";
import "./AdminTrades.css";

const INIT_FORM = { name: "", address: "", id_fiscal: "", phone: "", description: "" };
const PAGE_SIZE = 10;

const AdminTrades = ({ onViewDetail }) => {
  const [trades, setTrades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [msg, setMsg] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(INIT_FORM);
  const [saving, setSaving] = useState(false);
  const [page, setPage] = useState(1);

  const loadTrades = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await get("admin_trades", { action: "list" });
      setTrades(res.data || []);
      setPage(1);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadTrades(); }, [loadTrades]);

  const openCreate = () => {
    setEditing(null);
    setForm(INIT_FORM);
    setShowForm(true);
    setMsg(null);
  };

  const openEdit = (trade) => {
    setEditing(trade);
    setForm({
      name: trade.name || "",
      address: trade.address || "",
      id_fiscal: trade.id_fiscal || "",
      phone: trade.phone || "",
      description: trade.description || "",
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
        await post("admin_trades", { action: "update", id: editing.id, ...form });
        setMsg({ type: "success", text: "Comercio actualizado correctamente." });
      } else {
        await post("admin_trades", { action: "create", ...form });
        setMsg({ type: "success", text: "Comercio creado correctamente." });
      }
      setShowForm(false);
      loadTrades();
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar este comercio? Los vendedores asociados perderán su vínculo.")) return;
    setMsg(null);
    try {
      await post("admin_trades", { action: "delete", id });
      setMsg({ type: "success", text: "Comercio eliminado correctamente." });
      loadTrades();
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    }
  };

  if (loading) return <LoadingState message="Cargando comercios..." />;
  if (error) return <ErrorState message={error} onRetry={loadTrades} />;

  return (
    <div className="adt-page">
      {msg && (
        <div className={`adt-toast adt-toast--${msg.type}`}>
          <span className="material-symbols-outlined">
            {msg.type === "success" ? "check_circle" : "error"}
          </span>
          {msg.text}
        </div>
      )}

      <div className="adt-header">
        <div className="adt-header-left">
          <h2 className="adt-title">Comercios</h2>
          <p className="adt-count">{trades.length} comercio{trades.length !== 1 ? "s" : ""}</p>
        </div>
        <button className="adt-btn adt-btn-primary" onClick={openCreate}>
          <span className="material-symbols-outlined">add</span>
          Agregar Comercio
        </button>
      </div>

      {showForm && (
        <div className="adt-modal-overlay" onClick={() => setShowForm(false)}>
          <div className="adt-modal" onClick={(e) => e.stopPropagation()}>
            <div className="adt-modal-header">
              <h3>{editing ? "Editar Comercio" : "Nuevo Comercio"}</h3>
              <button className="adt-modal-close" onClick={() => setShowForm(false)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form className="adt-form" onSubmit={handleSave}>
              <div className="adt-field">
                <label className="adt-label">Nombre del Comercio *</label>
                <input className="adt-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                <span className="adt-hint">Nombre oficial del establecimiento o comercio.</span>
              </div>
              <div className="adt-field">
                <label className="adt-label">Dirección</label>
                <input className="adt-input" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
                <span className="adt-hint">Dirección física del comercio (ej. Av. Bolívar Norte).</span>
              </div>
              <div className="adt-field">
                <label className="adt-label">RIF / ID Fiscal</label>
                <input className="adt-input" value={form.id_fiscal} onChange={(e) => setForm({ ...form, id_fiscal: e.target.value })} />
                <span className="adt-hint">Registro de Información Fiscal único (ej: J-12345678-0).</span>
              </div>
              <div className="adt-field">
                <label className="adt-label">Teléfono</label>
                <input className="adt-input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                <span className="adt-hint">Teléfono de contacto del comercio.</span>
              </div>
              <div className="adt-field">
                <label className="adt-label">Descripción</label>
                <textarea className="adt-input adt-textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} />
                <span className="adt-hint">Descripción del comercio (horarios, servicios, etc.).</span>
              </div>
              <div className="adt-form-actions">
                <button type="button" className="adt-btn adt-btn-secondary" onClick={() => setShowForm(false)}>Cancelar</button>
                <button type="submit" className="adt-btn adt-btn-primary" disabled={saving}>
                  {saving ? "Guardando..." : (editing ? "Guardar Cambios" : "Crear Comercio")}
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
              <th>Dirección</th>
              <th>Teléfono</th>
              <th>RIF</th>
              <th>Vendedores</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {trades.length > 0 ? trades.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map((t) => (
              <tr key={t.id}>
                <td className="adt-cell-name">{t.name}</td>
                <td>{t.address || "—"}</td>
                <td>{t.phone || "—"}</td>
                <td>{t.id_fiscal || "—"}</td>
                <td>{t.businessman_count || 0}</td>
                <td>
                  <div className="adt-actions">
                    {onViewDetail && (
                      <button className="adt-icon-btn adt-icon-btn--view" title="Ver detalle" onClick={() => onViewDetail(t.id)}>
                        <span className="material-symbols-outlined">visibility</span>
                      </button>
                    )}
                    <button className="adt-icon-btn" title="Editar" onClick={() => openEdit(t)}>
                      <span className="material-symbols-outlined">edit</span>
                    </button>
                    <button className="adt-icon-btn adt-icon-btn--danger" title="Eliminar" onClick={() => handleDelete(t.id)}>
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={6} className="adt-empty-cell">No hay comercios registrados.</td>
              </tr>
            )}
          </tbody>
        </table>
        {trades.length > 0 && (
          <div style={{ padding: "12px 20px", borderTop: "1px solid #e5eeff" }}>
            <Pagination page={page} totalPages={Math.ceil(trades.length / PAGE_SIZE) || 1} onPageChange={setPage} />
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminTrades;
