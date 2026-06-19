import { Navigate } from "react-router-dom";

const DASHBOARD_PATHS = {
  buyer: "/dashboard/comprador",
  businessman: "/dashboard/vendedor",
  admin: "/dashboard/admin",
};

const ProtectedRoute = ({ children, allowedRole }) => {
  const userType = localStorage.getItem("user_type");
  const userId = localStorage.getItem("user_id");

  if (!userType || !userId) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && userType !== allowedRole) {
    const redirect = DASHBOARD_PATHS[userType] || "/";
    return <Navigate to={redirect} replace />;
  }

  return children;
};

export { DASHBOARD_PATHS };
export default ProtectedRoute;
