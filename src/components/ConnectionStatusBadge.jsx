import React from 'react';
import { Wifi, Server, Cpu, Radio, Globe, ShieldCheck, Database, Brain } from 'lucide-react';
import { useIoT } from '../context/useIoT';

const ConnectionStatusBadge = () => {
  const { connectionStatus } = useIoT();

  const items = [
    { label: 'Frontend UI', active: connectionStatus.frontend, icon: Globe },
    { label: 'Backend API', active: connectionStatus.backend, icon: Server },
    { label: 'Socket.IO', active: connectionStatus.socket, icon: Wifi },
    { label: 'IoT Device', active: connectionStatus.iotDevice, icon: Cpu },
    { label: 'GPS Lock', active: connectionStatus.gps, icon: ShieldCheck },
    { label: 'MongoDB', active: connectionStatus.backend, icon: Database },
    { label: 'ML Engine', active: connectionStatus.backend, icon: Brain },
    { label: 'Internet', active: connectionStatus.internet, icon: Globe },
  ];

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 p-3 bg-slate-950/80 rounded-2xl border border-slate-800/80 text-[11px] font-mono shadow-inner">
      <div className="flex flex-wrap items-center gap-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-xl border transition-all ${
                item.active
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 font-semibold'
                  : 'bg-rose-500/10 border-rose-500/30 text-rose-400 font-semibold'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${item.active ? 'bg-emerald-400 animate-ping' : 'bg-rose-500'}`} />
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </div>
          );
        })}
      </div>

      <div className="text-[10px] text-slate-400 font-mono px-2 py-1 bg-slate-900 rounded-lg border border-slate-800">
        Latency: <span className="text-emerald-400 font-bold">{connectionStatus.latency || 24} ms</span>
      </div>
    </div>
  );
};

export default ConnectionStatusBadge;
