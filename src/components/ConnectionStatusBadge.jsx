import React from 'react';
import { Wifi, Server, Cpu, Radio, Globe, ShieldCheck } from 'lucide-react';
import { useIoT } from '../context/useIoT';

const ConnectionStatusBadge = () => {
  const { connectionStatus } = useIoT();

  const items = [
    { label: 'Frontend', active: connectionStatus.frontend, icon: Globe },
    { label: 'Backend', active: connectionStatus.backend, icon: Server },
    { label: 'IoT Device', active: connectionStatus.iotDevice, icon: Cpu },
    { label: 'MQTT', active: connectionStatus.mqtt, icon: Radio },
    { label: 'Socket', active: connectionStatus.socket, icon: Wifi },
    { label: 'GPS Lock', active: connectionStatus.gps, icon: ShieldCheck },
    { label: 'Internet', active: connectionStatus.internet, icon: Globe },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2 p-2 bg-slate-950/80 rounded-2xl border border-slate-800 text-[11px] font-mono">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.label}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl border ${
              item.active
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 font-semibold'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-400 font-semibold'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${item.active ? 'bg-emerald-400 animate-ping' : 'bg-rose-500'}`} />
            <Icon className="w-3 h-3" />
            <span>{item.label}</span>
          </div>
        );
      })}
    </div>
  );
};

export default ConnectionStatusBadge;
