import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  ShieldAlert,
  Gauge,
  Bell,
  BatteryCharging,
  Signal,
  Cpu,
  Zap,
  MapPin,
  RefreshCw,
  Clock,
  Radio
} from 'lucide-react';
import { useIoT } from '../context/useIoT';
import LiveMap from '../components/LiveMap';
import TelemetryChart from '../components/TelemetryChart';
import StatCard from '../components/StatCard';
import ConnectionStatusBadge from '../components/ConnectionStatusBadge';
import MLPredictionCard from '../components/MLPredictionCard';
import RoadIntelligenceLayer from '../components/RoadIntelligenceLayer';

const Dashboard = () => {
  const {
    telemetry,
    isAccidentActive,
    accidentSeverity,
    vehicleInfo,
    alertHistory,
    isOnline,
    connectionStatus
  } = useIoT();

  const gps = telemetry?.gps || {};
  const battery = telemetry?.battery || {};
  const gsm = telemetry?.gsm || {};
  const accel = telemetry?.accelerometer || { x: 0, y: 0, z: 0 };
  const gyro = telemetry?.gyroscope || { roll: 0, pitch: 0, yaw: 0 };

  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div className="space-y-6">
      {/* Connection Status Overview */}
      <ConnectionStatusBadge />

      {/* OPERATOR MONITORING BANNER */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className={`p-6 sm:p-8 rounded-3xl border shadow-2xl relative overflow-hidden transition-all duration-500 ${
          isAccidentActive
            ? 'glass-card-emergency animate-siren text-white'
            : 'glass-card border-blue-500/30 bg-gradient-to-r from-slate-900/90 via-slate-900/95 to-slate-950/90'
        }`}
      >
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className={`px-4 py-1.5 rounded-full text-xs font-black tracking-wider uppercase flex items-center gap-2 shadow-lg ${
                isAccidentActive
                  ? 'bg-rose-500 text-white animate-pulse text-glow-red'
                  : isOnline
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50'
                  : 'bg-amber-500/20 text-amber-400 border border-amber-500/50'
              }`}>
                {isAccidentActive ? <ShieldAlert className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
                {isAccidentActive
                  ? `🔴 HARDWARE ALARM ACTIVE (${(accidentSeverity || 'Critical').toUpperCase()})`
                  : isOnline
                  ? '🟢 HARDWARE TELEMETRY STREAMING'
                  : '🟡 WAITING FOR ARDUINO / ESP32 HARDWARE STREAM'}
              </span>

              <span className="px-3 py-1 bg-slate-800/80 text-slate-300 rounded-full text-xs font-mono border border-slate-700">
                ID: {telemetry.vehicleId || 'VEH-IOT-9924'}
              </span>

              <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-xs font-semibold border border-blue-500/30">
                {vehicleInfo.model || 'Smart Vehicle IoT System'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
              {isAccidentActive ? 'CRITICAL INCIDENT REPORTED BY HARDWARE' : 'REAL-TIME VEHICLE OPERATOR DASHBOARD'}
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              {isAccidentActive
                ? `Emergency telemetry packet received from Arduino. Peak Impact: ${telemetry.impactForce}g. Location: ${gps.locationName || 'GPS Location'}.`
                : `Operator monitoring dashboard listening for live hardware telemetry from Arduino / MPU6050 / NEO-6M / SIM800L module.`}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleRefresh}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-2xl border border-slate-700 transition-all flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4 text-blue-400" />
              Refresh Feed
            </button>
          </div>
        </div>

        {/* Live Metrics Header Bar */}
        <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 font-mono text-xs">
          <div className="p-3 bg-slate-950/40 rounded-xl border border-white/5">
            <span className="text-[10px] text-slate-400 uppercase block">Vehicle Speed</span>
            <span className="text-lg font-bold text-blue-400">{telemetry.speed || 0} km/h</span>
          </div>

          <div className="p-3 bg-slate-950/40 rounded-xl border border-white/5">
            <span className="text-[10px] text-slate-400 uppercase block">Impact Peak (G)</span>
            <span className={`text-lg font-bold ${isAccidentActive ? 'text-rose-400 font-black' : 'text-emerald-400'}`}>
              {telemetry.impactForce || 0}g
            </span>
          </div>

          <div className="p-3 bg-slate-950/40 rounded-xl border border-white/5">
            <span className="text-[10px] text-slate-400 uppercase block">GPS Satellite Lock</span>
            <span className="text-lg font-bold text-indigo-400">{gps.satellites || 0} Sats</span>
          </div>

          <div className="p-3 bg-slate-950/40 rounded-xl border border-white/5">
            <span className="text-[10px] text-slate-400 uppercase block">GSM Modem Status</span>
            <span className="text-lg font-bold text-cyan-400">{gsm.status || 'Disconnected'}</span>
          </div>

          <div className="p-3 bg-slate-950/40 rounded-xl border border-white/5">
            <span className="text-[10px] text-slate-400 uppercase block">Battery Voltage</span>
            <span className="text-lg font-bold text-emerald-400">{battery.voltage || 0}V</span>
          </div>

          <div className="p-3 bg-slate-950/40 rounded-xl border border-white/5">
            <span className="text-[10px] text-slate-400 uppercase block">Last Telemetry Packet</span>
            <span className="text-xs font-bold text-slate-200">
              {telemetry.lastUpdated ? new Date(telemetry.lastUpdated).toLocaleTimeString() : 'Waiting for Hardware...'}
            </span>
          </div>
        </div>
      </motion.div>

      {/* SENSOR STATUS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Hardware Status"
          value={isOnline ? 'ONLINE' : 'STANDBY'}
          unit={isOnline ? 'STREAMING' : 'WAITING'}
          icon={Radio}
          color={isOnline ? 'green' : 'amber'}
          subtitle={isOnline ? 'Arduino Packet Active' : 'Waiting for Arduino HTTP POST'}
        />

        <StatCard
          title="Current Speed"
          value={telemetry.speed || 0}
          unit="km/h"
          icon={Gauge}
          color="blue"
          subtitle="NEO-6M GPS Velocity"
        />

        <StatCard
          title="Accelerometer (X, Y, Z)"
          value={`${accel.x || 0}, ${accel.y || 0}, ${accel.z || 0}`}
          unit="m/s²"
          icon={Cpu}
          color="indigo"
          subtitle="MPU6050 IMU Acceleration"
        />

        <StatCard
          title="Gyroscope (R, P, Y)"
          value={`${gyro.roll || 0}°, ${gyro.pitch || 0}°`}
          unit="Roll/Pitch"
          icon={Zap}
          color="purple"
          subtitle="MPU6050 Angular Velocity"
        />

        <StatCard
          title="Total Incidents Logged"
          value={alertHistory.length}
          unit="Alerts"
          icon={Bell}
          color="amber"
          subtitle="Stored in MongoDB"
        />

        <StatCard
          title="Battery Health"
          value={battery.level || 0}
          unit="%"
          icon={BatteryCharging}
          color="green"
          subtitle={`${battery.voltage || 0}V (${battery.charging ? 'Charging' : 'Discharging'})`}
        />

        <StatCard
          title="GSM Signal"
          value={gsm.signalStrength || 0}
          unit="%"
          icon={Signal}
          color="blue"
          subtitle={gsm.status || 'Disconnected'}
        />

        <StatCard
          title="Backend Stream Ping"
          value={isOnline ? '24' : 'OFFLINE'}
          unit={isOnline ? 'ms' : ''}
          icon={Clock}
          color={isOnline ? 'green' : 'red'}
          subtitle="Socket.IO Realtime Feed"
        />
      </div>

      {/* MACHINE LEARNING CLASSIFICATION & ROAD INTELLIGENCE */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MLPredictionCard />
        <RoadIntelligenceLayer />
      </div>

      {/* INTERACTIVE GIS MAP */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-black uppercase text-white tracking-wider flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-400" />
            Live Hardware GPS GIS Map
          </h3>
          <span className="text-xs text-slate-400 font-mono">
            {gps.locationName || 'Waiting for Satellite Lock...'}
          </span>
        </div>
        <LiveMap height="420px" />
      </div>

      {/* REAL-TIME CHARTS */}
      <div className="space-y-3 pt-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-black uppercase text-white tracking-wider flex items-center gap-2">
            <Cpu className="w-5 h-5 text-indigo-400" />
            Live IMU Sensor Telemetry Stream (Socket.IO)
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TelemetryChart type="accelerometer" title="3-Axis Accelerometer Stream (MPU6050 X, Y, Z)" />
          <TelemetryChart type="gyroscope" title="3-Axis Gyroscope Stream (MPU6050 Roll, Pitch, Yaw)" />
          <TelemetryChart type="impact" title="Impact Peak Stream (G-Force)" />
          <TelemetryChart type="speed" title="GPS Vehicle Velocity Stream (km/h)" />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
