import React from 'react';
import { ShieldCheck, ShieldAlert, Wifi, WifiOff } from 'lucide-react';

export const StatusBadge = ({ isAccident, isOnline }) => {
  if (isAccident) {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-rose-500/20 text-rose-400 border border-rose-500/60 text-glow-red animate-pulse">
        <ShieldAlert className="w-3.5 h-3.5" />
        ACCIDENT DETECTED
      </span>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/40">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
        Vehicle Safe
      </span>
      {isOnline !== undefined && (
        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
          isOnline
            ? 'bg-blue-500/10 text-blue-400 border-blue-500/30'
            : 'bg-slate-800 text-slate-400 border-slate-700'
        }`}>
          {isOnline ? <Wifi className="w-3 h-3 text-blue-400" /> : <WifiOff className="w-3 h-3 text-slate-400" />}
          {isOnline ? 'Online' : 'Offline'}
        </span>
      )}
    </div>
  );
};

export default StatusBadge;
