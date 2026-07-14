import { Navigate } from "react-router-dom";

const ROLE_HIERARCHY = ["buyer", "businessman", "admin"];

const DASHBOARD_PATHS = {
  buyer: "/",
  businessman: "/dashboard/vendedor",
  admin: "/dashboard/admin",
};

function hasAccess(userType, allowedRole) {
  if (!allowedRole) return true;
  const userLevel = ROLE_HIERARCHY.indexOf(userType);
  const requiredLevel = ROLE_HIERARCHY.indexOf(allowedRole);
  return userLevel >= requiredLevel;
}

const ProtectedRoute = ({ children, allowedRole }) => {
  const userType = localStorage.getItem("user_type");
  const userId = localStorage.getItem("user_id");

  if (!userType || !userId) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && !hasAccess(userType, allowedRole)) {
    const redirect = DASHBOARD_PATHS[userType] || "/";
    return <Navigate to={redirect} replace />;
  }

  return children;
};

export { DASHBOARD_PATHS };
export default ProtectedRoute;
