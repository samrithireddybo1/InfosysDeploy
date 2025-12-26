// components/PrivateRoute.js
import React from "react";
import { Navigate } from "react-router-dom";

import { getRolesFromToken } from "../utils/jwt";

const PrivateRoute = ({ children, allowedRoles = [] }) => {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!user || !user.token) return <Navigate to="/login" />;

  // Derive roles from JWT token for stronger verification
  const roles = getRolesFromToken(user.token);

  if (allowedRoles.length > 0) {
    const allowed = allowedRoles.map(r => r.toLowerCase());
    const match = roles.some((role) => allowed.includes(role));
    if (!match) return <Navigate to="/unauthorized" />;
  }

  return children;
};

export default PrivateRoute;
