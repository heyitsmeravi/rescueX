import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Activity,
  History,
  AlertOctagon,
  BarChart3,
  Brain,
  HardDrive,
  Settings,
  ChevronLeft,
  ChevronRight,
  Radio,
  X
} from 'lucide-react';
import { useIoT } from '../context/useIoT';

const Sidebar = ({ isCollapsed, setIsCollapsed, isMobileOpen, setIsMobileOpen }) => {
  const { isAccidentActive } = useIoT();
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/live-monitoring', label: 'Live Monitoring', icon: Activity },
    { path: '/telemetry-history', label: 'Telemetry History', icon: History },
    { path: '/accident-history', label: 'Accident History', icon: AlertOctagon },
    { path: '/analytics', label: 'Analytics', icon: BarChart3 },
    { path: '/ml', label: 'Machine Learning', icon: Brain },
    { path: '/devices', label: 'Devices', icon: HardDrive },
    { path: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 bg-slate-900/95 backdrop-blur-xl border-r border-slate-800 flex flex-col justify-between transition-all duration-300 ${
          isCollapsed ? 'w-20' : 'w-64'
        } ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div>
          <div className="flex items-center justify-between h-20 px-3 border-b border-slate-800/80">
            <NavLink to="/" className="flex items-center gap-3 overflow-hidden">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center font-black text-white shrink-0 shadow-lg ${
                isAccidentActive
                  ? 'bg-gradient-to-br from-rose-500 to-red-700 animate-pulse shadow-rose-950/80'
                  : 'bg-gradient-to-br from-blue-600 to-indigo-700 shadow-blue-950/80'
              }`}>
                {isAccidentActive ? <AlertOctagon className="w-5 h-5 animate-spin" /> : <Radio className="w-5 h-5" />}
              </div>
              {!isCollapsed && (
                <div className="flex flex-col truncate">
                  <span className="font-black tracking-wider text-sm bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent uppercase">
                    IOT OPERATOR
                  </span>
                  <span className="text-[10px] font-bold tracking-widest text-blue-400 uppercase">
                    Fleet Safety Portal
                  </span>
                </div>
              )}
            </NavLink>

            {/* Mobile Close Button */}
            <button
              onClick={() => setIsMobileOpen(false)}
              className="lg:hidden p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Desktop Collapse Toggle */}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden lg:flex p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800/80"
            >
              {isCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>
          </div>

          {/* Active Emergency Status Banner */}
          {isAccidentActive && (
            <NavLink
              to="/accident-history"
              className="m-2 p-2.5 bg-gradient-to-r from-rose-600 to-red-700 rounded-xl flex items-center justify-center gap-2 text-white font-extrabold shadow-lg shadow-rose-950/80 animate-pulse border border-rose-400/50"
            >
              <AlertOctagon className="w-5 h-5 shrink-0" />
              {!isCollapsed && <span className="text-xs tracking-wider truncate">ALARM ACTIVE</span>}
            </NavLink>
          )}

          {/* Navigation Links */}
          <nav className="p-2 space-y-1 overflow-y-auto max-h-[calc(100vh-200px)]">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileOpen(false)}
                  className={`flex items-center rounded-xl transition-all duration-200 group relative ${
                    isActive
                      ? 'bg-blue-600/20 text-blue-400 font-bold border border-blue-500/40 shadow-lg shadow-blue-950/40'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 font-medium'
                  }`}
                >
                  {/* Perfectly Centered Icon Wrapper */}
                  <div className="w-12 h-12 flex items-center justify-center shrink-0">
                    <Icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${
                      isActive ? 'text-blue-400' : 'text-slate-400 group-hover:text-slate-200'
                    }`} />
                  </div>

                  {!isCollapsed && (
                    <span className="text-xs tracking-wide truncate pr-3">{item.label}</span>
                  )}

                  {/* Tooltip on Collapsed Hover */}
                  {isCollapsed && (
                    <div className="absolute left-full ml-3 px-3 py-1.5 bg-slate-900 text-white text-xs font-semibold rounded-lg shadow-xl border border-slate-800 whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50">
                      {item.label}
                    </div>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-slate-800/80 bg-slate-950/40">
          {!isCollapsed ? (
            <div className="flex items-center gap-3 p-2 bg-slate-900/80 rounded-xl border border-slate-800">
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs border border-emerald-500/40">
                IoT
              </div>
              <div className="flex flex-col text-xs">
                <span className="font-semibold text-slate-200">Operator Portal</span>
                <span className="text-[10px] text-emerald-400">Monitoring Active</span>
              </div>
            </div>
          ) : (
            <div className="flex justify-center">
              <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
            </div>
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
