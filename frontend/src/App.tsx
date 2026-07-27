import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { AppLayout } from './components/AppLayout';
import { DashboardPage } from './pages/DashboardPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { AdminPage } from './pages/AdminPage';
import { SettingsPage } from './pages/SettingsPage';
import { ToastContainer } from './components/ToastContainer';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Landing & Auth Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* Authenticated Application Routes */}
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/files" element={<DashboardPage />} />
          <Route path="/recent" element={<DashboardPage />} />
          <Route path="/shared" element={<DashboardPage />} />
          <Route path="/starred" element={<DashboardPage />} />
          <Route path="/folders" element={<DashboardPage />} />
          <Route path="/collections" element={<DashboardPage />} />
          <Route path="/media" element={<DashboardPage />} />
          <Route path="/trash" element={<DashboardPage />} />
          <Route path="/activity" element={<DashboardPage />} />
          <Route path="/notifications" element={<DashboardPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/api" element={<SettingsPage />} />
          <Route path="/integrations" element={<SettingsPage />} />
          <Route path="/security" element={<SettingsPage />} />
          <Route path="/billing" element={<SettingsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/help" element={<SettingsPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
      <ToastContainer />
    </BrowserRouter>
  );
};

export default App;
