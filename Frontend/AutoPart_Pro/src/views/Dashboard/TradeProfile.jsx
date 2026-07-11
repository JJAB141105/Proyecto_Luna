import { useState, useEffect, useCallback } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { get, post } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import "./Dashboard.css";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

const VENEZUELA_CENTER = [8.5, -66.0];

const LocationMarker = ({ position, onLocationChange }) => {
  useMapEvents({
    click(e) {
      onLocationChange([e.latlng.lat, e.latlng.lng]);
    },
  });

  if (!position) return null;

  return (
    <Marker
      position={position}
      draggable={true}
      eventHandlers={{
        dragend(e) {
          const marker = e.target;
          onLocationChange([marker.getLatLng().lat, marker.getLatLng().lng]);
        },
      }}
    />
  );
};

const TradeProfile = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [profile, setProfile] = useState(null);
  const [msg, setMsg] = useState(null);
  const [saving, setSaving] = useState(false);

  const [tradeForm, setTradeForm] = useState({
    trade_phone: "",
    trade_description: "",
  });

  const [markerPosition, setMarkerPosition] = useState(null);
  const [allTrades, setAllTrades] = useState([]);
  const [allTradesLoading, setAllTradesLoading] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await get("businessman_settings", { action: "get_settings" });
      const p = res.data;
      setProfile(p);
      setTradeForm({
        trade_phone: p.trade_phone || "",
        trade_description: p.trade_description || "",
      });
      if (p.trade_latitude && p.trade_longitude) {
        setMarkerPosition([p.trade_latitude, p.trade_longitude]);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadAllTrades = async () => {
    setAllTradesLoading(true);
    try {
      const res = await get("trades_map");
      setAllTrades(res.data || []);
    } catch {
    } finally {
      setAllTradesLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    loadAllTrades();
  }, [loadData]);

  const handleTradeSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    try {
      await post("businessman_settings", {
        action: "update_trade",
        trade_name: profile?.trade_name || "",
        trade_address: profile?.trade_address || "",
        id_fiscal: profile?.id_fiscal || "",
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

  const handleSaveLocation = async () => {
    if (!markerPosition) return;
    setSaving(true);
    setMsg(null);
    try {
      await post("businessman_settings", {
        action: "update_trade_location",
        latitude: markerPosition[0],
        longitude: markerPosition[1],
      });
      setMsg({ type: "success", text: "Ubicación guardada correctamente." });
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleClearLocation = async () => {
    setSaving(true);
    setMsg(null);
    try {
      await post("businessman_settings", { action: "clear_trade_location" });
      setMarkerPosition(null);
      setMsg({ type: "success", text: "Ubicación eliminada correctamente." });
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingState message="Cargando perfil del comercio..." />;
  if (error) return <ErrorState message={error} onRetry={loadData} />;

  return (
    <div className="bms-container trade-profile">
      {msg && (
        <div className={`ds-toast ds-toast--${msg.type}`}>
          <span className="material-symbols-outlined">
            {msg.type === "success" ? "check_circle" : "error"}
          </span>
          {msg.text}
        </div>
      )}

      <div className="bms-panels">
        <div className="bms-panel">
          <div className="bms-panel-header">
            <span className="material-symbols-outlined">store</span>
            <h3>Datos del Comercio</h3>
          </div>
          <form onSubmit={handleTradeSubmit} className="bms-form">
            <div className="bms-field-vert">
              <label className="bms-label">Nombre del Comercio</label>
              <input className="bms-input" value={profile?.trade_name || ""} disabled />
              <span className="field-hint">Para cambiar el nombre, usa la sección de Configuración.</span>
            </div>
            <div className="bms-field-row">
              <div className="bms-field-col">
                <label className="bms-label">Teléfono</label>
                <input
                  className="bms-input"
                  value={tradeForm.trade_phone}
                  onChange={(e) => setTradeForm((t) => ({ ...t, trade_phone: e.target.value }))}
                  placeholder="0212-1234567"
                />
                <span className="field-hint">Teléfono de contacto del comercio.</span>
              </div>
              <div className="bms-field-col">
                <label className="bms-label">RIF</label>
                <input className="bms-input" value={profile?.id_fiscal || ""} disabled />
                <span className="field-hint">Registro fiscal (solo lectura).</span>
              </div>
            </div>
            <div className="bms-field-vert">
              <label className="bms-label">Descripción</label>
              <textarea
                className="bms-textarea"
                value={tradeForm.trade_description}
                onChange={(e) => setTradeForm((t) => ({ ...t, trade_description: e.target.value }))}
                placeholder="Describe tu comercio, horarios, servicios..."
                rows={3}
              />
              <span className="field-hint">Información adicional que verán los compradores.</span>
            </div>
            <div className="bms-submit-row">
              <button type="submit" className="bms-btn" disabled={saving}>
                <span className="material-symbols-outlined">save</span>
                {saving ? "Guardando..." : "Guardar Cambios"}
              </button>
            </div>
          </form>
        </div>

        <div className="bms-panel">
          <div className="bms-panel-header">
            <span className="material-symbols-outlined">map</span>
            <h3>Ubicación del Comercio</h3>
          </div>
          <div className="bms-map-section">
            <p className="bms-map-hint">
              Haz clic en el mapa para colocar un marcador o arrastra el marcador existente para ajustar la ubicación de tu comercio.
            </p>
            <div className="bms-map-container">
              <MapContainer
                center={markerPosition || VENEZUELA_CENTER}
                zoom={markerPosition ? 14 : 6}
                className="bms-map"
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <LocationMarker
                  position={markerPosition}
                  onLocationChange={setMarkerPosition}
                />
              </MapContainer>
            </div>
            {markerPosition && (
              <div className="bms-coords-display">
                <span className="bms-coords-label">Coordenadas:</span>
                <span className="bms-coords-value">
                  {markerPosition[0].toFixed(6)}, {markerPosition[1].toFixed(6)}
                </span>
              </div>
            )}
            <div className="bms-map-actions">
              {!profile?.trade_id ? (
                <p className="bms-map-error">Primero crea la información del comercio en la sección de Configuración.</p>
              ) : (
                <>
                  <button
                    className="bms-btn bms-btn--map"
                    onClick={handleSaveLocation}
                    disabled={saving || !markerPosition}
                  >
                    <span className="material-symbols-outlined">save</span>
                    {saving ? "Guardando..." : "Guardar Ubicación"}
                  </button>
                  <button
                    className="bms-btn bms-btn--danger"
                    onClick={handleClearLocation}
                    disabled={saving || !profile?.trade_latitude}
                  >
                    <span className="material-symbols-outlined">delete</span>
                    Eliminar Ubicación
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="bms-panel bms-panel--full">
        <div className="bms-panel-header">
          <span className="material-symbols-outlined">groups</span>
          <h3>Mapa de Comercios</h3>
        </div>
        <div className="bms-map-section">
          <p className="bms-map-hint">
            Visualiza todos los comercios registrados en la plataforma para conocer tu competencia.
          </p>
          <div className="bms-map-container">
            {allTradesLoading ? (
              <div className="bms-map-loading">Cargando comercios...</div>
            ) : allTrades.length === 0 ? (
              <div className="bms-map-loading">No hay comercios con ubicación registrada.</div>
            ) : (
              <MapContainer center={VENEZUELA_CENTER} zoom={6} className="bms-map">
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {allTrades.map((t) => (
                  <Marker
                    key={t.id}
                    position={[parseFloat(t.latitude), parseFloat(t.longitude)]}
                  >
                    <Popup>
                      <div className="bms-popup-content">
                        <strong>{t.name}</strong>
                        {t.address && <span>{t.address}</span>}
                        {t.phone && <span>{t.phone}</span>}
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TradeProfile;
