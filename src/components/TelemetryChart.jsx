import React, { useState, useEffect } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import { useIoT } from '../context/useIoT';

const TelemetryChart = ({ type = 'accelerometer', title, height = 260 }) => {
  const { telemetry, isOnline } = useIoT();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (!telemetry) return;
    const timeLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const newPoint = {
      time: timeLabel,
      accelX: telemetry.accelerometer?.x ?? 0.0,
      accelY: telemetry.accelerometer?.y ?? 0.0,
      accelZ: telemetry.accelerometer?.z ?? 9.81,
      roll: telemetry.gyroscope?.roll ?? 0.0,
      pitch: telemetry.gyroscope?.pitch ?? 0.0,
      yaw: telemetry.gyroscope?.yaw ?? 0.0,
      impact: telemetry.impactForce ?? 0.0,
      speed: telemetry.speed ?? 0.0
    };

    setHistory(prev => {
      const updated = [...prev, newPoint];
      if (updated.length > 20) updated.shift();
      return updated;
    });
  }, [telemetry]);

  return (
    <div className="glass-card p-4 rounded-2xl flex flex-col justify-between border border-slate-800">
      <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
        <h4 className="text-xs font-black uppercase tracking-wider text-slate-200 font-mono">
          {title || `${type.toUpperCase()} STREAM`}
        </h4>
        <span className={`flex items-center gap-1.5 text-[10px] font-mono font-bold ${
          isOnline ? 'text-emerald-400' : 'text-slate-500'
        }`}>
          <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-emerald-500 animate-ping' : 'bg-slate-600'}`} />
          {isOnline ? 'LIVE OSCILLOSCOPE' : 'STREAM STANDBY'}
        </span>
      </div>

      <div style={{ width: '100%', height: height, minHeight: '200px' }}>
        <ResponsiveContainer width="100%" height="100%">
          {type === 'accelerometer' ? (
            <LineChart data={history}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 10 }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 10 }} domain={[-10, 15]} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }}
              />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Line type="monotone" dataKey="accelX" name="Accel X (m/s²)" stroke="#3b82f6" strokeWidth={2} dot={false} isAnimationActive={false} />
              <Line type="monotone" dataKey="accelY" name="Accel Y (m/s²)" stroke="#10b981" strokeWidth={2} dot={false} isAnimationActive={false} />
              <Line type="monotone" dataKey="accelZ" name="Accel Z (m/s²)" stroke="#f59e0b" strokeWidth={2} dot={false} isAnimationActive={false} />
            </LineChart>
          ) : type === 'gyroscope' ? (
            <LineChart data={history}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 10 }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 10 }} domain={[-60, 60]} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }}
              />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Line type="monotone" dataKey="roll" name="Roll (°)" stroke="#ec4899" strokeWidth={2} dot={false} isAnimationActive={false} />
              <Line type="monotone" dataKey="pitch" name="Pitch (°)" stroke="#8b5cf6" strokeWidth={2} dot={false} isAnimationActive={false} />
              <Line type="monotone" dataKey="yaw" name="Yaw (°)" stroke="#06b6d4" strokeWidth={2} dot={false} isAnimationActive={false} />
            </LineChart>
          ) : type === 'impact' ? (
            <LineChart data={history}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 10 }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 10 }} domain={[0, 10]} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }}
              />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Line type="monotone" dataKey="impact" name="Impact Force (g)" stroke="#ef4444" strokeWidth={3} dot={{ r: 3 }} isAnimationActive={false} />
            </LineChart>
          ) : (
            <LineChart data={history}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 10 }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 10 }} domain={[0, 140]} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }}
              />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Line type="monotone" dataKey="speed" name="Speed (km/h)" stroke="#3b82f6" strokeWidth={2.5} dot={false} isAnimationActive={false} />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TelemetryChart;
