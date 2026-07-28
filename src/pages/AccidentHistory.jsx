import React, { useState, useEffect } from 'react';
import { AlertOctagon, Download, Eye, CheckCircle2, ShieldAlert, RefreshCw } from 'lucide-react';
import { alertService } from '../api/alertService';
import { exportReportToPrint } from '../utils/exportUtils';

const AccidentHistory = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAlert, setSelectedAlert] = useState(null);

  const fetchAlerts = async () => {
    setLoading(true);
    const data = await alertService.getAlerts();
    setAlerts(Array.isArray(data) ? data : []);
    setLoading(false);
  };

  useEffect(() => {
    fetchAlerts();
  }, []);

  const handlePrintReport = (alert) => {
    exportReportToPrint({
      id: alert.alertId || `ALT-${Date.now()}`,
      vehicle: alert.vehicleNumber || 'VEH-IOT-9924',
      severity: alert.severity || 'Critical',
      timestamp: new Date(alert.timestamp || alert.createdAt).toLocaleString(),
      impactForce: `${alert.impactForce || 0}g`,
      angle: `${alert.tiltAngle || 0}°`,
      speed: '12 km/h',
      location: alert.location || 'GPS Location'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 glass-card border-rose-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-rose-600/20 text-rose-400 rounded-2xl border border-rose-500/40">
            <AlertOctagon className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white uppercase tracking-wider">
              PERMANENT HARDWARE ACCIDENT INCIDENT LOGS
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Historical Emergency Incident Log Store in MongoDB
            </p>
          </div>
        </div>

        <button
          onClick={fetchAlerts}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl border border-slate-700 flex items-center gap-2 transition-all"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> Refresh Alerts
        </button>
      </div>

      {/* Incident Log Table */}
      <div className="glass-card overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <h3 className="text-sm font-black uppercase text-white tracking-wider flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-rose-400" />
            MongoDB Incident Records ({alerts.length})
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs font-mono">
            <thead>
              <tr className="bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
                <th className="p-3">Incident ID</th>
                <th className="p-3">Timestamp</th>
                <th className="p-3">Device ID</th>
                <th className="p-3">Severity</th>
                <th className="p-3">Impact Peak</th>
                <th className="p-3">Tilt Angle</th>
                <th className="p-3">Location</th>
                <th className="p-3">SMS Dispatch</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {loading ? (
                <tr>
                  <td colSpan="9" className="p-6 text-center text-slate-400">Loading incident records from MongoDB...</td>
                </tr>
              ) : alerts.length === 0 ? (
                <tr>
                  <td colSpan="9" className="p-6 text-center text-slate-400">No Incident Records Found in Database</td>
                </tr>
              ) : (
                alerts.map((alert) => (
                  <tr key={alert._id || alert.alertId} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-3 font-bold text-rose-400">{alert.alertId || 'ALT-LOG'}</td>
                    <td className="p-3 text-slate-300">
                      {new Date(alert.timestamp || alert.createdAt).toLocaleString()}
                    </td>
                    <td className="p-3 text-blue-400 font-bold">{alert.deviceId || 'ESP32-01'}</td>
                    <td className="p-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-rose-500/20 text-rose-400 border border-rose-500/40">
                        {alert.severity || 'Critical'}
                      </span>
                    </td>
                    <td className="p-3 font-bold text-white">{alert.impactForce || 0}g</td>
                    <td className="p-3 font-bold text-amber-400">{alert.tiltAngle || 0}°</td>
                    <td className="p-3 text-slate-300">{alert.location || 'GPS Location'}</td>
                    <td className="p-3 text-emerald-400">{alert.smsStatus || 'Sent'}</td>
                    <td className="p-3 flex items-center gap-2">
                      <button
                        onClick={() => setSelectedAlert(alert)}
                        className="p-1.5 bg-blue-600/20 text-blue-400 hover:bg-blue-600/40 rounded-lg transition-all"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handlePrintReport(alert)}
                        className="p-1.5 bg-indigo-600/20 text-indigo-400 hover:bg-indigo-600/40 rounded-lg transition-all"
                        title="Download Report"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Incident Detail Modal */}
      {selectedAlert && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="glass-card max-w-lg w-full p-6 space-y-4 rounded-3xl border border-rose-500/40 text-xs font-mono">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-black text-rose-400 uppercase tracking-wider">
                🚨 Incident Detail: {selectedAlert.alertId}
              </h3>
              <button
                onClick={() => setSelectedAlert(null)}
                className="text-slate-400 hover:text-white font-bold text-sm"
              >
                ✕
              </button>
            </div>

            <div className="space-y-2">
              <p><strong>Device ID:</strong> {selectedAlert.deviceId}</p>
              <p><strong>Vehicle Number:</strong> {selectedAlert.vehicleNumber || 'VEH-IOT-9924'}</p>
              <p><strong>Timestamp:</strong> {new Date(selectedAlert.timestamp || selectedAlert.createdAt).toLocaleString()}</p>
              <p><strong>Severity:</strong> {selectedAlert.severity}</p>
              <p><strong>Impact Force Peak:</strong> {selectedAlert.impactForce}g</p>
              <p><strong>Tilt Angle:</strong> {selectedAlert.tiltAngle}°</p>
              <p><strong>Location:</strong> {selectedAlert.location}</p>
              <p><strong>Reason:</strong> {selectedAlert.reason}</p>
            </div>

            <div className="pt-3 border-t border-slate-800 flex justify-end gap-2">
              <button
                onClick={() => handlePrintReport(selectedAlert)}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold"
              >
                Print PDF Report
              </button>
              <button
                onClick={() => setSelectedAlert(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccidentHistory;
