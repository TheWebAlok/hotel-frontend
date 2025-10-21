// src/ProtectedRoute.js
import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import { toast } from "react-toastify";

const ProtectedRoute = ({ children, role }) => {
  const { user } = useAuth();

  if (!user.isLoggedIn) {
    toast.error("Please login first!", { position: "top-right", autoClose: 3000 });
    return <Navigate to="/login" />;
  }

  if (role && user.role !== role) {
    toast.error("You are not authorized to access this page!", {
      position: "top-right",
      autoClose: 3000,
    });
    return <Navigate to="/unauthorized" />;
  }

  return children;
};

export default ProtectedRoute;
