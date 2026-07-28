import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, PhoneCall } from 'lucide-react';
import { useIoT } from '../context/useIoT';

const FloatingEmergencyBtn = () => {
  const { setIsEmergencyModalOpen, isAccidentActive } = useIoT();

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => setIsEmergencyModalOpen(true)}
      className={`fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-5 py-4 rounded-full font-black text-sm text-white shadow-2xl transition-all border ${
        isAccidentActive
          ? 'bg-gradient-to-r from-rose-600 to-red-700 border-red-400 animate-bounce shadow-rose-900/90 text-glow-red'
          : 'bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 border-rose-400/60 shadow-rose-950/80 hover:shadow-rose-600/50'
      }`}
    >
      <div className="relative">
        <ShieldAlert className="w-6 h-6 animate-pulse" />
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-white rounded-full animate-ping" />
      </div>
      <span className="tracking-wider uppercase font-mono">EMERGENCY SOS</span>
    </motion.button>
  );
};

export default FloatingEmergencyBtn;
