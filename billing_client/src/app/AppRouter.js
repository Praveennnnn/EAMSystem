import React from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import AuthLayout from "../layout/AuthLayout";
import AppShell from "../layout/AppShell";
import ProtectedRoute from "./ProtectedRoute";
import LoginPage from "../pages/auth/LoginPage";
import DashboardPage from "../pages/dashboard/DashboardPage";
import AddUsers from "../pages/empUsers/AddUsers";
import AttendancePage from "../pages/attendance/AttendancePage";
import NotFoundPage from "../pages/NotFoundPage";

const AppRouter = () => {
  return (
    <Routes>

      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
      </Route>

      <Route
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <DashboardPage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/add-user" 
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AddUsers />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/attendance" 
          element={
            <ProtectedRoute allowedRoles={["admin", "employee"]}>
              <AttendancePage />
            </ProtectedRoute>
          } 
        />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRouter;
