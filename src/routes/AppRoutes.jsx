import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Dashboard from '../pages/Dashboard';
import LiveMonitoring from '../pages/LiveMonitoring';
import TelemetryHistory from '../pages/TelemetryHistory';
import AccidentHistory from '../pages/AccidentHistory';
import Analytics from '../pages/Analytics';
import MLPage from '../pages/MLPage';
import Devices from '../pages/Devices';
import Settings from '../pages/Settings';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="live-monitoring" element={<LiveMonitoring />} />
        <Route path="telemetry-history" element={<TelemetryHistory />} />
        <Route path="accident-history" element={<AccidentHistory />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="ml" element={<MLPage />} />
        <Route path="devices" element={<Devices />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
