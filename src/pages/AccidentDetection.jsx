import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldAlert,
  ShieldCheck,
  Send,
  PhoneCall,
  Share2,
  XCircle,
  MapPin,
  CloudSun,
  Milestone,
  CheckCircle2,
  AlertOctagon,
  Download,
  Brain
} from 'lucide-react';
import { useIoT } from '../context/useIoT';
import { exportReportToPrint } from '../utils/exportUtils';
import MLPredictionCard from '../components/MLPredictionCard';

const AccidentDetection = () => {
  const {
    telemetry,
    isAccidentActive,
    accidentSeverity,
    emergencyCountdown,
    triggerAccident,
    resolveAccident,
    sendSMSAgain,
    startCallAgain,
    shareLiveLocation,
    vehicleInfo,
    mlData,
    addToast
  } = useIoT();

  const handleDownloadReport = () => {
    exportReportToPrint({
      id: `INC-${Date.now()}`,
      vehicle: vehicleInfo.vehicleNumber,
      severity: accidentSeverity,
      timestamp: new Date().toLocaleString(),
      impactForce: `${telemetry.impactForce}g`,
      angle: `${telemetry.tiltAngle}°`,
      speed: `${telemetry.speed} km/h`,
      location: `${telemetry.gps.lat}° N, ${telemetry.gps.lng}° E (${telemetry.gps.locationName})`
    });
    addToast('Generating printable PDF incident report...', 'info');
  };

  return (
    <div className={`space-y-6 transition-all duration-500 ${
      isAccidentActive ? 'p-2 rounded-3xl' : ''
    }`}>
      {/* Simulation Control Banner for Testing Backend Payload */}
      <div className="p-4 glass-card border-blue-500/30 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <AlertOctagon className={`w-6 h-6 ${isAccidentActive ? 'text-rose-400 animate-pulse' : 'text-blue-400'}`} />
          <div>
            <h2 className="text-sm font-bold text-white uppercase">Backend Emergency Dispatch Receptor Station</h2>
            <p className="text-xs text-slate-400">Receives real-time IoT impact events & machine learning inference from Node.js backend</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => triggerAccident('Minor')}
            className="px-3 py-1.5 bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded-xl text-xs font-bold hover:bg-amber-500/30 transition-all"
          >
            Trigger Minor Crash Event
          </button>

          <button
            onClick={() => triggerAccident('Critical')}
            className="px-3 py-1.5 bg-rose-600 text-white rounded-xl text-xs font-black uppercase tracking-wider hover:bg-rose-500 transition-all shadow-lg text-glow-red animate-pulse"
          >
            Trigger Critical Crash Event
          </button>

          {isAccidentActive && (
            <button
              onClick={resolveAccident}
              className="px-4 py-1.5 bg-emerald-600 text-white font-extrabold rounded-xl text-xs hover:bg-emerald-500 transition-all"
            >
              Reset to Safe
            </button>
          )}
        </div>
      </div>

      {/* Context-Aware ML Classifier Summary */}
      <MLPredictionCard />

      {/* MAIN EMERGENCY BOARD */}
      {isAccidentActive ? (
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-card-emergency animate-siren p-6 sm:p-8 rounded-3xl space-y-6 text-white"
        >
          {/* Header & Countdown Timer */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border-b border-rose-400/30 pb-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="px-4 py-1 bg-rose-600 text-white text-xs font-black tracking-widest uppercase rounded-full animate-bounce">
                  🚨 BACKEND DISPATCH CONFIRMED
                </span>
                <span className="px-3 py-1 bg-white/20 text-white text-xs font-mono font-bold rounded-full border border-white/30">
                  SEVERITY: {(accidentSeverity || 'Critical').toUpperCase()}
                </span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight uppercase text-glow-red">
                🚨 ACCIDENT DETECTED BY BACKEND
              </h1>
              <p className="text-sm text-rose-100 max-w-xl">
                Impact threshold verified by backend. Automated emergency sequence active via SIM800L GSM Gateway & Socket.IO.
              </p>
            </div>

            {/* Countdown Box */}
            <div className="p-5 bg-black/50 border-2 border-rose-400 rounded-2xl flex flex-col items-center justify-center text-center min-w-[200px] shadow-2xl">
              <span className="text-[10px] uppercase font-bold text-rose-300 tracking-widest">
                AUTOMATED DISPATCH IN
              </span>
              <span className="text-4xl sm:text-5xl font-black font-mono text-rose-400 animate-pulse">
                00:{emergencyCountdown < 10 ? `0${emergencyCountdown}` : emergencyCountdown}
              </span>
              <span className="text-[10px] text-rose-200 mt-1">
                {emergencyCountdown > 0 ? 'Countdown running...' : 'Dispatched to Contacts & 112'}
              </span>
            </div>
          </div>

          {/* Automated Response Status Indicators */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
            <div className="p-3 rounded-xl border bg-emerald-950/80 border-emerald-500 text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>SMS Broadcast SENT (5/5)</span>
            </div>

            <div className="p-3 rounded-xl border bg-emerald-950/80 border-emerald-500 text-emerald-300 flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-rose-400 shrink-0 animate-bounce" />
              <span>Auto-Call DIALING 112</span>
            </div>

            <div className="p-3 rounded-xl border bg-emerald-950/80 border-emerald-500 text-emerald-300 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
              <span>Live GPS Shared</span>
            </div>

            <div className="p-3 rounded-xl border bg-emerald-950/80 border-emerald-500 text-emerald-300 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Contacts Alerted</span>
            </div>
          </div>

          {/* Telemetry Metrics at Impact */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 font-mono text-xs pt-4 border-t border-rose-400/30">
            <div className="p-3 bg-black/40 rounded-xl border border-white/10">
              <span className="text-[10px] text-rose-200 uppercase block">Impact Force Peak</span>
              <span className="text-xl font-black text-white">{telemetry.impactForce}g</span>
            </div>

            <div className="p-3 bg-black/40 rounded-xl border border-white/10">
              <span className="text-[10px] text-rose-200 uppercase block">Vehicle Tilt Angle</span>
              <span className="text-xl font-black text-amber-300">{telemetry.tiltAngle}°</span>
            </div>

            <div className="p-3 bg-black/40 rounded-xl border border-white/10">
              <span className="text-[10px] text-rose-200 uppercase block">Acceleration Z</span>
              <span className="text-xl font-black text-cyan-300">{telemetry.acceleration?.z} m/s²</span>
            </div>

            <div className="p-3 bg-black/40 rounded-xl border border-white/10">
              <span className="text-[10px] text-rose-200 uppercase block">Timestamp</span>
              <span className="text-xs font-bold text-white">{new Date().toLocaleTimeString()}</span>
            </div>

            <div className="p-3 bg-black/40 rounded-xl border border-white/10">
              <span className="text-[10px] text-rose-200 uppercase block">Weather Condition</span>
              <span className="text-xs font-bold text-slate-200 flex items-center gap-1">
                <CloudSun className="w-3.5 h-3.5 text-amber-300" /> Clear (31.8°C)
              </span>
            </div>

            <div className="p-3 bg-black/40 rounded-xl border border-white/10">
              <span className="text-[10px] text-rose-200 uppercase block">Road Type</span>
              <span className="text-xs font-bold text-slate-200 flex items-center gap-1">
                <Milestone className="w-3.5 h-3.5 text-indigo-300" /> Urban Highway
              </span>
            </div>
          </div>

          {/* Emergency Action Buttons Row */}
          <div className="pt-4 border-t border-rose-400/30 flex flex-wrap items-center gap-3">
            <button
              onClick={sendSMSAgain}
              className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow-md transition-all"
            >
              <Send className="w-4 h-4" /> Send SMS Again
            </button>

            <button
              onClick={startCallAgain}
              className="px-4 py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow-md transition-all animate-bounce"
            >
              <PhoneCall className="w-4 h-4" /> Call Again
            </button>

            <button
              onClick={shareLiveLocation}
              className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow-md transition-all"
            >
              <Share2 className="w-4 h-4" /> Share Location
            </button>

            <button
              onClick={handleDownloadReport}
              className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow-md transition-all"
            >
              <Download className="w-4 h-4" /> Download Report
            </button>

            <button
              onClick={resolveAccident}
              className="ml-auto px-5 py-2.5 bg-slate-900 border border-white/30 text-slate-200 hover:text-white font-bold text-xs rounded-xl flex items-center gap-2 transition-all"
            >
              <XCircle className="w-4 h-4 text-rose-400" /> Cancel Alert (False Alarm)
            </button>
          </div>
        </motion.div>
      ) : (
        /* NORMAL STANDBY STATE */
        <div className="p-8 glass-card border-emerald-500/30 text-center space-y-6">
          <div className="w-20 h-20 mx-auto rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center shadow-2xl">
            <ShieldCheck className="w-10 h-10" />
          </div>

          <div className="space-y-2 max-w-lg mx-auto">
            <h2 className="text-2xl font-black text-white uppercase tracking-wider">
              NO ACTIVE ACCIDENT DETECTED
            </h2>
            <p className="text-xs text-slate-400">
              The backend impact detection pipeline is on active standby. Waiting for telemetry events from ESP32 gateway.
            </p>
          </div>

          <div className="pt-4 flex justify-center gap-3">
            <button
              onClick={() => triggerAccident('Critical')}
              className="px-6 py-3 bg-rose-600 hover:bg-rose-500 text-white font-black text-xs uppercase tracking-wider rounded-2xl shadow-xl transition-all text-glow-red animate-pulse flex items-center gap-2"
            >
              <ShieldAlert className="w-4 h-4" />
              Trigger Test Crash Event
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccidentDetection;
