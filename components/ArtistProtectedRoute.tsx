import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const ArtistProtectedRoute: React.FC<{ children: React.ReactElement }> = ({
  children,
}) => {
  const { isAuthenticated, currentUser } = useAuth();

  if (!isAuthenticated || !currentUser || currentUser.role !== "artist") {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ArtistProtectedRoute;
