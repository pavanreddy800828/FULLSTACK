import { Navigate } from "react-router-dom";

export default function PublicRoute({ children }) {
  const token = localStorage.getItem("token");

  // 🔥 If already logged in → block login/register
  if (token) {
    return <Navigate to="/home" />;
  }

  return children;
}