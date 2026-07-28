import React, { useState, useEffect } from 'react';
import { History, Download, Search, Filter, RefreshCw, FileText, Database } from 'lucide-react';
import { sensorService } from '../api/sensorService';
import { exportToCSV } from '../utils/exportUtils';

const TelemetryHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [range, setRange] = useState('24h');

  const fetchHistory = async () => {
    setLoading(true);
    const data = await sensorService.getHistoricalSensorData(range);
    setHistory(Array.isArray(data) ? data : []);
    setLoading(false);
  };

  useEffect(() => {
    fetchHistory();
  }, [range]);

  const filteredHistory = history.filter(item => {
    const loc = item.gps?.locationName || '';
    const dev = item.deviceId || '';
    return loc.toLowerCase().includes(searchQuery.toLowerCase()) || dev.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const handleExportCSV = () => {
    const formatted = history.map(h => ({
      Timestamp: new Date(h.createdAt || h.timestamp).toLocaleString(),
      DeviceID: h.deviceId,
      Speed: `${h.gps?.speed || 0} km/h`,
      ImpactForce: `${h.impact?.force || 0}g`,
      Accel_X: h.accelerometer?.x || 0,
      Accel_Y: h.accelerometer?.y || 0,
      Accel_Z: h.accelerometer?.z || 0,
      Location: h.gps?.locationName || 'GPS Location',
      Battery: `${h.battery?.level || 0}%`,
      AccidentStatus: h.accidentResult?.accidentDetected ? 'ACCIDENT' : 'Safe'
    }));
    exportToCSV('telemetry_history', formatted);
  };

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(history, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `telemetry_history_${Date.now()}.json`;
    link.click();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 glass-card border-blue-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-blue-600/20 text-blue-400 rounded-2xl border border-blue-500/40">
            <History className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white uppercase tracking-wider">
              HISTORICAL HARDWARE TELEMETRY TIMELINE
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Complete MongoDB Telemetry Log Archive with Filtering & CSV/JSON Export
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all shadow-md"
          >
            <Download className="w-4 h-4" /> Export CSV
          </button>

          <button
            onClick={handleExportJSON}
            className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all shadow-md"
          >
            <FileText className="w-4 h-4" /> Export JSON
          </button>

          <button
            onClick={fetchHistory}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 flex items-center gap-1.5 transition-all"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> Refresh
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 glass-card flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search by Device ID or Location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-blue-400" />
          <span className="text-slate-400">Time Range:</span>
          {['1h', '24h', '7d', '30d'].map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-3 py-1 rounded-lg font-bold transition-all ${
                range === r ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Telemetry Data Table */}
      <div className="glass-card overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <h3 className="text-sm font-black uppercase text-white tracking-wider flex items-center gap-2">
            <Database className="w-4 h-4 text-blue-400" />
            MongoDB Telemetry Records ({filteredHistory.length})
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs font-mono">
            <thead>
              <tr className="bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
                <th className="p-3">Timestamp</th>
                <th className="p-3">Device ID</th>
                <th className="p-3">Speed</th>
                <th className="p-3">Impact (g)</th>
                <th className="p-3">Accel (X, Y, Z)</th>
                <th className="p-3">GPS Location</th>
                <th className="p-3">Battery</th>
                <th className="p-3">Accident State</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {loading ? (
                <tr>
                  <td colSpan="8" className="p-6 text-center text-slate-400">Loading telemetry history from MongoDB...</td>
                </tr>
              ) : filteredHistory.length === 0 ? (
                <tr>
                  <td colSpan="8" className="p-6 text-center text-slate-400">No Telemetry Records Found in Database</td>
                </tr>
              ) : (
                filteredHistory.map((item, idx) => (
                  <tr key={item._id || idx} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-3 text-slate-300">
                      {new Date(item.createdAt || item.timestamp).toLocaleString()}
                    </td>
                    <td className="p-3 font-bold text-blue-400">{item.deviceId || 'ESP32-01'}</td>
                    <td className="p-3 font-bold text-white">{item.gps?.speed || 0} km/h</td>
                    <td className="p-3 font-bold text-amber-400">{item.impact?.force || 0}g</td>
                    <td className="p-3 text-slate-400">
                      {item.accelerometer ? `${item.accelerometer.x}, ${item.accelerometer.y}, ${item.accelerometer.z}` : '0, 0, 0'}
                    </td>
                    <td className="p-3 text-slate-300">{item.gps?.locationName || 'GPS Location'}</td>
                    <td className="p-3 text-emerald-400">{item.battery?.level || 0}%</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                        item.accidentResult?.accidentDetected
                          ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                          : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                      }`}>
                        {item.accidentResult?.accidentDetected ? 'ACCIDENT' : 'SAFE'}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TelemetryHistory;
