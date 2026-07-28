import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import FloatingEmergencyBtn from '../components/FloatingEmergencyBtn';
import EmergencyModal from '../components/EmergencyModal';
import ToastNotification from '../components/ToastNotification';
import { useIoT } from '../context/useIoT';

const MainLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { isAccidentActive } = useIoT();

  return (
    <div className={`min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans transition-colors duration-500 ${
      isAccidentActive ? 'animate-red-overlay' : ''
    }`}>
      {/* Toast Overlay */}
      <ToastNotification />

      {/* Sidebar Navigation */}
      <Sidebar
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      {/* Topbar */}
      <Navbar
        isCollapsed={isCollapsed}
        onMobileMenuClick={() => setIsMobileOpen(true)}
      />

      {/* Main Content Viewport */}
      <main
        className={`flex-1 p-4 sm:p-6 lg:p-8 transition-all duration-300 ${
          isCollapsed ? 'lg:ml-20' : 'lg:ml-64'
        }`}
      >
        <div className="max-w-[1700px] mx-auto space-y-6">
          <Outlet />
        </div>
      </main>

      {/* Floating Emergency Button & Emergency Modal */}
      <FloatingEmergencyBtn />
      <EmergencyModal />
    </div>
  );
};

export default MainLayout;
