import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import ProtectedRoute, { DASHBOARD_PATHS } from "./components/ProtectedRoute/ProtectedRoute";
import Login from "./views/Login/Login.jsx";
import Register from "./views/Register/Register.jsx";
import SearchResults from "./views/SearchResults/SearchResults.jsx";
import ProductDetail from "./views/ProductDetail/ProductDetail.jsx";
import Home from "./views/Home/Home.jsx";
import BuyerSettings from "./views/Settings/BuyerSettings.jsx";
import BusinessmanDashboard from "./views/Dashboard/BusinessmanDashboard.jsx";
import AdminDashboard from "./views/Dashboard/AdminDashboard.jsx";

const RootRedirect = () => {
  const userType = localStorage.getItem("user_type");
  if (userType && DASHBOARD_PATHS[userType]) {
    return <Navigate to={DASHBOARD_PATHS[userType]} replace />;
  }
  return <Navigate to="/login" replace />;
};

const App = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/pieza/:id" element={<ProductDetail />} />
        <Route
          path="/dashboard/comprador"
          element={
            <ProtectedRoute allowedRole="buyer">
              <Home />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ajustes/comprador"
          element={
            <ProtectedRoute allowedRole="buyer">
              <BuyerSettings />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/vendedor"
          element={
            <ProtectedRoute allowedRole="businessman">
              <BusinessmanDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/admin"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
};

export default App;
