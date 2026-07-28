import React, { useState, useEffect } from 'react';
import { HardDrive, Cpu, Radio, RotateCcw, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { deviceService } from '../api/deviceService';
import { useIoT } from '../context/useIoT';

const Devices = () => {
  const { isOnline, telemetry } = useIoT();
  const [device, setDevice] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    deviceService.getLiveDeviceStatus().then(d => {
      setDevice(d);
      setLoading(false);
    });
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 glass-card border-blue-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-blue-600/20 text-blue-400 rounded-2xl border border-blue-500/40">
            <HardDrive className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white uppercase tracking-wider">
              REGISTERED HARDWARE DEVICES & GATEWAYS
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Fleet IoT Devices, MCU Microcontrollers & SIM800L Cellular Modems
            </p>
          </div>
        </div>
      </div>

      {/* Device Management Grid */}
      <div className="glass-card p-6 space-y-4">
        <h3 className="text-sm font-black uppercase text-white tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
          <Cpu className="w-4 h-4 text-blue-400" />
          Hardware Unit: {device?.deviceId || 'ESP32-WROOM-892'}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-slate-400 block text-[10px]">Vehicle Assignment</span>
            <span className="text-white font-bold">{device?.vehicleNumber || 'VEH-IOT-9924'}</span>
          </div>

          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-slate-400 block text-[10px]">Hardware Status</span>
            <span className={`font-bold ${isOnline ? 'text-emerald-400' : 'text-rose-400'}`}>
              {isOnline ? '🟢 ONLINE (STREAMING)' : '🔴 OFFLINE (STANDBY)'}
            </span>
          </div>

          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-slate-400 block text-[10px]">Firmware Version</span>
            <span className="text-blue-400 font-bold">{device?.firmwareVersion || 'v2.4.1-STABLE'}</span>
          </div>

          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-slate-400 block text-[10px]">Last Telemetry Packet</span>
            <span className="text-slate-200 font-bold">
              {device?.lastSeen ? new Date(device.lastSeen).toLocaleString() : 'Waiting for Hardware...'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Devices;
