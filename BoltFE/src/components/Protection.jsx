// components/ProtectedRoute.jsx
import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import authService from "../api/authService";

const ProtectedRoute = ({ element: Component, allowedRoles }) => {
  const [isAuthorized, setIsAuthorized] = useState(null);
  
  useEffect(() => {
    const decoded = authService.getDecodedToken();
    const userRole = decoded?.role;
    setIsAuthorized(userRole && allowedRoles.includes(userRole));
  }, [allowedRoles]);

  // Show nothing while checking authorization
  if (isAuthorized === null) {
    return null;
  }

  // Redirect if not authorized
  if (!isAuthorized) {
    return <Navigate to="/" replace />;
  }

  // Render component if authorized
  return <Component />;
};

export default ProtectedRoute;
