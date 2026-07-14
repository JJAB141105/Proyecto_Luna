import { useState, useEffect, useCallback } from "react";
import { get, post } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import "./MyVehicles.css";

const MyVehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const [brands, setBrands] = useState([]);
  const [models, setModels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(null);
  const [vehicleForm, setVehicleForm] = useState({
    plate: "", year: "", id_brand: "", id_model: "",
  });

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [settingsRes, brandsRes] = await Promise.all([
        get("buyer_settings", { action: "get_settings" }),
        get("buyer_settings", { action: "get_brands" }),
      ]);
      setVehicles(settingsRes.data.vehicles || []);
      setBrands(brandsRes.data || []);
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
      const res = await get("buyer_settings", { action: "get_models", id_brand: idBrand });
      setModels(res.data || []);
    } catch {
      setModels([]);
    }
  };

  const handleBrandChange = (e) => {
    const idBrand = e.target.value;
    setVehicleForm((prev) => ({ ...prev, id_brand: idBrand, id_model: "" }));
    loadModels(idBrand);
  };

  const handleVehicleSubmit = async (e) => {
    e.preventDefault();
    setMsg(null);
    if (!vehicleForm.plate || !vehicleForm.year || !vehicleForm.id_model) {
      setMsg({ type: "error", text: "Completa todos los campos del vehículo." });
      return;
    }
    setSaving(true);
    try {
      await post("buyer_settings", {
        action: "add_vehicle",
        plate: vehicleForm.plate,
        year: parseInt(vehicleForm.year, 10),
        id_model: parseInt(vehicleForm.id_model, 10),
      });
      setMsg({ type: "success", text: "Vehículo agregado correctamente." });
      setVehicleForm({ plate: "", year: "", id_brand: "", id_model: "" });
      setModels([]);
      loadData();
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteVehicle = async (id) => {
    if (!window.confirm("¿Eliminar este vehículo?")) return;
    setMsg(null);
    try {
      await post("buyer_settings", {
        action: "delete_vehicle",
        id,
      });
      setMsg({ type: "success", text: "Vehículo eliminado." });
      loadData();
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    }
  };

  if (loading) return <LoadingState message="Cargando vehículos..." />;
  if (error) return <ErrorState message={error} onRetry={loadData} />;

  return (
    <div className="mv-container">
      {msg && (
        <div className={`mv-toast mv-toast--${msg.type}`}>
          <span className="material-symbols-outlined">
            {msg.type === "success" ? "check_circle" : "error"}
          </span>
          {msg.text}
        </div>
      )}

      <div className="mv-panel">
        <div className="mv-panel-header">
          <span className="material-symbols-outlined">directions_car</span>
          <h3>Mis Vehículos</h3>
        </div>
        <div className="mv-body">
          {vehicles.length > 0 ? (
            <div className="mv-vehicle-list">
              {vehicles.map((v) => (
                <div key={v.id} className="mv-vehicle-item">
                  <div className="mv-vehicle-info">
                    <strong>{v.brand} {v.model}</strong>
                    <span>Placa: {v.plate} · Año: {v.year}</span>
                  </div>
                  <button className="mv-btn-danger" onClick={() => handleDeleteVehicle(v.id)}>
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="mv-empty">No tienes vehículos registrados.</p>
          )}

          <h4 className="mv-subtitle">Agregar Vehículo</h4>
          <form onSubmit={handleVehicleSubmit} className="mv-form">
            <div className="mv-field-col">
              <label className="mv-label">Placa</label>
              <input className="mv-input" placeholder="ABC1234" value={vehicleForm.plate} onChange={(e) => setVehicleForm((p) => ({ ...p, plate: e.target.value }))} />
              <span className="mv-hint">Identificador de placa vehicular (letras y números).</span>
            </div>
            <div className="mv-field-row">
              <div className="mv-field-col">
                <label className="mv-label">Año</label>
                <input className="mv-input" type="number" min="1990" max="2030" placeholder="2024" value={vehicleForm.year} onChange={(e) => setVehicleForm((p) => ({ ...p, year: e.target.value }))} />
                <span className="mv-hint">Rango permitido: 1990 - 2030.</span>
              </div>
              <div className="mv-field-col">
                <label className="mv-label">Marca</label>
                <select className="mv-input" value={vehicleForm.id_brand} onChange={handleBrandChange}>
                  <option value="">Seleccionar</option>
                  {brands.map((b) => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
                <span className="mv-hint">Fabricante del vehículo.</span>
              </div>
            </div>
            <div className="mv-field-col">
              <label className="mv-label">Modelo</label>
              <select className="mv-input" value={vehicleForm.id_model} onChange={(e) => setVehicleForm((p) => ({ ...p, id_model: e.target.value }))} disabled={!vehicleForm.id_brand}>
                <option value="">Seleccionar</option>
                {models.map((m) => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
              <span className="mv-hint">Modelo asociado a la marca seleccionada.</span>
            </div>
            <div className="mv-submit-row">
              <button className="mv-btn" disabled={saving}>
                <span className="material-symbols-outlined">add</span>
                {saving ? "Guardando..." : "Agregar Vehículo"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default MyVehicles;
