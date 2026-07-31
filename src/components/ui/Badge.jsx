import React from 'react';

export const Badge = ({ children, variant = 'blue', pulse = false, className = '' }) => {
  const variantStyles = {
    green: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
    red: 'bg-rose-500/10 border-rose-500/30 text-rose-400',
    amber: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
    blue: 'bg-blue-500/10 border-blue-500/30 text-blue-400',
    indigo: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400',
    slate: 'bg-slate-800/80 border-slate-700 text-slate-300'
  };

  const pulseStyles = {
    green: 'bg-emerald-400',
    red: 'bg-rose-500',
    amber: 'bg-amber-400',
    blue: 'bg-blue-400',
    indigo: 'bg-indigo-400',
    slate: 'bg-slate-400'
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold border transition-all ${
        variantStyles[variant] || variantStyles.blue
      } ${className}`}
    >
      {pulse && (
        <span className={`w-2 h-2 rounded-full ${pulseStyles[variant] || pulseStyles.blue} animate-ping`} />
      )}
      {children}
    </span>
  );
};

export default Badge;
