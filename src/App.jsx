import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "@/state/useAuth";

// Route guards
import { RouteGuard } from "@/routes/RouteGuard";
import { PublicRoute } from "@/routes/PublicRoute";

// Layout
import { Layout } from "@/components/Layout";

// Public pages
import { LoginPage } from "@/pages/LoginPage";
import { RegisterPage } from "@/pages/RegisterPage";

// User pages
import { MusicListPage } from "@/pages/user/MusicListPage";
import { AlbumsListPage } from "@/pages/user/AlbumsListPage";
import { AlbumDetailPage } from "@/pages/user/AlbumDetailPage";

// Artist pages
import { ArtistDashboard } from "@/pages/artist/ArtistDashboard";
import { UploadMusicPage } from "@/pages/artist/UploadMusicPage";
import { CreateAlbumPage } from "@/pages/artist/CreateAlbumPage";

function AppRoutes() {
  const { isAuthenticated, role } = useAuth();

  return (
    <Routes>
      {/* Public routes */}
      <Route
        path="/login"
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicRoute>
            <RegisterPage />
          </PublicRoute>
        }
      />

      {/* User routes */}
      <Route
        path="/dashboard"
        element={
          <RouteGuard requiredRole="user">
            <Layout>
              <MusicListPage />
            </Layout>
          </RouteGuard>
        }
      />
      <Route
        path="/dashboard/albums"
        element={
          <RouteGuard requiredRole="user">
            <Layout>
              <AlbumsListPage />
            </Layout>
          </RouteGuard>
        }
      />
      <Route
        path="/dashboard/albums/:albumId"
        element={
          <RouteGuard requiredRole="user">
            <Layout>
              <AlbumDetailPage />
            </Layout>
          </RouteGuard>
        }
      />

      {/* Artist routes */}
      <Route
        path="/artist"
        element={
          <RouteGuard requiredRole="artist">
            <Layout>
              <ArtistDashboard />
            </Layout>
          </RouteGuard>
        }
      />
      <Route
        path="/artist/upload"
        element={
          <RouteGuard requiredRole="artist">
            <Layout>
              <UploadMusicPage />
            </Layout>
          </RouteGuard>
        }
      />
      <Route
        path="/artist/album"
        element={
          <RouteGuard requiredRole="artist">
            <Layout>
              <CreateAlbumPage />
            </Layout>
          </RouteGuard>
        }
      />

      {/* Root redirect */}
      <Route
        path="/"
        element={
          isAuthenticated ? (
            <Navigate to={role === "artist" ? "/artist" : "/dashboard"} replace />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      {/* Catch all */}
      <Route
        path="*"
        element={
          <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black flex items-center justify-center">
            <div className="text-center space-y-4">
              <h1 className="text-6xl font-bold text-white">404</h1>
              <p className="text-gray-400">Page not found</p>
              <a href="/" className="inline-block mt-4 px-6 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-lg transition-colors font-medium">
                Go Home
              </a>
            </div>
          </div>
        }
      />
    </Routes>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
