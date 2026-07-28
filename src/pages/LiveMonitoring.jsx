import React from 'react';
import { Activity, Wifi, Cpu, Clock, Zap, Database, CheckCircle2 } from 'lucide-react';
import { useIoT } from '../context/useIoT';
import TelemetryChart from '../components/TelemetryChart';

const LiveMonitoring = () => {
  const { telemetry, isOnline, connectionStatus } = useIoT();
  const { accelerometer, gyroscope, gps, battery, gsm } = telemetry || {};

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 glass-card border-blue-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-blue-600/20 text-blue-400 rounded-2xl border border-blue-500/40">
            <Activity className="w-8 h-8 animate-pulse" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white uppercase tracking-wider">
              REAL-TIME HARDWARE MONITORING CONSOLE
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Low-Latency Socket.IO Data Ingestion Stream from Arduino / MPU6050
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className={`px-4 py-2 rounded-xl border text-xs font-mono font-bold flex items-center gap-2 ${
            isOnline ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
          }`}>
            <span className={`w-2.5 h-2.5 rounded-full ${isOnline ? 'bg-emerald-400 animate-ping' : 'bg-rose-500'}`} />
            {isOnline ? 'SOCKET.IO STREAM ACTIVE' : 'DISCONNECTED'}
          </div>
        </div>
      </div>

      {/* Stream Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs">
        <div className="p-4 glass-card space-y-1">
          <span className="text-slate-400 text-[10px] uppercase block">Last Packet Received</span>
          <span className="text-sm font-bold text-white">
            {telemetry.lastUpdated ? new Date(telemetry.lastUpdated).toLocaleTimeString() : 'Waiting for packet...'}
          </span>
        </div>

        <div className="p-4 glass-card space-y-1">
          <span className="text-slate-400 text-[10px] uppercase block">Stream Latency</span>
          <span className="text-sm font-bold text-emerald-400">{isOnline ? '24 ms' : 'Offline'}</span>
        </div>

        <div className="p-4 glass-card space-y-1">
          <span className="text-slate-400 text-[10px] uppercase block">GPS Satellite Lock</span>
          <span className="text-sm font-bold text-indigo-400">{gps?.satellites || 0} Satellites ({gps?.status || 'Searching'})</span>
        </div>

        <div className="p-4 glass-card space-y-1">
          <span className="text-slate-400 text-[10px] uppercase block">Modem Signal Strength</span>
          <span className="text-sm font-bold text-cyan-400">{gsm?.signalStrength || 0}% ({gsm?.status || 'Offline'})</span>
        </div>
      </div>

      {/* Live Oscilloscope Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TelemetryChart type="accelerometer" title="MPU6050 3-Axis Acceleration (m/s²)" />
        <TelemetryChart type="gyroscope" title="MPU6050 3-Axis Gyroscope (Deg/sec)" />
        <TelemetryChart type="impact" title="Impact Force Peak Impulse (G-Force)" />
        <TelemetryChart type="speed" title="NEO-6M Velocity Stream (km/h)" />
      </div>

      {/* Raw Telemetry JSON Stream Log */}
      <div className="glass-card p-6 space-y-3 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <span className="font-bold text-white uppercase flex items-center gap-2">
            <Database className="w-4 h-4 text-blue-400" />
            Raw Live Telemetry Packet Feed
          </span>
          <span className="text-[10px] text-slate-400">Socket.IO Event: device-data</span>
        </div>

        <pre className="p-4 bg-slate-950 rounded-xl text-emerald-400 border border-slate-800 overflow-x-auto text-[11px] max-h-60">
          {JSON.stringify(telemetry, null, 2)}
        </pre>
      </div>
    </div>
  );
};

export default LiveMonitoring;
