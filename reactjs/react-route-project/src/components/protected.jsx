import React from "react";
import { Navigate } from "react-router-dom";

const ProtectPage = ({ children }) => {
  const login = localStorage.getItem("login");
  if (!login) {
    return <Navigate to="/auth/login" />;
  }
  return <div>{children}</div>;
};

export default ProtectPage;
