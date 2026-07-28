import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldAlert,
  PhoneCall,
  Send,
  Share2,
  X,
  MapPin,
  CheckCircle,
  AlertTriangle,
  UserCheck
} from 'lucide-react';
import { useIoT } from '../context/useIoT';

const EmergencyModal = () => {
  const {
    isEmergencyModalOpen,
    setIsEmergencyModalOpen,
    contacts,
    sendSMSAgain,
    startCallAgain,
    shareLiveLocation,
    resolveAccident,
    isAccidentActive,
    telemetry
  } = useIoT();

  if (!isEmergencyModalOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.25 }}
          className="glass-card border-rose-500/50 bg-slate-900/95 max-w-2xl w-full p-6 shadow-2xl relative overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-rose-500/20 text-rose-400 rounded-xl border border-rose-500/40 animate-pulse">
                <ShieldAlert className="w-7 h-7 text-glow-red" />
              </div>
              <div>
                <h3 className="text-xl font-black text-white tracking-wide uppercase">
                  EMERGENCY ACTION DISPATCH
                </h3>
                <p className="text-xs text-rose-300">
                  Instant IoT Safety Command & Dispatch Controls
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsEmergencyModalOpen(false)}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Telemetry Summary Strip */}
          <div className="my-4 p-3 bg-rose-950/40 border border-rose-500/30 rounded-xl flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-slate-300 font-mono">
              <MapPin className="w-4 h-4 text-rose-400" />
              <span>{telemetry.gps.locationName}</span>
            </div>
            <div className="font-bold font-mono text-rose-300">
              Impact: {telemetry.impactForce}g
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4">
            <button
              onClick={sendSMSAgain}
              className="flex items-center justify-center gap-2 p-3 bg-blue-600/30 border border-blue-500/50 text-blue-300 hover:bg-blue-600/40 rounded-xl font-bold text-xs transition-all"
            >
              <Send className="w-4 h-4" />
              Broadcast SMS
            </button>

            <button
              onClick={startCallAgain}
              className="flex items-center justify-center gap-2 p-3 bg-rose-600/30 border border-rose-500/50 text-rose-300 hover:bg-rose-600/40 rounded-xl font-bold text-xs transition-all"
            >
              <PhoneCall className="w-4 h-4 animate-bounce" />
              Dial Emergency 112
            </button>

            <button
              onClick={shareLiveLocation}
              className="flex items-center justify-center gap-2 p-3 bg-emerald-600/30 border border-emerald-500/50 text-emerald-300 hover:bg-emerald-600/40 rounded-xl font-bold text-xs transition-all"
            >
              <Share2 className="w-4 h-4" />
              Share Live GPS Link
            </button>
          </div>

          {/* Emergency Contacts List */}
          <div className="mt-4">
            <h4 className="text-xs font-extrabold uppercase text-slate-400 mb-2 flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-blue-400" />
              Dispatch Contact Matrix ({contacts.length} Configured)
            </h4>

            <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
              {contacts.map((c) => (
                <div
                  key={c.id}
                  className="p-3 bg-slate-950/60 border border-slate-800 rounded-xl flex items-center justify-between text-xs"
                >
                  <div>
                    <span className="font-bold text-slate-200">{c.name}</span>
                    <span className="text-[10px] text-slate-400 block">{c.relationship}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-blue-400 text-[11px]">{c.phone}</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                      {c.priority}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer controls */}
          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
            {isAccidentActive && (
              <button
                onClick={() => {
                  resolveAccident();
                  setIsEmergencyModalOpen(false);
                }}
                className="px-4 py-2 bg-emerald-600 text-white rounded-xl font-bold text-xs hover:bg-emerald-500 transition-all flex items-center gap-1.5"
              >
                <CheckCircle className="w-4 h-4" />
                Resolve / Stand Down Alert
              </button>
            )}

            <button
              onClick={() => setIsEmergencyModalOpen(false)}
              className="ml-auto px-5 py-2 bg-slate-800 text-slate-300 hover:text-white rounded-xl text-xs font-bold hover:bg-slate-700 transition-all"
            >
              Close Modal
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default EmergencyModal;
