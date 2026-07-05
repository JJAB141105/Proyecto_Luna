import { useState, useEffect, useCallback, useRef } from "react";
import { get, post, postFormData } from "../../config/api";
import LoadingState from "../../components/LoadingState/LoadingState";
import ErrorState from "../../components/ErrorState/ErrorState";
import Pagination from "../../components/Pagination/Pagination";
import StarRating from "../../components/StarRating/StarRating";
import "./Dashboard.css";

const PAGE_SIZE = 10;

const Inventory = () => {
  const [catalog, setCatalog] = useState([]);
  const [available, setAvailable] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [msg, setMsg] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [addForm, setAddForm] = useState({ id_replacement: "", price: "" });
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({ total: 0, page: 1, limit: PAGE_SIZE });

  const [editModal, setEditModal] = useState(null);
  const [editForm, setEditForm] = useState({ price: "", id_replacement: "" });
  const [editLoading, setEditLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  const totalPages = Math.ceil(meta.total / meta.limit) || 1;

  const fetchPage = useCallback(async (p) => {
    setLoading(true);
    setError(null);
    try {
      const catalogParams = { action: "list", page: p, limit: PAGE_SIZE };
      const [catalogRes, availRes] = await Promise.all([
        get("businessman_catalog", catalogParams),
        get("businessman_catalog", { action: "available_replacements" }),
      ]);
      setCatalog(catalogRes.data || []);
      setMeta(catalogRes.meta || { total: 0, page: 1, limit: PAGE_SIZE });
      setAvailable(availRes.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadData = useCallback(() => fetchPage(page), [fetchPage, page]);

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
        id_replacement: parseInt(addForm.id_replacement, 10),
        price: parseFloat(addForm.price),
      });
      setMsg({ type: "success", text: "Repuesto agregado al catálogo." });
      setShowAdd(false);
      setAddForm({ id_replacement: "", price: "" });
      setPage(1);
      fetchPage(1);
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    }
  };

  const openEditModal = (item) => {
    setEditModal(item);
    setEditForm({
      price: String(item.price),
      id_replacement: String(item.replacement_id || "")
    });
    setImageFile(null);
    setImagePreview(null);
    setMsg(null);
  };

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => setImagePreview(ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleEditSave = async (e) => {
    e.preventDefault();
    if (!editModal) return;
    setEditLoading(true);
    setMsg(null);
    try {
      await post("businessman_catalog", {
        action: "update_item",
        id: editModal.id,
        price: parseFloat(editForm.price) || 0,
        id_replacement: parseInt(editForm.id_replacement, 10),
      });

      if (imageFile) {
        const formData = new FormData();
        formData.append("catalog_id", editModal.id);
        formData.append("image", imageFile);
        await postFormData("businessman_catalog", formData, { action: "upload_image" });
      }

      setMsg({ type: "success", text: "Elemento actualizado correctamente." });
      setEditModal(null);
      fetchPage(page);
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    } finally {
      setEditLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar este repuesto del catálogo?")) return;
    setMsg(null);
    try {
      await post("businessman_catalog", { action: "delete", id });
      setMsg({ type: "success", text: "Repuesto eliminado del catálogo." });
      setPage(1);
      fetchPage(1);
    } catch (err) {
      setMsg({ type: "error", text: err.message });
    }
  };

  if (loading) return <LoadingState message="Cargando inventario..." />;
  if (error) return <ErrorState message={error} onRetry={loadData} />;

  const API_BASE_URL = "http://localhost/Proyecto_Luna_Avion/Backend/API/";

  return (
    <>
      {msg && (
        <div className={`ds-toast ds-toast--${msg.type}`}>
          <span className="material-symbols-outlined">
            {msg.type === "success" ? "check_circle" : "error"}
          </span>
          {msg.text}
        </div>
      )}

      {showAdd && (
        <div className="ds-panel" style={{ marginBottom: 24 }}>
          <div className="ds-panel-header">
            <h3 className="ds-panel-title">
              <span className="material-symbols-outlined">add_circle</span>
              Agregar Pieza al Catálogo
            </h3>
          </div>
          <form onSubmit={handleAdd} className="bms-form">
            <div className="bms-field-row">
              <div className="bms-field-col" style={{ flex: "2 1 300px" }}>
                <label className="bms-label">Repuesto</label>
                <select className="bms-input" value={addForm.id_replacement} onChange={(e) => setAddForm((f) => ({ ...f, id_replacement: e.target.value }))}>
                  <option value="">Selecciona un repuesto...</option>
                  {available.map((r) => (
                    <option key={r.id} value={r.id}>{r.name} ({r.brand || "—"} - {r.category || "—"})</option>
                  ))}
                </select>
                <span className="field-hint">Selecciona el repuesto genérico que deseas publicar.</span>
              </div>
              <div className="bms-field-col" style={{ flex: "1 1 150px" }}>
                <label className="bms-label">Precio ($)</label>
                <input className="bms-input" type="number" step="0.01" min="0.01" placeholder="0.00" value={addForm.price} onChange={(e) => setAddForm((f) => ({ ...f, price: e.target.value }))} />
                <span className="field-hint">Precio de venta en dólares.</span>
              </div>
            </div>
            <div className="bms-submit-row">
              <button type="submit" className="ds-action-btn">
                <span className="material-symbols-outlined">check</span>
                Agregar al Catálogo
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="ds-panel">
        <div className="ds-panel-header">
          <h3 className="ds-panel-title">
            <span className="material-symbols-outlined">inventory_2</span>
            Tu Catálogo ({meta.total} piezas)
          </h3>
          <button className="ds-action-btn" onClick={() => setShowAdd(!showAdd)}>
            <span className="material-symbols-outlined">add</span>
            {showAdd ? "Cancelar" : "Agregar Pieza"}
          </button>
        </div>
        <div className="ds-table-scroll">
          <table className="ds-table">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Marca</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Calificación</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {catalog.length > 0 ? (
                catalog.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="ds-table-product">
                        {item.image_url ? (
                          <img className="ds-table-product-img" src={API_BASE_URL + item.image_url} alt={item.replacement_name} />
                        ) : (
                          <div className="ds-table-product-img-placeholder">
                            <span className="material-symbols-outlined">image</span>
                          </div>
                        )}
                        <p className="ds-table-product-name">{item.replacement_name}</p>
                      </div>
                    </td>
                    <td>{item.brand || "—"}</td>
                    <td>{item.category || "—"}</td>
                    <td className="ds-table-price">
                      <span>${item.price.toFixed(2)}</span>
                    </td>
                    <td>
                      {item.rating > 0 ? (
                        <div className="ds-table-rating">
                          <StarRating rating={item.rating} size={16} />
                          <span className="ds-table-rating-value">{item.rating.toFixed(1)}</span>
                          <span className="ds-table-rating-count">({item.reviews})</span>
                        </div>
                      ) : "—"}
                    </td>
                    <td>
                      <div className="ds-table-actions">
                        <button
                          onClick={() => openEditModal(item)}
                          className="ds-icon-btn"
                          title="Editar"
                        >
                          <span className="material-symbols-outlined">edit</span>
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="ds-icon-btn ds-icon-btn--danger"
                          title="Eliminar"
                        >
                          <span className="material-symbols-outlined">delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="ds-empty-cell">No tienes piezas publicadas en el catálogo todavía.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {catalog.length > 0 && (
          <div className="ds-pagination-wrap">
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          </div>
        )}
      </div>

      {editModal && (() => {
        const currentInAvailable = available.some(r => r.id === editModal.replacement_id)
        const editOptions = currentInAvailable
          ? available
          : [
              {
                id: editModal.replacement_id,
                name: editModal.replacement_name,
                brand: editModal.brand_name,
                category: editModal.category
              },
              ...available
            ]
        return (
        <div className="ds-modal-overlay" onClick={() => setEditModal(null)}>
          <div className="ds-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ds-modal-header">
              <h3>Editar Elemento del Catálogo</h3>
              <button className="ds-modal-close" onClick={() => setEditModal(null)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form className="ds-modal-form" onSubmit={handleEditSave}>
              <div className="bms-field-row">
                <div className="bms-field-col" style={{ flex: "2 1 300px" }}>
                  <label className="bms-label">Repuesto</label>
                  <select className="bms-input" value={editForm.id_replacement} onChange={(e) => setEditForm({ ...editForm, id_replacement: e.target.value })}>
                    <option value="">Selecciona un repuesto...</option>
                    {editOptions.map((r) => (
                      <option key={r.id} value={r.id}>{r.name} ({r.brand || "—"} - {r.category || "—"})</option>
                    ))}
                  </select>
                  <span className="field-hint">Cambia el repuesto asociado a esta publicación.</span>
                </div>
                <div className="bms-field-col" style={{ flex: "0 1 120px" }}>
                  <label className="bms-label">Precio ($)</label>
                  <input className="bms-input" type="number" step="0.01" min="0.01" value={editForm.price} onChange={(e) => setEditForm({ ...editForm, price: e.target.value })} />
                </div>
              </div>
              <div className="bms-field-row">
                <div className="bms-field-col" style={{ flex: 1 }}>
                  <label className="bms-label">Imagen del Repuesto</label>
                  <div className="inv-file-wrap">
                    {imagePreview ? (
                      <div className="inv-file-preview">
                        <img src={imagePreview} alt="Vista previa" />
                        <button type="button" className="inv-file-remove" onClick={() => { setImageFile(null); setImagePreview(null); if (fileInputRef.current) fileInputRef.current.value = ""; }}>
                          <span className="material-symbols-outlined">close</span>
                        </button>
                      </div>
                    ) : editModal.image_url ? (
                      <div className="inv-file-preview">
                        <img src={API_BASE_URL + editModal.image_url} alt="Imagen actual" />
                        <span className="inv-file-current-label">Actual</span>
                      </div>
                    ) : null}
                    <label className="inv-file-label">
                      <span className="material-symbols-outlined">upload</span>
                      <span>{imageFile ? imageFile.name : "Seleccionar imagen"}</span>
                      <input ref={fileInputRef} type="file" accept="image/jpeg,image/png" className="inv-file-input" onChange={handleImageSelect} />
                    </label>
                    <span className="field-hint">Formatos: JPG, PNG. Máximo 5MB.</span>
                  </div>
                </div>
              </div>
              <div className="bms-submit-row" style={{ justifyContent: "flex-end", gap: 10 }}>
                <button type="button" className="ds-action-btn" style={{ background: "#f8f9ff", color: "#45464d", border: "1px solid #d3e4fe" }} onClick={() => setEditModal(null)}>
                  Cancelar
                </button>
                <button type="submit" className="ds-action-btn" disabled={editLoading}>
                  {editLoading ? "Guardando..." : "Guardar Cambios"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )})()}
    </>
  );
};

export default Inventory;
