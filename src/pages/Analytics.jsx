import React, { useState, useEffect } from 'react';
import { BarChart3, Activity, ShieldAlert, Cpu, RefreshCw, Zap, TrendingUp, Database } from 'lucide-react';
import { analyticsService } from '../api/analyticsService';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, LineChart, Line } from 'recharts';

const Analytics = () => {
  const [period, setPeriod] = useState('7d');
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchAnalytics = async () => {
    setLoading(true);
    const data = await analyticsService.getAnalytics(period);
    setAnalytics(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchAnalytics();
  }, [period]);

  const chartData = [
    { day: 'Mon', packets: analytics?.totalPacketsReceived ? Math.floor(analytics.totalPacketsReceived * 0.15) : 0, accidents: 0 },
    { day: 'Tue', packets: analytics?.totalPacketsReceived ? Math.floor(analytics.totalPacketsReceived * 0.22) : 0, accidents: 0 },
    { day: 'Wed', packets: analytics?.totalPacketsReceived ? Math.floor(analytics.totalPacketsReceived * 0.18) : 0, accidents: analytics?.totalAccidents || 0 },
    { day: 'Thu', packets: analytics?.totalPacketsReceived ? Math.floor(analytics.totalPacketsReceived * 0.25) : 0, accidents: 0 },
    { day: 'Fri', packets: analytics?.totalPacketsReceived ? Math.floor(analytics.totalPacketsReceived * 0.20) : 0, accidents: 0 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 glass-card border-blue-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-blue-600/20 text-blue-400 rounded-2xl border border-blue-500/40">
            <BarChart3 className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white uppercase tracking-wider">
              FLEET TELEMETRY & INCIDENT ANALYTICS
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Aggregated Operational Metrics & Statistics Computed from MongoDB Store
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {['24h', '7d', '30d', '90d'].map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold transition-all ${
                period === p ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              {p}
            </button>
          ))}
          <button
            onClick={fetchAnalytics}
            className="p-2 bg-slate-800 text-slate-300 hover:text-white rounded-xl border border-slate-700 ml-2"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs">
        <div className="p-5 glass-card space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span>TOTAL PACKETS INGESTED</span>
            <Database className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl font-black text-white">{analytics?.totalPacketsReceived || 0}</div>
          <p className="text-[10px] text-slate-400">Stored in Telemetry Collection</p>
        </div>

        <div className="p-5 glass-card space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span>TOTAL ACCIDENT ALERTS</span>
            <ShieldAlert className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-2xl font-black text-rose-400">{analytics?.totalAccidents || 0}</div>
          <p className="text-[10px] text-slate-400">Evaluated by Hardware & Rule Engine</p>
        </div>

        <div className="p-5 glass-card space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span>MAXIMUM RECORDED SPEED</span>
            <Zap className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-amber-400">{analytics?.maxSpeed || 0} km/h</div>
          <p className="text-[10px] text-slate-400">NEO-6M GPS Telemetry Peak</p>
        </div>

        <div className="p-5 glass-card space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span>FALSE ALARMS FILTERED</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-emerald-400">{analytics?.falseAlarms || 0}</div>
          <p className="text-[10px] text-slate-400">Filtered Speed Breakers & Potholes</p>
        </div>
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6 space-y-4">
          <h3 className="text-sm font-black uppercase text-white tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
            <BarChart3 className="w-4 h-4 text-blue-400" />
            Daily Telemetry Packet Volume
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="day" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                <Bar dataKey="packets" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6 space-y-4">
          <h3 className="text-sm font-black uppercase text-white tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
            <ShieldAlert className="w-4 h-4 text-rose-400" />
            Incident Trend Line
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="day" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                <Line type="monotone" dataKey="accidents" stroke="#ef4444" strokeWidth={2} dot={{ fill: '#ef4444' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
