import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, requiredRole }) {

  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  try {

    // JWT = header.payload.signature
    const payload = JSON.parse(
      atob(token.split(".")[1])
    );

    const role = payload.role;

    console.log("USER ROLE:", role);

    // If a specific role is required
    if (requiredRole && role !== requiredRole) {

      if (role === "ADMIN") {
        return <Navigate to="/admin" replace />;
      }

      return <Navigate to="/dashboard" replace />;
    }

    return children;

  } catch (error) {

    console.error("INVALID TOKEN:", error);

    localStorage.removeItem("token");

    return <Navigate to="/login" replace />;
  }
}

export default ProtectedRoute;