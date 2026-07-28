import React from 'react';
import { motion } from 'framer-motion';
import {
  Cpu,
  Compass,
  Zap,
  Activity,
  Thermometer,
  Droplets,
  BatteryCharging,
  Sliders,
  TrendingUp,
  BarChart3
} from 'lucide-react';
import { useIoT } from '../context/useIoT';
import TelemetryChart from '../components/TelemetryChart';

const SensorData = () => {
  const { telemetry } = useIoT();
  const { acceleration, gyroscope, battery } = telemetry;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 glass-card border-blue-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-blue-600/20 text-blue-400 rounded-2xl border border-blue-500/40">
            <Cpu className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white uppercase tracking-wider">
              SENSOR DATA & ANALYTICS
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Raw Signal Telemetry, Statistical Bounds & Sensor Diagnostics
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-blue-400 bg-blue-500/10 px-3 py-1.5 rounded-xl border border-blue-500/30">
          <Sliders className="w-4 h-4" /> 100Hz ADXL345 Sampling
        </div>
      </div>

      {/* Sensor Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Accelerometer */}
        <div className="glass-card p-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-300">
            <span className="flex items-center gap-1.5"><Cpu className="w-4 h-4 text-blue-400" /> Accelerometer (g)</span>
            <span className="text-[10px] text-slate-500">ADXL345</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
            <div className="p-2 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">X</span>
              <span className="font-bold text-blue-400">{acceleration.x}g</span>
            </div>
            <div className="p-2 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">Y</span>
              <span className="font-bold text-emerald-400">{acceleration.y}g</span>
            </div>
            <div className="p-2 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">Z</span>
              <span className="font-bold text-amber-400">{acceleration.z}g</span>
            </div>
          </div>
          <div className="text-[11px] text-slate-400 flex justify-between font-mono pt-1">
            <span>Min: 0.01g</span> <span>Avg: 0.15g</span> <span>Max: 9.81g</span>
          </div>
        </div>

        {/* Gyroscope */}
        <div className="glass-card p-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-300">
            <span className="flex items-center gap-1.5"><Compass className="w-4 h-4 text-pink-400" /> Gyroscope Roll/Pitch</span>
            <span className="text-[10px] text-slate-500">MPU6050</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
            <div className="p-2 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">Roll</span>
              <span className="font-bold text-pink-400">{gyroscope.roll}°</span>
            </div>
            <div className="p-2 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">Pitch</span>
              <span className="font-bold text-purple-400">{gyroscope.pitch}°</span>
            </div>
            <div className="p-2 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">Yaw</span>
              <span className="font-bold text-cyan-400">{gyroscope.yaw}°</span>
            </div>
          </div>
          <div className="text-[11px] text-slate-400 flex justify-between font-mono pt-1">
            <span>Min: -1.5°</span> <span>Avg: 1.2°</span> <span>Max: 45.0°</span>
          </div>
        </div>

        {/* Impact & Tilt Sensor */}
        <div className="glass-card p-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-300">
            <span className="flex items-center gap-1.5"><Activity className="w-4 h-4 text-rose-400" /> Impact & Tilt Sensor</span>
            <span className="text-[10px] text-rose-400 font-mono font-bold">Limit: 4.0g</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-center font-mono text-xs">
            <div className="p-2.5 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">Impact Peak</span>
              <span className="text-lg font-black text-rose-400">{telemetry.impactForce}g</span>
            </div>
            <div className="p-2.5 bg-slate-950/60 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">Tilt Angle</span>
              <span className="text-lg font-black text-amber-400">{telemetry.tiltAngle}°</span>
            </div>
          </div>
          <div className="text-[11px] text-slate-400 flex justify-between font-mono pt-1">
            <span>Min: 1.0g</span> <span>Avg: 1.2g</span> <span>Max: 8.7g</span>
          </div>
        </div>

        {/* Vibration Sensor */}
        <div className="glass-card p-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-300">
            <span className="flex items-center gap-1.5"><Zap className="w-4 h-4 text-amber-400" /> Piezo Vibration</span>
            <span className="text-[10px] text-slate-500">Analog SW-420</span>
          </div>
          <div className="flex items-baseline justify-between font-mono">
            <span className="text-2xl font-black text-amber-400">{telemetry.vibration}</span>
            <span className="text-xs text-slate-400">Hz Peak</span>
          </div>
          {/* Progress gauge bar */}
          <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
            <div className="bg-amber-400 h-[100%]" style={{ width: `${Math.min(100, telemetry.vibration * 8)}%` }} />
          </div>
        </div>

        {/* Temp & Humidity Probe */}
        <div className="glass-card p-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-300">
            <span className="flex items-center gap-1.5"><Thermometer className="w-4 h-4 text-cyan-400" /> Climate Probe</span>
            <span className="text-[10px] text-slate-500">DHT22</span>
          </div>
          <div className="flex items-baseline justify-between font-mono">
            <span className="text-xl font-bold text-amber-400">{telemetry.temperature}°C</span>
            <span className="text-xl font-bold text-cyan-400">{telemetry.humidity}% RH</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
            <div className="bg-cyan-400 h-[100%]" style={{ width: `${telemetry.humidity}%` }} />
          </div>
        </div>

        {/* Battery & Power Consumption */}
        <div className="glass-card p-5 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-300">
            <span className="flex items-center gap-1.5"><BatteryCharging className="w-4 h-4 text-emerald-400" /> Power Management</span>
            <span className="text-[10px] text-emerald-400 font-mono">Charging</span>
          </div>
          <div className="flex items-baseline justify-between font-mono">
            <span className="text-xl font-bold text-emerald-400">{battery.voltage}V</span>
            <span className="text-xs font-bold text-slate-300">{battery.powerConsumption} Watts</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
            <div className="bg-emerald-400 h-[100%]" style={{ width: `${battery.level}%` }} />
          </div>
        </div>
      </div>

      {/* Historical Sensor Stream Charts */}
      <div className="space-y-4 pt-4">
        <h3 className="text-lg font-black uppercase text-white tracking-wider flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-indigo-400" />
          Realtime Signal Waveforms
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TelemetryChart type="accelerometer" title="ADXL345 Accelerometer Stream (X, Y, Z)" />
          <TelemetryChart type="gyroscope" title="MPU6050 Gyroscope Angular Rate (Roll, Pitch, Yaw)" />
        </div>
      </div>
    </div>
  );
};

export default SensorData;
