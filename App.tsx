import React from "react";
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import LoginPage from "./pages/LoginPage";
import DashboardLayout from "./pages/DashboardLayout";
import ArtistManagementPage from "./pages/ArtistManagementPage";
import ArtistDashboard from "./pages/ArtistDashboard";
import ArtistProtectedRoute from "./components/ArtistProtectedRoute";
import StaffManagementPage from "./pages/StaffManagementPage";
import ShowManagementPage from "./pages/ShowManagementPage";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/shows" replace />} />
            <Route path="artists" element={<ArtistManagementPage />} />
            <Route path="staff" element={<StaffManagementPage />} />
            <Route path="shows" element={<ShowManagementPage />} />
          </Route>

          {/* Artist-facing dashboard (protected for artist role) */}
          <Route
            path="/artist"
            element={
              <ArtistProtectedRoute>
                <ArtistDashboard />
              </ArtistProtectedRoute>
            }
          />
        </Routes>
      </HashRouter>
    </AuthProvider>
  );
}

export default App;
