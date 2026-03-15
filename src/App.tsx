/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./components/auth/AuthProvider";
import { AppLayout } from "./components/layout/AppLayout";
import { MarketingPage } from "./pages/marketing/MarketingPage";
import { LoginPage } from "./pages/auth/LoginPage";
import { DashboardPage } from "./pages/app/DashboardPage";
import { ProjectPage } from "./pages/app/ProjectPage";
import { SharePage } from "./pages/share/SharePage";
import { motion } from "motion/react";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading)
    return (
      <div className="flex h-screen items-center justify-center bg-neutral-50">
        <motion.div 
          animate={{ rotate: 360 }} 
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="h-8 w-8 border-4 border-emerald-600 border-t-transparent rounded-full"
        />
      </div>
    );
  if (!user) return <Navigate to="/login" replace />;

  return <>{children}</>;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Marketing Routes */}
          <Route path="/" element={<MarketingPage />} />

          {/* Auth Routes */}
          <Route path="/login" element={<LoginPage />} />

          {/* Public Share Routes (No Ads) */}
          <Route path="/share/:token" element={<SharePage />} />

          {/* Protected App Routes */}
          <Route
            element={
              <ProtectedRoute>
                <AppLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/projects" element={<DashboardPage />} />
            <Route path="/projects/:id" element={<ProjectPage />} />
            <Route path="/clients" element={<DashboardPage />} />
            <Route path="/invoices" element={<DashboardPage />} />
            <Route path="/settings" element={<DashboardPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
