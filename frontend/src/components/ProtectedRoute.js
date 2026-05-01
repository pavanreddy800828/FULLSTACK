import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  // 🔒 If not logged in → go to login
  if (!token) {
    return <Navigate to="/" />;
  }

  return children;
}