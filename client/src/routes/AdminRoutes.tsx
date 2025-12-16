import React from "react";
import { Routes, Route } from "react-router-dom";

export const AdminRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/admin" element={<div>Admin</div>} />
    </Routes>
  );
};
