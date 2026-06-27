import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import BusinessmanLayout from "./components/Layout/BusinessmanLayout";
import BuyerLayout from "./components/Layout/BuyerLayout";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import Login from "./views/Login/Login.jsx";
import Register from "./views/Register/Register.jsx";
import SearchResults from "./views/SearchResults/SearchResults.jsx";
import ProductDetail from "./views/ProductDetail/ProductDetail.jsx";
import Home from "./views/Home/Home.jsx";
import BuyerSettings from "./views/Settings/BuyerSettings.jsx";
import BusinessmanDashboard from "./views/Dashboard/BusinessmanDashboard.jsx";
import CustomerReviews from "./views/Dashboard/CustomerReviews.jsx";
import Inventory from "./views/Dashboard/Inventory.jsx";
import BusinessmanReports from "./views/Dashboard/BusinessmanReports.jsx";
import BusinessmanSettings from "./views/Dashboard/BusinessmanSettings.jsx";
import AdminDashboard from "./views/Admin/AdminDashboard.jsx";
import AdminSettings from "./views/Admin/AdminSettings.jsx";

const App = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/pieza/:id" element={<ProductDetail />} />
        <Route
          path="/ajustes/comprador"
          element={
            <ProtectedRoute allowedRole="buyer">
              <BuyerLayout><BuyerSettings /></BuyerLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/vendedor"
          element={
            <ProtectedRoute allowedRole="businessman">
              <BusinessmanLayout><BusinessmanDashboard /></BusinessmanLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/vendedor/inventario"
          element={
            <ProtectedRoute allowedRole="businessman">
              <BusinessmanLayout><Inventory /></BusinessmanLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/vendedor/reviews"
          element={
            <ProtectedRoute allowedRole="businessman">
              <BusinessmanLayout><CustomerReviews /></BusinessmanLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/vendedor/reportes"
          element={
            <ProtectedRoute allowedRole="businessman">
              <BusinessmanLayout><BusinessmanReports /></BusinessmanLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/vendedor/configuracion"
          element={
            <ProtectedRoute allowedRole="businessman">
              <BusinessmanLayout><BusinessmanSettings /></BusinessmanLayout>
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
        <Route
          path="/dashboard/admin/configuracion"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminSettings />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
};

export default App;
