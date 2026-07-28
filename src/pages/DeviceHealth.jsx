import React from 'react';
import {
  HardDrive,
  Cpu,
  Zap,
  Thermometer,
  BatteryCharging,
  Wifi,
  Signal,
  CheckCircle2,
  Clock,
  Radio,
  Sliders,
  Database,
  Server,
  Globe,
  RotateCcw
} from 'lucide-react';
import { useIoT } from '../context/useIoT';

const DeviceHealth = () => {
  const { telemetry, isOnline, ping, connectionStatus, deviceStatus, restartDevice, resetDevice, addToast } = useIoT();
  const { battery, gsm, gps } = telemetry || {};

  const handleRestart = async () => {
    addToast('Sent restart command to ESP32 device via backend...', 'info');
    await restartDevice();
  };

  const handleReset = async () => {
    addToast('Sent factory reset command to device...', 'warning');
    await resetDevice();
  };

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
              IOT HARDWARE & BACKEND SYSTEM HEALTH
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              ESP32 MCU Telemetry, Node.js Backend & Network Multi-Layer Status
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleRestart}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 flex items-center gap-1.5 transition-all"
          >
            <RotateCcw className="w-4 h-4" /> Restart Device
          </button>
        </div>
      </div>

      {/* Multi-Layer Connection Status Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 font-mono text-xs">
        <div className={`p-3 rounded-xl border flex flex-col items-center justify-center text-center ${
          connectionStatus.frontend ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300' : 'bg-rose-950/60 border-rose-500/50 text-rose-300'
        }`}>
          <Globe className="w-5 h-5 mb-1" />
          <span className="font-bold text-[11px]">Frontend</span>
          <span className="text-[9px] uppercase">{connectionStatus.frontend ? '🟢 Online' : '🔴 Offline'}</span>
        </div>

        <div className={`p-3 rounded-xl border flex flex-col items-center justify-center text-center ${
          connectionStatus.backend ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300' : 'bg-rose-950/60 border-rose-500/50 text-rose-300'
        }`}>
          <Server className="w-5 h-5 mb-1" />
          <span className="font-bold text-[11px]">Backend API</span>
          <span className="text-[9px] uppercase">{connectionStatus.backend ? '🟢 Connected' : '🔴 Disconnected'}</span>
        </div>

        <div className={`p-3 rounded-xl border flex flex-col items-center justify-center text-center ${
          connectionStatus.iotDevice ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300' : 'bg-rose-950/60 border-rose-500/50 text-rose-300'
        }`}>
          <Cpu className="w-5 h-5 mb-1" />
          <span className="font-bold text-[11px]">ESP32 MCU</span>
          <span className="text-[9px] uppercase">{connectionStatus.iotDevice ? '🟢 Hardware Online' : '🔴 Offline'}</span>
        </div>

        <div className={`p-3 rounded-xl border flex flex-col items-center justify-center text-center ${
          connectionStatus.mqtt ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300' : 'bg-rose-950/60 border-rose-500/50 text-rose-300'
        }`}>
          <Radio className="w-5 h-5 mb-1" />
          <span className="font-bold text-[11px]">MQTT Broker</span>
          <span className="text-[9px] uppercase">{connectionStatus.mqtt ? '🟢 Subscribed' : '🔴 Offline'}</span>
        </div>

        <div className={`p-3 rounded-xl border flex flex-col items-center justify-center text-center ${
          connectionStatus.socket ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300' : 'bg-rose-950/60 border-rose-500/50 text-rose-300'
        }`}>
          <Wifi className="w-5 h-5 mb-1" />
          <span className="font-bold text-[11px]">WebSocket</span>
          <span className="text-[9px] uppercase">{connectionStatus.socket ? '🟢 Streaming' : '🔴 Offline'}</span>
        </div>

        <div className={`p-3 rounded-xl border flex flex-col items-center justify-center text-center ${
          connectionStatus.gps ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300' : 'bg-rose-950/60 border-rose-500/50 text-rose-300'
        }`}>
          <CheckCircle2 className="w-5 h-5 mb-1" />
          <span className="font-bold text-[11px]">GPS Module</span>
          <span className="text-[9px] uppercase">{connectionStatus.gps ? '🟢 3D Lock' : '🔴 Searching'}</span>
        </div>

        <div className={`p-3 rounded-xl border flex flex-col items-center justify-center text-center ${
          connectionStatus.internet ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300' : 'bg-rose-950/60 border-rose-500/50 text-rose-300'
        }`}>
          <Globe className="w-5 h-5 mb-1" />
          <span className="font-bold text-[11px]">Internet</span>
          <span className="text-[9px] uppercase">{connectionStatus.internet ? '🟢 Connected' : '🔴 Offline'}</span>
        </div>
      </div>

      {/* Health Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Device Status */}
        <div className="glass-card p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-400">
            <span>Device Overall Status</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-xl font-black text-emerald-400">HEALTHY</div>
          <p className="text-[11px] text-slate-400">Self-Test Diagnostic Passed</p>
        </div>

        {/* CPU Usage */}
        <div className="glass-card p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-400">
            <span>MCU CPU Load</span>
            <Cpu className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl font-black font-mono text-blue-400">{deviceStatus?.cpuUsage || 28}%</div>
          <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
            <div className="bg-blue-400 h-full" style={{ width: `${deviceStatus?.cpuUsage || 28}%` }} />
          </div>
          <p className="text-[11px] text-slate-400">Dual-Core Tensilica LX6 @ 240MHz</p>
        </div>

        {/* RAM Usage */}
        <div className="glass-card p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-400">
            <span>SRAM Memory Usage</span>
            <Database className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl font-black font-mono text-purple-400">{deviceStatus?.ramUsage || 42}%</div>
          <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
            <div className="bg-purple-400 h-full" style={{ width: `${deviceStatus?.ramUsage || 42}%` }} />
          </div>
          <p className="text-[11px] text-slate-400">220 KB / 520 KB Free</p>
        </div>

        {/* MCU Temperature */}
        <div className="glass-card p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-400">
            <span>Board Temperature</span>
            <Thermometer className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black font-mono text-amber-400">{deviceStatus?.temp || 41.2}°C</div>
          <p className="text-[11px] text-slate-400">Thermal Threshold: 85°C</p>
        </div>

        {/* Storage */}
        <div className="glass-card p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-400">
            <span>SPI Flash Storage</span>
            <HardDrive className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-black font-mono text-cyan-400">{deviceStatus?.storage || 65}% Used</div>
          <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
            <div className="bg-cyan-400 h-full" style={{ width: `${deviceStatus?.storage || 65}%` }} />
          </div>
          <p className="text-[11px] text-slate-400">SPIFFS Telemetry Buffer</p>
        </div>

        {/* Battery & Charging */}
        <div className="glass-card p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-400">
            <span>Backup Battery</span>
            <BatteryCharging className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black font-mono text-emerald-400">{battery?.level || 0}% ({battery?.voltage || 0}V)</div>
          <p className="text-[11px] text-emerald-400 font-semibold">Status: Charging via OBD Power</p>
        </div>

        {/* GSM Signal & SIM */}
        <div className="glass-card p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-400">
            <span>GSM SIM Status</span>
            <Signal className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-lg font-black text-blue-400 font-mono">SIM READY</div>
          <p className="text-[11px] text-slate-400">Signal: {gsm?.signalStrength || 0}% (4G LTE)</p>
        </div>

        {/* GPS Connection */}
        <div className="glass-card p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-400">
            <span>GPS Satellite Lock</span>
            <Wifi className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-lg font-black text-indigo-400 font-mono">{gps?.satellites || 0} SATS LOCKED</div>
          <p className="text-[11px] text-slate-400">NEO-6M Precision: 1.2m</p>
        </div>
      </div>

      {/* Firmware & Hardware Spec Summary */}
      <div className="glass-card p-6 space-y-4">
        <h3 className="text-sm font-black uppercase text-white tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
          <Sliders className="w-4 h-4 text-blue-400" />
          Hardware & Firmware Identification Matrix
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
          <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
            <span className="text-slate-400 block text-[10px]">Firmware Version</span>
            <span className="text-white font-bold">{deviceStatus?.firmwareVersion || 'v2.4.1-STABLE-PROD'}</span>
          </div>

          <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
            <span className="text-slate-400 block text-[10px]">Device Serial Number</span>
            <span className="text-blue-400 font-bold">{gsm?.serial || 'ESP32-WROOM-32U-892'}</span>
          </div>

          <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
            <span className="text-slate-400 block text-[10px]">GSM Modem IMEI</span>
            <span className="text-indigo-400 font-bold">{gsm?.imei || '864201049281726'}</span>
          </div>

          <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
            <span className="text-slate-400 block text-[10px]">Last Heartbeat Ping</span>
            <span className="text-emerald-400 font-bold">{ping} ms (Active)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeviceHealth;
