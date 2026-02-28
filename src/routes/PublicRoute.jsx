import { Navigate } from "react-router-dom";
import { useAuth } from "@/state/useAuth";

export function PublicRoute({ children }) {
  const { isAuthenticated, role } = useAuth();

  if (isAuthenticated) {
    return <Navigate to={role === "artist" ? "/artist" : "/dashboard"} replace />;
  }

  return <>{children}</>;
}
