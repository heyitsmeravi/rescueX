import React, { useState } from 'react';
import { Settings as SettingsIcon, Save, RotateCcw, PhoneCall, ShieldAlert, Car, Bell, Server, HardDrive } from 'lucide-react';
import { useIoT } from '../context/useIoT';

const Settings = () => {
  const { settings, saveSettings, addToast } = useIoT();
  const [formState, setFormState] = useState({ ...settings });

  const handleSave = async (e) => {
    e.preventDefault();
    await saveSettings(formState);
    addToast('Configuration settings saved to MongoDB successfully!', 'success');
  };

  const handleReset = () => {
    setFormState({ ...settings });
    addToast('Reset form to stored settings', 'info');
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Header */}
      <div className="p-6 glass-card border-blue-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-blue-600/20 text-blue-400 rounded-2xl border border-blue-500/40">
            <SettingsIcon className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white uppercase tracking-wider">
              OPERATOR CONFIGURATION & EMERGENCY CONTACTS
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Dispatch Numbers, Threshold Parameters & Hardware Sync Configuration
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-xl border border-slate-700 flex items-center gap-1.5 transition-all"
          >
            <RotateCcw className="w-4 h-4" /> Reset Form
          </button>
          <button
            type="submit"
            className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-black uppercase tracking-wider rounded-xl flex items-center gap-2 shadow-lg transition-all"
          >
            <Save className="w-4 h-4" /> Save Configuration
          </button>
        </div>
      </div>

      {/* Grid of Configuration Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Section 1: Emergency Contact Dispatch Configuration */}
        <div className="glass-card p-6 space-y-4">
          <h3 className="text-sm font-black uppercase text-white tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
            <PhoneCall className="w-4 h-4 text-emerald-400" />
            Emergency Contacts & Dispatch Targets
          </h3>
          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-400 mb-1 font-semibold">Primary Emergency Contact (Contact 1)</label>
              <input
                type="text"
                value={formState.primaryEmergencyNumber || ''}
                onChange={(e) => setFormState({ ...formState, primaryEmergencyNumber: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="block text-slate-400 mb-1 font-semibold">Secondary Family Contact (Contact 2)</label>
              <input
                type="text"
                value={formState.secondaryEmergencyNumber || ''}
                onChange={(e) => setFormState({ ...formState, secondaryEmergencyNumber: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="block text-slate-400 mb-1 font-semibold">Hospital Dispatch Contact</label>
              <input
                type="text"
                value={formState.hospitalContact || '+91 80 2345 6789'}
                onChange={(e) => setFormState({ ...formState, hospitalContact: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="block text-slate-400 mb-1 font-semibold">Police Station Contact</label>
              <input
                type="text"
                value={formState.policeContact || '112'}
                onChange={(e) => setFormState({ ...formState, policeContact: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Fleet & Vehicle Metadata */}
        <div className="glass-card p-6 space-y-4">
          <h3 className="text-sm font-black uppercase text-white tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
            <Car className="w-4 h-4 text-blue-400" />
            Vehicle & Driver Metadata
          </h3>
          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-400 mb-1 font-semibold">Vehicle License Plate Number</label>
              <input
                type="text"
                value={formState.vehicleNumber || 'VEH-IOT-9924'}
                onChange={(e) => setFormState({ ...formState, vehicleNumber: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1 font-semibold">Vehicle Model / Description</label>
              <input
                type="text"
                value={formState.vehicleName || 'Smart Vehicle IoT Gateway'}
                onChange={(e) => setFormState({ ...formState, vehicleName: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1 font-semibold">Vehicle Owner Name</label>
              <input
                type="text"
                value={formState.ownerName || 'Vehicle Fleet Owner'}
                onChange={(e) => setFormState({ ...formState, ownerName: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1 font-semibold">Assigned Driver Name</label>
              <input
                type="text"
                value={formState.driverName || 'Assigned Driver'}
                onChange={(e) => setFormState({ ...formState, driverName: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Hardware G-Force Threshold Parameters */}
        <div className="glass-card p-6 space-y-4">
          <h3 className="text-sm font-black uppercase text-white tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
            <ShieldAlert className="w-4 h-4 text-rose-400" />
            Hardware Impact Detection Thresholds
          </h3>
          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-400 mb-1 font-semibold">
                Impact G-Force Threshold (g): <span className="text-rose-400 font-bold font-mono">{formState.impactThreshold}g</span>
              </label>
              <input
                type="range"
                min="2.0"
                max="8.0"
                step="0.5"
                value={formState.impactThreshold || 4.0}
                onChange={(e) => setFormState({ ...formState, impactThreshold: parseFloat(e.target.value) })}
                className="w-full cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1 font-semibold">
                Rollover Tilt Threshold (Degrees): <span className="text-indigo-400 font-bold font-mono">{formState.tiltAngleThreshold}°</span>
              </label>
              <input
                type="range"
                min="15"
                max="60"
                step="5"
                value={formState.tiltAngleThreshold || 30}
                onChange={(e) => setFormState({ ...formState, tiltAngleThreshold: parseInt(e.target.value) })}
                className="w-full cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Section 4: Server REST API & Socket Endpoints */}
        <div className="glass-card p-6 space-y-4">
          <h3 className="text-sm font-black uppercase text-white tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
            <Server className="w-4 h-4 text-indigo-400" />
            Backend Connection Endpoints
          </h3>
          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-400 mb-1 font-semibold">Server REST API Base URL</label>
              <input
                type="text"
                value={formState.serverUrl || 'http://localhost:5000/api'}
                onChange={(e) => setFormState({ ...formState, serverUrl: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1 font-semibold">Socket.IO Stream Endpoint</label>
              <input
                type="text"
                value={formState.mqttBroker || 'ws://localhost:5000'}
                onChange={(e) => setFormState({ ...formState, mqttBroker: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono"
              />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default Settings;
