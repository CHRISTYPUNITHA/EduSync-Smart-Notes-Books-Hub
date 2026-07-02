import React from "react";
import { useContext } from "react";
import { AuthContext } from "../context/AuthProvider";
import { Navigate } from "react-router-dom";

const ProtectRoute = ({ children }) => {
  const { user } = useContext(AuthContext);
  console.log("user", user);

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectRoute;
