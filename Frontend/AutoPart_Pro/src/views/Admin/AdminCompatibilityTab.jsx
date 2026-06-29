import { useState, useEffect, useCallback } from "react";
import { get, post } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import "./AdminCompatibility.css";

const AdminCompatibilityTab = () => {
  const [compatibilities, setCompatibilities] = useState([]);
  const [replacements, setReplacements] = useState([]);
  const [brands, setBrands] = useState([]);
  const [models, setModels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [msg, setMsg] = useState(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    id_replacement: "",
    id_brand: "",
    id_model: "",
    start_year: "",
    end_year: "",
  });

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [compRes, repRes, brandRes] = await Promise.all([
        get("admin_compatibility", { action: "list" }),
        get("admin_catalog", { action: "list" }),
        get("admin_catalog", { action: "list_brands" }),
      ]);
      setCompatibilities(compRes.data || []);
      setReplacements(repRes.data || []);
      setBrands(brandRes.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const loadModels = async (idBrand) => {
    if (!idBrand) { setModels([]); return; }
    try {
      const res = await get("admin_catalog", { action: "list_models", id_brand: idBrand });
      setModels(res.data || []);
    } catch {
      setModels([]);
    }
  };

  const handleBrandChange = (e) => {
    const idBrand = e.target.value;
    setForm((prev) => ({ ...prev, id_brand: idBrand, id_model: "" }));
    loadModels(idBrand);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg(null);

    if (!form.id_replacement || !form.id_model || !form.start_year || !form.end_year) {
      setMsg({ type: "error", text: "Completa todos los campos del formulario." });
      return;
    }

    if (parseInt(form.start_year, 10) > parseInt(form.end_year, 10)) {
      setMsg({ type: "error", text: "El año de inicio no puede ser mayor al año de fin." });
      return;
    }

    setSaving(true);
    try {
      await post("admin_compatibility", {
        action: "create",
        id_replacement: parseInt(form.id_replacement, 10),
        id_model: parseInt(form.id_model, 10),
        start_year: parseInt(form.start_year, 10),
        end_year: parseInt(form.end_year, 10),
      });
      setMsg({ type: "success", text: "Compatibilidad asociada correctamente." });
      setForm({ id_replacement: "", id_brand: "", id_model: "", start_year: "", end_year: "" });
      setModels([]);
      loadData();
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar esta compatibilidad? Esta acción no se puede deshacer.")) return;
    setMsg(null);
    try {
      await post("admin_compatibility", { action: "delete", id });
      setMsg({ type: "success", text: "Compatibilidad eliminada correctamente." });
      loadData();
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    }
  };

  if (loading) return <LoadingState message="Cargando compatibilidades..." />;
  if (error) return <ErrorState message={error} onRetry={loadData} />;

  return (
    <div className="acm-page">
      {msg && (
        <div className={`acm-toast acm-toast--${msg.type}`}>
          <span className="material-symbols-outlined">
            {msg.type === "success" ? "check_circle" : "error"}
          </span>
          {msg.text}
        </div>
      )}

      <div className="acm-form-card">
        <div className="acm-form-header">
          <span className="material-symbols-outlined">add_link</span>
          <h3>Asociar Nueva Compatibilidad</h3>
        </div>
        <form className="acm-form" onSubmit={handleSubmit}>
          <div className="acm-form-row">
            <div className="acm-field">
              <label className="acm-label">Repuesto</label>
              <select
                className="acm-input"
                value={form.id_replacement}
                onChange={(e) => setForm((p) => ({ ...p, id_replacement: e.target.value }))}
                required
              >
                <option value="">Seleccionar repuesto...</option>
                {replacements.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} {r.brand ? `(${r.brand})` : ""}
                  </option>
                ))}
              </select>
            </div>
            <div className="acm-field">
              <label className="acm-label">Marca del Vehículo</label>
              <select
                className="acm-input"
                value={form.id_brand}
                onChange={handleBrandChange}
              >
                <option value="">Seleccionar marca...</option>
                {brands.map((b) => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="acm-form-row">
            <div className="acm-field">
              <label className="acm-label">Modelo del Vehículo</label>
              <select
                className="acm-input"
                value={form.id_model}
                onChange={(e) => setForm((p) => ({ ...p, id_model: e.target.value }))}
                disabled={!form.id_brand}
                required
              >
                <option value="">Seleccionar modelo...</option>
                {models.map((m) => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
            </div>
            <div className="acm-field">
              <label className="acm-label">Año Inicio</label>
              <input
                className="acm-input"
                type="number"
                min="1960"
                max="2035"
                placeholder="Ej. 2010"
                value={form.start_year}
                onChange={(e) => setForm((p) => ({ ...p, start_year: e.target.value }))}
                required
              />
            </div>
            <div className="acm-field">
              <label className="acm-label">Año Fin</label>
              <input
                className="acm-input"
                type="number"
                min="1960"
                max="2035"
                placeholder="Ej. 2025"
                value={form.end_year}
                onChange={(e) => setForm((p) => ({ ...p, end_year: e.target.value }))}
                required
              />
            </div>
          </div>

          <div className="acm-submit-row">
            <button type="submit" className="acm-btn acm-btn-primary" disabled={saving}>
              <span className="material-symbols-outlined">link</span>
              {saving ? "Asociando..." : "Asociar Compatibilidad"}
            </button>
          </div>
        </form>
      </div>

      <div className="acm-table-card">
        <div className="acm-table-header">
          <h3 className="acm-table-title">
            <span className="material-symbols-outlined">list_alt</span>
            Compatibilidades Registradas ({compatibilities.length})
          </h3>
        </div>
        <div className="acm-table-scroll">
          <table className="acm-table">
            <thead>
              <tr>
                <th>Repuesto</th>
                <th>Marca</th>
                <th>Modelo</th>
                <th>Año Inicio</th>
                <th>Año Fin</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {compatibilities.length > 0 ? (
                compatibilities.map((item) => (
                  <tr key={item.id}>
                    <td className="acm-cell-name">{item.replacement_name}</td>
                    <td>{item.brand_name}</td>
                    <td>{item.model_name}</td>
                    <td>{item.start_year}</td>
                    <td>{item.end_year}</td>
                    <td>
                      <button
                        className="acm-icon-btn acm-icon-btn--danger"
                        title="Eliminar compatibilidad"
                        onClick={() => handleDelete(item.id)}
                      >
                        <span className="material-symbols-outlined">delete</span>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="acm-empty-cell">
                    No hay compatibilidades registradas.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminCompatibilityTab;
