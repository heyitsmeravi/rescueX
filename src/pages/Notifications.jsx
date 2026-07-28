import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bell,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  Info,
  Clock,
  Filter,
  Trash2
} from 'lucide-react';
import { useIoT } from '../context/useIoT';

const Notifications = () => {
  const { notifications, setNotifications, addToast } = useIoT();
  const [filterCategory, setFilterCategory] = useState('All');

  const handleClearAll = () => {
    setNotifications([]);
    addToast('Cleared all notifications', 'info');
  };

  const filteredNotifs = notifications.filter(n => {
    if (filterCategory === 'All') return true;
    if (filterCategory === 'Emergency') return n.category === 'Emergency' || n.type === 'error';
    if (filterCategory === 'Warning') return n.type === 'warning';
    if (filterCategory === 'Success') return n.type === 'success';
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 glass-card border-blue-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-blue-600/20 text-blue-400 rounded-2xl border border-blue-500/40">
            <Bell className="w-8 h-8 animate-pulse" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white uppercase tracking-wider">
              DISPATCH TIMELINE & NOTIFICATIONS
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Chronological Event Audit Trail from IoT Gateway
            </p>
          </div>
        </div>

        <button
          onClick={handleClearAll}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl border border-slate-700 flex items-center gap-2 transition-all"
        >
          <Trash2 className="w-4 h-4 text-rose-400" /> Clear All Feed
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="p-4 glass-card flex flex-wrap items-center gap-2 text-xs">
        <Filter className="w-4 h-4 text-blue-400 mr-2" />
        {['All', 'Emergency', 'Warning', 'Success'].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-4 py-2 rounded-xl font-extrabold transition-all ${
              filterCategory === cat
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/50'
                : 'bg-slate-950/60 border border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* TIMELINE UI */}
      <div className="glass-card p-6 relative">
        {/* Timeline Center Line */}
        <div className="absolute left-8 top-12 bottom-12 w-0.5 bg-slate-800 hidden sm:block" />

        <div className="space-y-6">
          {filteredNotifs.length > 0 ? (
            filteredNotifs.map((item, idx) => {
              const isError = item.type === 'error' || item.category === 'Emergency';
              const isWarning = item.type === 'warning';
              const isSuccess = item.type === 'success';

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-start gap-4 sm:ml-4 relative"
                >
                  {/* Timeline Badge Dot */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10 font-bold text-xs border ${
                    isError
                      ? 'bg-rose-950 text-rose-400 border-rose-500/60 shadow-lg shadow-rose-950/80 animate-pulse'
                      : isWarning
                      ? 'bg-amber-950 text-amber-400 border-amber-500/60'
                      : 'bg-emerald-950 text-emerald-400 border-emerald-500/60'
                  }`}>
                    {isError ? <ShieldAlert className="w-4 h-4" /> : isWarning ? <AlertTriangle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
                  </div>

                  {/* Event Details Box */}
                  <div className={`flex-1 p-4 rounded-2xl border backdrop-blur-md ${
                    isError
                      ? 'bg-rose-950/30 border-rose-500/30'
                      : isWarning
                      ? 'bg-amber-950/30 border-amber-500/30'
                      : 'bg-slate-950/50 border-slate-800'
                  }`}>
                    <div className="flex items-center justify-between gap-2 border-b border-white/5 pb-2 mb-2">
                      <h4 className="text-sm font-extrabold text-white">{item.title}</h4>
                      <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                        <Clock className="w-3.5 h-3.5 text-blue-400" />
                        <span>{item.time} ({item.date})</span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              );
            })
          ) : (
            <div className="text-center py-12 text-slate-400 text-xs">
              No notifications matching the selected filter.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Notifications;
