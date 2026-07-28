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
  const { telemetry } = useIoT();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (!telemetry) return;
    const timeLabel = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const newPoint = {
      time: timeLabel,
      accelX: telemetry.acceleration?.x ?? 0.1,
      accelY: telemetry.acceleration?.y ?? -0.05,
      accelZ: telemetry.acceleration?.z ?? 9.81,
      roll: telemetry.gyroscope?.roll ?? 1.2,
      pitch: telemetry.gyroscope?.pitch ?? -0.8,
      yaw: telemetry.gyroscope?.yaw ?? 0.5,
      impact: telemetry.impactForce ?? 1.0,
      speed: telemetry.speed ?? 60
    };

    setHistory(prev => {
      const updated = [...prev, newPoint];
      if (updated.length > 15) updated.shift();
      return updated;
    });
  }, [telemetry]);

  return (
    <div className="glass-card p-4 rounded-2xl flex flex-col justify-between">
      <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
        <h4 className="text-xs font-black uppercase tracking-wider text-slate-200">
          {title || type.toUpperCase()} STREAM
        </h4>
        <span className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          LIVE 2.5s SAMPLING
        </span>
      </div>

      <div style={{ width: '100%', height: height, minHeight: '200px' }}>
        <ResponsiveContainer width="100%" height="100%">
          {type === 'accelerometer' ? (
            <LineChart data={history}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
              <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 10 }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 10 }} domain={[-10, 15]} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }}
              />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Line type="monotone" dataKey="accelX" name="Accel X (g)" stroke="#3b82f6" strokeWidth={2} dot={false} isAnimationActive={false} />
              <Line type="monotone" dataKey="accelY" name="Accel Y (g)" stroke="#10b981" strokeWidth={2} dot={false} isAnimationActive={false} />
              <Line type="monotone" dataKey="accelZ" name="Accel Z (g)" stroke="#f59e0b" strokeWidth={2} dot={false} isAnimationActive={false} />
            </LineChart>
          ) : type === 'gyroscope' ? (
            <LineChart data={history}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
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
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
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
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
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
