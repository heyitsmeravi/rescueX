import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, CheckCircle, AlertTriangle, Info, X } from 'lucide-react';
import { useIoT } from '../context/useIoT';

const ToastNotification = () => {
  const { toasts, removeToast } = useIoT();

  return (
    <div className="fixed top-20 right-5 z-[2000] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          const isError = toast.type === 'error';
          const isSuccess = toast.type === 'success';
          const isWarning = toast.type === 'warning';

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 50, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl shadow-2xl border backdrop-blur-xl ${
                isError
                  ? 'bg-rose-950/90 border-rose-500/60 text-rose-100 shadow-rose-950/50'
                  : isSuccess
                  ? 'bg-emerald-950/90 border-emerald-500/60 text-emerald-100 shadow-emerald-950/50'
                  : isWarning
                  ? 'bg-amber-950/90 border-amber-500/60 text-amber-100 shadow-amber-950/50'
                  : 'bg-slate-900/90 border-blue-500/60 text-slate-100 shadow-slate-950/50'
              }`}
            >
              <div className="mt-0.5 shrink-0">
                {isError && <ShieldAlert className="w-5 h-5 text-rose-400 animate-pulse" />}
                {isSuccess && <CheckCircle className="w-5 h-5 text-emerald-400" />}
                {isWarning && <AlertTriangle className="w-5 h-5 text-amber-400" />}
                {!isError && !isSuccess && !isWarning && <Info className="w-5 h-5 text-blue-400" />}
              </div>
              <div className="flex-1 text-sm font-medium leading-tight">
                {toast.message}
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};

export default ToastNotification;
