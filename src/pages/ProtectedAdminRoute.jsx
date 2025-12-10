// src/components/ProtectedAdminRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedAdminRoute = ({ children }) => {
  const token = localStorage.getItem("adminToken");
  const role = localStorage.getItem("role");

  if (!token || role !== "admin") {
    // Redirect non-admins to home
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedAdminRoute;
