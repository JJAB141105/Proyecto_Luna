import { useState, useEffect, useCallback } from "react";
import { get, post } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import "./Dashboard.css";

const Inventory = () => {
  const userId = localStorage.getItem("user_id");
  const [catalog, setCatalog] = useState([]);
  const [available, setAvailable] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [msg, setMsg] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [addForm, setAddForm] = useState({ id_replacement: "", price: "" });
  const [editId, setEditId] = useState(null);
  const [editPrice, setEditPrice] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [catalogRes, availRes] = await Promise.all([
        get("businessman_catalog", { action: "list", user_id: userId }),
        get("businessman_catalog", { action: "available_replacements", user_id: userId }),
      ]);
      setCatalog(catalogRes.data || []);
      setAvailable(availRes.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => { loadData(); }, [loadData]);

  const handleAdd = async (e) => {
    e.preventDefault();
    setMsg(null);
    if (!addForm.id_replacement || !addForm.price) {
      setMsg({ type: "error", text: "Selecciona un repuesto y asigna un precio." });
      return;
    }
    try {
      await post("businessman_catalog", {
        action: "create",
        user_id: userId,
        id_replacement: parseInt(addForm.id_replacement, 10),
        price: parseFloat(addForm.price),
      });
      setMsg({ type: "success", text: "Repuesto agregado al catálogo." });
      setShowAdd(false);
      setAddForm({ id_replacement: "", price: "" });
      loadData();
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    }
  };

  const handleUpdate = async (id) => {
    if (!editPrice || parseFloat(editPrice) <= 0) return;
    setMsg(null);
    try {
      await post("businessman_catalog", {
        action: "update",
        id,
        price: parseFloat(editPrice),
        user_id: userId,
      });
      setMsg({ type: "success", text: "Precio actualizado." });
      setEditId(null);
      setEditPrice("");
      loadData();
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar este repuesto del catálogo?")) return;
    setMsg(null);
    try {
      await post("businessman_catalog", { action: "delete", id, user_id: userId });
      setMsg({ type: "success", text: "Repuesto eliminado del catálogo." });
      loadData();
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    }
  };

  if (loading) return <LoadingState message="Cargando inventario..." />;
  if (error) return <ErrorState message={error} onRetry={loadData} />;

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h2 style={{ fontSize: 24, fontWeight: 600, color: "#0b1c30" }}>Inventory</h2>
        <button
          className="ds-sidebar-btn"
          style={{ width: "auto", padding: "10px 24px" }}
          onClick={() => setShowAdd(!showAdd)}
        >
          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>add</span>
          {showAdd ? "Cancel" : "List New Part"}
        </button>
      </div>

      {msg && (
        <div style={{
          padding: "12px 16px", borderRadius: 6, marginBottom: 16, fontWeight: 500,
          background: msg.type === "success" ? "#f0fdf4" : "#fef2f2",
          color: msg.type === "success" ? "#166534" : "#991b1b",
          border: `1px solid ${msg.type === "success" ? "#bbf7d0" : "#fecaca"}`,
        }}>
          <span className="material-symbols-outlined" style={{ fontSize: 18, verticalAlign: "middle", marginRight: 8 }}>
            {msg.type === "success" ? "check_circle" : "error"}
          </span>
          {msg.text}
        </div>
      )}

      {showAdd && (
        <div className="ds-panel" style={{ marginBottom: 24 }}>
          <h3 className="ds-panel-title" style={{ fontSize: 18, marginBottom: 16 }}>Add New Part to Catalog</h3>
          <form onSubmit={handleAdd} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <label style={{ display: "block", fontSize: 14, fontWeight: 500, marginBottom: 6, color: "#45464d" }}>Replacement Part</label>
              <select
                className="bs-input"
                value={addForm.id_replacement}
                onChange={(e) => setAddForm((f) => ({ ...f, id_replacement: e.target.value }))}
                style={{ width: "100%", padding: "10px 12px", border: "1px solid #d1d5db", borderRadius: 6, fontSize: 14, fontFamily: "inherit" }}
              >
                <option value="">Select a replacement part...</option>
                {available.map((r) => (
                  <option key={r.id} value={r.id}>{r.name} ({r.brand || "—"} - {r.category || "—"})</option>
                ))}
              </select>
            </div>
            <div style={{ maxWidth: 200 }}>
              <label style={{ display: "block", fontSize: 14, fontWeight: 500, marginBottom: 6, color: "#45464d" }}>Price ($)</label>
              <input
                type="number"
                step="0.01"
                min="0.01"
                placeholder="0.00"
                value={addForm.price}
                onChange={(e) => setAddForm((f) => ({ ...f, price: e.target.value }))}
                style={{ width: "100%", padding: "10px 12px", border: "1px solid #d1d5db", borderRadius: 6, fontSize: 14, fontFamily: "inherit" }}
              />
            </div>
            <div>
              <button
                type="submit"
                className="ds-sidebar-btn"
                style={{ width: "auto", padding: "10px 24px" }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: 18 }}>check</span>
                Add to Catalog
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="ds-table-wrap">
        <div className="ds-table-header">
          <h3 className="ds-table-title">Your Catalog ({catalog.length} items)</h3>
        </div>
        <div className="ds-table-scroll">
          <table className="ds-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Brand</th>
                <th>Category</th>
                <th>Price</th>
                <th>Rating</th>
                <th style={{ textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {catalog.length > 0 ? (
                catalog.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="ds-table-product">
                        <div className="ds-table-product-img-placeholder">
                          <span className="material-symbols-outlined">image</span>
                        </div>
                        <p className="ds-table-product-name">{item.replacement_name}</p>
                      </div>
                    </td>
                    <td>{item.brand || "—"}</td>
                    <td>{item.category || "—"}</td>
                    <td className="ds-table-price">
                      {editId === item.id ? (
                        <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                          <input
                            type="number"
                            step="0.01"
                            min="0.01"
                            value={editPrice}
                            onChange={(e) => setEditPrice(e.target.value)}
                            style={{ width: 80, padding: "4px 8px", border: "1px solid #d1d5db", borderRadius: 4, fontSize: 14, fontFamily: "inherit" }}
                          />
                          <button onClick={() => handleUpdate(item.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#16a34a", padding: 4 }}>
                            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>check</span>
                          </button>
                          <button onClick={() => { setEditId(null); setEditPrice(""); }} style={{ background: "none", border: "none", cursor: "pointer", color: "#991b1b", padding: 4 }}>
                            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>close</span>
                          </button>
                        </div>
                      ) : (
                        <span>${item.price.toFixed(2)}</span>
                      )}
                    </td>
                    <td>
                      {item.rating > 0 ? (
                        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                          <span className="material-symbols-outlined" style={{ fontSize: 16, color: "#fd651e", fontVariationSettings: "'FILL' 1" }}>star</span>
                          {item.rating.toFixed(1)} ({item.reviews})
                        </div>
                      ) : "—"}
                    </td>
                    <td style={{ textAlign: "center" }}>
                      <div style={{ display: "flex", gap: 4, justifyContent: "center" }}>
                        <button
                          onClick={() => { setEditId(item.id); setEditPrice(String(item.price)); }}
                          style={{ background: "none", border: "none", cursor: "pointer", color: "#45464d", padding: 4 }}
                          title="Edit price"
                        >
                          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>edit</span>
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          style={{ background: "none", border: "none", cursor: "pointer", color: "#991b1b", padding: 4 }}
                          title="Delete"
                        >
                          <span className="material-symbols-outlined" style={{ fontSize: 18 }}>delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} style={{ textAlign: "center", padding: "40px 0", color: "#45464d" }}>
                    No tienes piezas publicadas en el catálogo todavía.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Inventory;
