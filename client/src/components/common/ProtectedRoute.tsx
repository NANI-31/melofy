import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks";

interface Props {
  children: React.JSX.Element;
  role?: "user" | "artist" | "admin";
}

const ProtectedRoute = ({ children, role }: Props) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" />;

  if (role && user?.role !== role) return <Navigate to="/" />;

  return children;
};

export default ProtectedRoute;
