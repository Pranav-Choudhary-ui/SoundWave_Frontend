import { Navigate } from "react-router-dom";
import { useAuth } from "@/state/useAuth";

export function RouteGuard({ children, requiredRole }) {
  const { isAuthenticated, role } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole && role !== requiredRole) {
    return <ForbiddenScreen />;
  }

  return <>{children}</>;
}

function ForbiddenScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-900 via-gray-950 to-black">
      <div className="text-center space-y-4">
        <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-red-500/10 mb-2">
          <svg className="h-10 w-10 text-red-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-white">403 — Forbidden</h1>
        <p className="text-gray-400 max-w-md">You don't have permission to access this page.</p>
        <a
          href="/"
          className="inline-block mt-4 px-6 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-lg transition-colors font-medium"
        >
          Go Home
        </a>
      </div>
    </div>
  );
}