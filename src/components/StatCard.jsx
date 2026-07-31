import React from 'react';
import { Card } from './ui/Card';

const StatCard = ({ title, value, unit, icon: Icon, color = 'blue', subtitle, trend }) => {
  const colorStyles = {
    green: { icon: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30', text: 'text-emerald-400', border: 'emerald' },
    red: { icon: 'text-rose-400 bg-rose-500/10 border-rose-500/30', text: 'text-rose-400', border: 'rose' },
    amber: { icon: 'text-amber-400 bg-amber-500/10 border-amber-500/30', text: 'text-amber-400', border: 'amber' },
    blue: { icon: 'text-blue-400 bg-blue-500/10 border-blue-500/30', text: 'text-blue-400', border: 'blue' },
    indigo: { icon: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30', text: 'text-indigo-400', border: 'blue' },
    purple: { icon: 'text-purple-400 bg-purple-500/10 border-purple-500/30', text: 'text-purple-400', border: 'blue' },
  };

  const style = colorStyles[color] || colorStyles.blue;

  return (
    <Card border={style.border} className="flex flex-col justify-between space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 font-mono">
          {title}
        </span>
        {Icon && (
          <div className={`p-2 rounded-xl border ${style.icon}`}>
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      <div className="flex items-baseline gap-2 font-mono">
        <span className={`text-2xl font-black tracking-tight ${style.text}`}>
          {value}
        </span>
        {unit && <span className="text-xs font-semibold text-slate-400">{unit}</span>}
      </div>

      {subtitle && (
        <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[10px] font-mono text-slate-400">
          <span className="truncate">{subtitle}</span>
          {trend && <span className="text-emerald-400 font-bold">{trend}</span>}
        </div>
      )}
    </Card>
  );
};

export default StatCard;
