import React from 'react';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, unit, icon: Icon, color = 'blue', subtitle, trend, isAlert }) => {
  const colorClasses = {
    blue: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
    red: 'text-rose-400 bg-rose-500/10 border-rose-500/30',
    green: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    amber: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
    purple: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
    cyan: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30'
  };

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className={`glass-card p-5 relative overflow-hidden ${
        isAlert ? 'border-rose-500/60 bg-rose-950/20' : ''
      }`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{title}</p>
          <div className="flex items-baseline gap-1.5 mt-2">
            <span className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight font-mono">
              {value}
            </span>
            {unit && <span className="text-xs font-bold text-slate-400">{unit}</span>}
          </div>
          {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
        </div>

        {Icon && (
          <div className={`p-3 rounded-xl border ${colorClasses[color] || colorClasses.blue}`}>
            <Icon className="w-6 h-6" />
          </div>
        )}
      </div>

      {trend && (
        <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between text-xs">
          <span className="text-slate-400">Trend Status</span>
          <span className={`font-semibold ${trend.startsWith('+') ? 'text-emerald-400' : 'text-slate-300'}`}>
            {trend}
          </span>
        </div>
      )}
    </motion.div>
  );
};

export default StatCard;
