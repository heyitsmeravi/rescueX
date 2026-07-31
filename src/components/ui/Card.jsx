import React from 'react';

export const Card = ({ children, className = '', border = 'default', hover = true }) => {
  const borderStyles = {
    default: 'border-slate-800/80 hover:border-slate-700',
    blue: 'border-blue-500/30 hover:border-blue-500/50',
    emerald: 'border-emerald-500/30 hover:border-emerald-500/50',
    rose: 'border-rose-500/30 hover:border-rose-500/50',
    amber: 'border-amber-500/30 hover:border-amber-500/50'
  };

  return (
    <div
      className={`glass-card p-6 rounded-2xl border transition-all duration-300 ${borderStyles[border] || borderStyles.default} ${
        hover ? 'hover:shadow-xl hover:-translate-y-0.5' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
