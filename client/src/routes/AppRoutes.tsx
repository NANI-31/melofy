import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthRoutes } from "./AuthRoutes";

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/auth/login" replace />} />
      <Route path="/auth/*" element={<AuthRoutes />} />
    </Routes>
  );
};
