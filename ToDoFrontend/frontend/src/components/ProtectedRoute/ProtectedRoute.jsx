import React, { useContext } from "react";
import { StoreContext } from "../../context/StoreContext";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const { token } = useContext(StoreContext);//token globalcontext se aa raha hai 

  // fallback: localStorage se bhi check karo
  const storedToken = localStorage.getItem("token");

  if (!token && !storedToken) {
    return <Navigate to="/Login" replace />;
  }

  return children;
};

export default ProtectedRoute;