import { useState } from "react";
import AdminReplacementTab from "./AdminReplacementTab";
import AdminBrandTab from "./AdminBrandTab";
import AdminCategoryTab from "./AdminCategoryTab";
import AdminCriticalityTab from "./AdminCriticalityTab";
import AdminModelTab from "./AdminModelTab";
import AdminCompatibilityTab from "./AdminCompatibilityTab";
import "./AdminCatalog.css";

const TABS = [
  { key: "replacements", label: "Repuestos" },
  { key: "brands", label: "Marcas" },
  { key: "categories", label: "Categorías" },
  { key: "criticalities", label: "Criticidad" },
  { key: "models", label: "Modelos" },
  { key: "compatibilities", label: "Compatibilidades" },
];

const AdminCatalog = () => {
  const [tab, setTab] = useState("replacements");

  const renderTab = () => {
    switch (tab) {
      case "replacements":
        return <AdminReplacementTab />;
      case "brands":
        return <AdminBrandTab />;
      case "categories":
        return <AdminCategoryTab />;
      case "criticalities":
        return <AdminCriticalityTab />;
      case "models":
        return <AdminModelTab />;
      case "compatibilities":
        return <AdminCompatibilityTab />;
      default:
        return null;
    }
  };

  return (
    <div className="adc-page">
      <div className="adc-header">
        <h2 className="adc-title">Catálogo de Repuestos</h2>
      </div>

      <div className="adc-tabs">
        {TABS.map((t) => (
          <button
            key={t.key}
            className={`adc-tab ${tab === t.key ? "active" : ""}`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="adc-tab-content">
        {renderTab()}
      </div>
    </div>
  );
};

export default AdminCatalog;
