import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Sparkles, AlertTriangle, ShieldCheck, Milestone, Car } from 'lucide-react';
import { useIoT } from '../context/useIoT';

const MLPredictionCard = () => {
  const { mlData } = useIoT();
  const {
    prediction,
    confidence,
    falseAlarm,
    severity,
    predictedReason,
    roadCondition,
    vehicleState,
    bumpType
  } = mlData || {};

  const isCollision = severity === 'Critical' || severity === 'Medium' || prediction?.includes('Collision') || prediction?.includes('Rollover');

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className={`glass-card p-6 border rounded-2xl space-y-4 relative overflow-hidden ${
        isCollision
          ? 'border-rose-500/60 bg-rose-950/30 shadow-rose-950/50'
          : 'border-blue-500/30 bg-gradient-to-br from-slate-900/90 via-slate-900/95 to-slate-950/90'
      }`}
    >
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-xl border ${
            isCollision ? 'bg-rose-500/20 text-rose-400 border-rose-500/40 animate-pulse' : 'bg-purple-500/20 text-purple-400 border-purple-500/40'
          }`}>
            <Brain className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-sm font-black uppercase text-white tracking-wider flex items-center gap-2">
              CONTEXT-AWARE ML COLLISION INFERENCE
              <Sparkles className="w-4 h-4 text-amber-400" />
            </h3>
            <p className="text-[11px] text-slate-400">Backend Deep Learning Model (TensorFlow / PyTorch Micro-Inference)</p>
          </div>
        </div>

        <div className="text-right font-mono">
          <span className="text-2xl font-black text-purple-400">{confidence || 0}%</span>
          <span className="text-[10px] text-slate-400 block uppercase">Confidence Score</span>
        </div>
      </div>

      {/* Main Classification Result Badge */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
        <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-400 uppercase block">Model Prediction</span>
          <span className={`text-base font-extrabold ${isCollision ? 'text-rose-400' : 'text-emerald-400'}`}>
            {prediction || 'Normal Driving'}
          </span>
        </div>

        <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-400 uppercase block">Feature Classification</span>
          <span className="text-base font-extrabold text-amber-400">
            {bumpType || 'Normal Road Surface'}
          </span>
        </div>

        <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-400 uppercase block">False Alarm Filter</span>
          <span className={`text-base font-extrabold ${falseAlarm ? 'text-amber-400' : 'text-emerald-400'}`}>
            {falseAlarm ? '⚠️ FALSE ALARM' : '🟢 VALID EVENT'}
          </span>
        </div>
      </div>

      {/* Reason & Environment Detail */}
      <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-2 text-xs">
        <div className="flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-white block">Inference Decision Rationale:</span>
            <p className="text-slate-300 leading-relaxed text-[11px]">
              {predictedReason || 'Model analyzing live G-force waveform, gyro tilt angle, and map GIS data...'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800/80 text-[11px] font-mono text-slate-400">
          <div className="flex items-center gap-1.5">
            <Milestone className="w-3.5 h-3.5 text-blue-400" />
            <span>Road: <strong className="text-slate-200">{roadCondition || 'Good'}</strong></span>
          </div>
          <div className="flex items-center gap-1.5">
            <Car className="w-3.5 h-3.5 text-indigo-400" />
            <span>State: <strong className="text-slate-200">{vehicleState || 'In Motion'}</strong></span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MLPredictionCard;
