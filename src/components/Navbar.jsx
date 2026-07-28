import React, { useState, useEffect } from 'react';
import {
  Search,
  Bell,
  Moon,
  Sun,
  Menu,
  ShieldAlert,
  Clock,
  Calendar,
  CheckCircle,
  AlertTriangle,
  X,
  Radio
} from 'lucide-react';
import { useIoT } from '../context/useIoT';
import { Link } from 'react-router-dom';
import ConnectionStatusBadge from './ConnectionStatusBadge';

const Navbar = ({ onMobileMenuClick, isCollapsed }) => {
  const {
    notifications,
    searchQuery,
    setSearchQuery,
    triggerAccident,
    connectionStatus
  } = useIoT();

  const [currentTime, setCurrentTime] = useState(new Date());
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header
      className={`sticky top-0 z-30 min-h-20 py-3 bg-slate-900/85 backdrop-blur-xl border-b border-slate-800/80 px-4 lg:px-8 flex flex-wrap items-center justify-between gap-3 transition-all duration-300 ${
        isCollapsed ? 'lg:ml-20' : 'lg:ml-64'
      }`}
    >
      {/* Left Section: Mobile Menu + Search */}
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <button
          onClick={onMobileMenuClick}
          className="lg:hidden p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Global Search */}
        <div className="relative w-full hidden sm:block">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search alerts, contacts, sensors, vehicle stats..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-950/60 border border-slate-800 rounded-xl text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Multi-level IoT Connection Status Badge Bar */}
      <div className="hidden 2xl:block">
        <ConnectionStatusBadge />
      </div>

      {/* Right Section: Clock, Bell, Profile */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Realtime Clock & Date Display */}
        <div className="hidden xl:flex items-center gap-4 px-3.5 py-1.5 bg-slate-950/60 rounded-xl border border-slate-800/80 font-mono text-xs text-slate-300">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-blue-400" />
            <span>{currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
          </div>
          <span className="text-slate-700">|</span>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-indigo-400" />
            <span>{currentTime.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}</span>
          </div>
        </div>

        {/* Test Trigger Accident Quick Button */}
        <button
          onClick={() => triggerAccident('Critical')}
          className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-rose-600/20 text-rose-400 border border-rose-500/40 rounded-xl text-xs font-bold hover:bg-rose-600/30 transition-all text-glow-red"
        >
          <ShieldAlert className="w-4 h-4" />
          Test SOS
        </button>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => {
              setIsNotifOpen(!isNotifOpen);
              setIsProfileOpen(false);
            }}
            className="relative p-2.5 bg-slate-950/60 border border-slate-800 rounded-xl text-slate-300 hover:text-white hover:border-slate-700 transition-all"
          >
            <Bell className="w-4 h-4" />
            {notifications.length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white rounded-full text-[10px] font-extrabold flex items-center justify-center animate-pulse border-2 border-slate-900">
                {notifications.length}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {isNotifOpen && (
            <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-4 z-50 animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <h4 className="text-sm font-extrabold text-white flex items-center gap-2">
                  <Bell className="w-4 h-4 text-blue-400" />
                  Live Dispatch Feed
                </h4>
                <span className="text-[10px] font-bold px-2 py-0.5 bg-blue-500/20 text-blue-400 rounded-full">
                  {notifications.length} Alerts
                </span>
              </div>

              <div className="mt-3 space-y-2.5 max-h-72 overflow-y-auto pr-1">
                {notifications.slice(0, 5).map((n) => (
                  <div
                    key={n.id || Math.random()}
                    className={`p-3 rounded-xl border text-xs flex items-start gap-3 ${
                      n.type === 'error'
                        ? 'bg-rose-950/40 border-rose-500/30 text-rose-200'
                        : n.type === 'warning'
                        ? 'bg-amber-950/40 border-amber-500/30 text-amber-200'
                        : 'bg-slate-950/60 border-slate-800 text-slate-300'
                    }`}
                  >
                    {n.type === 'error' ? (
                      <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    ) : (
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div className="font-bold text-white leading-snug">{n.title}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">{n.description}</div>
                      <div className="text-[9px] font-mono text-slate-500 mt-1">{n.time}</div>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                to="/notifications"
                onClick={() => setIsNotifOpen(false)}
                className="block text-center mt-3 pt-2 text-xs font-bold text-blue-400 hover:text-blue-300 border-t border-slate-800"
              >
                View Full Alert Timeline →
              </Link>
            </div>
          )}
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="p-2.5 bg-slate-950/60 border border-slate-800 rounded-xl text-slate-300 hover:text-white hover:border-slate-700 transition-all"
        >
          {isDarkMode ? <Moon className="w-4 h-4 text-blue-400" /> : <Sun className="w-4 h-4 text-amber-400" />}
        </button>

        {/* User Profile */}
        <div className="relative">
          <button
            onClick={() => {
              setIsProfileOpen(!isProfileOpen);
              setIsNotifOpen(false);
            }}
            className="flex items-center gap-2.5 p-1.5 pr-3 bg-slate-950/60 border border-slate-800 rounded-xl hover:border-slate-700 transition-all"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center font-bold text-xs text-white shadow-md">
              AV
            </div>
            <div className="hidden lg:flex flex-col text-left">
              <span className="text-xs font-bold text-slate-200">Alex Vance</span>
              <span className="text-[10px] text-slate-400">Chief Safety Dispatcher</span>
            </div>
          </button>

          {isProfileOpen && (
            <div className="absolute right-0 mt-3 w-56 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-3 z-50 text-xs">
              <div className="p-2 border-b border-slate-800">
                <p className="font-bold text-white">Officer Alex Vance</p>
                <p className="text-[10px] text-slate-400">Station #402 - Emergency Operations</p>
              </div>
              <div className="py-2 space-y-1">
                <Link
                  to="/settings"
                  onClick={() => setIsProfileOpen(false)}
                  className="block px-3 py-2 text-slate-300 hover:bg-slate-800 rounded-lg"
                >
                  System Settings
                </Link>
                <Link
                  to="/about"
                  onClick={() => setIsProfileOpen(false)}
                  className="block px-3 py-2 text-slate-300 hover:bg-slate-800 rounded-lg"
                >
                  About Platform
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
