import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  History,
  Search,
  Filter,
  Download,
  FileText,
  Eye,
  CheckCircle,
  AlertTriangle,
  XCircle,
  X,
  Printer
} from 'lucide-react';
import { useIoT } from '../context/useIoT';
import { exportToCSV, exportReportToPrint } from '../utils/exportUtils';

const AlertHistory = () => {
  const { alertHistory, addToast } = useIoT();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedAlert, setSelectedAlert] = useState(null);

  const handleExportCSV = () => {
    exportToCSV('Accident_Alert_History', alertHistory, [
      { key: 'id', label: 'Alert ID' },
      { key: 'vehicle', label: 'Vehicle Number' },
      { key: 'date', label: 'Date' },
      { key: 'time', label: 'Time' },
      { key: 'severity', label: 'Severity' },
      { key: 'location', label: 'Location' },
      { key: 'sms', label: 'SMS Status' },
      { key: 'call', label: 'Call Status' },
      { key: 'status', label: 'Alert Status' }
    ]);
    addToast('Exported alert log to CSV', 'success');
  };

  const handlePrintPDF = (alert) => {
    exportReportToPrint({
      id: alert.id,
      vehicle: alert.vehicle,
      severity: alert.severity,
      timestamp: `${alert.date} ${alert.time}`,
      impactForce: alert.impactForce || '6.8g',
      angle: alert.angle || '38.2°',
      location: alert.location
    });
  };

  // Filter logic
  const filteredAlerts = alertHistory.filter((item) => {
    const matchesSearch =
      item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.vehicle.toLowerCase().includes(searchTerm.toLowerCase());

    if (!matchesSearch) return false;
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Critical') return item.severity === 'Critical';
    if (activeFilter === 'Minor') return item.severity === 'Minor' || item.severity === 'Medium';
    if (activeFilter === 'Today') return item.date === new Date().toISOString().slice(0, 10);
    return true;
  });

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
              ACCIDENT ALERT HISTORY LOG
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Historical Incident Records, Telemetry Evidence & Dispatch Audits
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 flex items-center gap-2 transition-all"
          >
            <Download className="w-4 h-4" /> Export CSV
          </button>
        </div>
      </div>

      {/* Filter / Search Bar */}
      <div className="p-4 glass-card flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by Alert ID, location or vehicle..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-950/60 border border-slate-800 rounded-xl text-xs text-slate-200"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Filter className="w-4 h-4 text-blue-400 mr-1" />
          {['All', 'Today', 'Critical', 'Minor'].map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                activeFilter === f
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-slate-950/60 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Alert History Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 uppercase font-mono">
                <th className="p-4">Alert ID</th>
                <th className="p-4">Vehicle</th>
                <th className="p-4">Date & Time</th>
                <th className="p-4">Severity</th>
                <th className="p-4">Location</th>
                <th className="p-4">SMS Status</th>
                <th className="p-4">Call Dispatch</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-200">
              {filteredAlerts.map((item) => (
                <tr key={item.id} className="hover:bg-slate-900/40 transition-colors">
                  <td className="p-4 font-mono font-bold text-blue-400">{item.id}</td>
                  <td className="p-4 font-bold text-white">{item.vehicle}</td>
                  <td className="p-4 font-mono text-slate-400">
                    <div>{item.date}</div>
                    <div className="text-[10px] text-slate-500">{item.time}</div>
                  </td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold ${
                      item.severity === 'Critical'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 text-glow-red'
                        : item.severity === 'Medium'
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        : 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                    }`}>
                      {item.severity}
                    </span>
                  </td>
                  <td className="p-4 text-slate-300 font-semibold max-w-xs truncate">{item.location}</td>
                  <td className="p-4 font-mono text-emerald-400">{item.sms}</td>
                  <td className="p-4 font-mono text-indigo-400">{item.call}</td>
                  <td className="p-4">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-slate-800 text-slate-300 border border-slate-700">
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => setSelectedAlert(item)}
                      className="p-1.5 text-blue-400 hover:text-white rounded-lg hover:bg-slate-800"
                      title="View Details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handlePrintPDF(item)}
                      className="p-1.5 text-indigo-400 hover:text-white rounded-lg hover:bg-slate-800"
                      title="Print PDF Report"
                    >
                      <Printer className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* VIEW DETAILS MODAL */}
      <AnimatePresence>
        {selectedAlert && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-card bg-slate-900 border-blue-500/40 p-6 max-w-lg w-full rounded-2xl shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <h3 className="text-sm font-extrabold uppercase text-white font-mono">
                  {selectedAlert.id} - Incident Details
                </h3>
                <button onClick={() => setSelectedAlert(null)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-3 text-xs font-mono">
                <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Vehicle ID</span>
                  <span className="text-white font-bold">{selectedAlert.vehicle}</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">Severity</span>
                    <span className="text-rose-400 font-black">{selectedAlert.severity}</span>
                  </div>
                  <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">Timestamp</span>
                    <span className="text-slate-200">{selectedAlert.date} {selectedAlert.time}</span>
                  </div>
                </div>

                <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Incident Location</span>
                  <span className="text-blue-400 font-semibold">{selectedAlert.location}</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">Impact Peak</span>
                    <span className="text-rose-300 font-bold">{selectedAlert.impactForce || '6.8g'}</span>
                  </div>
                  <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                    <span className="text-slate-400 block text-[10px]">Tilt Angle</span>
                    <span className="text-amber-300 font-bold">{selectedAlert.angle || '38.2°'}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-2 border-t border-slate-800">
                <button
                  onClick={() => handlePrintPDF(selectedAlert)}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-xs flex items-center gap-1.5"
                >
                  <Printer className="w-4 h-4" /> Download PDF Report
                </button>
                <button
                  onClick={() => setSelectedAlert(null)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl text-xs font-bold"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AlertHistory;
