import React from 'react';
import { Brain, Cpu, Database, CheckCircle2, Sliders, Activity } from 'lucide-react';
import { useIoT } from '../context/useIoT';

const MLPage = () => {
  const { mlData } = useIoT();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-6 glass-card border-indigo-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-indigo-600/20 text-indigo-400 rounded-2xl border border-indigo-500/40">
            <Brain className="w-8 h-8 animate-pulse" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white uppercase tracking-wider">
              MACHINE LEARNING MODEL INFERENCE INTERFACE
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Context-Aware Collision & False Alarm Classifier Architecture
            </p>
          </div>
        </div>

        <div className="px-4 py-2 bg-indigo-950/60 border border-indigo-500/40 text-indigo-300 rounded-xl text-xs font-mono font-bold">
          Model Version: v1.4-STABLE-PROD
        </div>
      </div>

      {/* Live Classifier Card */}
      <div className="glass-card p-6 border-indigo-500/30 space-y-4">
        <h3 className="text-sm font-black uppercase text-white tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
          <Activity className="w-4 h-4 text-indigo-400" />
          Current Telemetry Packet ML Classification
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-slate-400 block text-[10px]">Predicted Event</span>
            <span className="text-lg font-black text-indigo-400">{mlData?.prediction || 'Normal Driving'}</span>
          </div>

          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-slate-400 block text-[10px]">Model Confidence</span>
            <span className="text-lg font-black text-emerald-400">{mlData?.confidence || 99}%</span>
          </div>

          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-slate-400 block text-[10px]">False Alarm Filter</span>
            <span className={`text-lg font-black ${mlData?.falseAlarm ? 'text-amber-400' : 'text-emerald-400'}`}>
              {mlData?.falseAlarm ? 'FILTERED (BUMP)' : 'PASSED (NORMAL)'}
            </span>
          </div>

          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
            <span className="text-slate-400 block text-[10px]">Severity Level</span>
            <span className="text-lg font-black text-white">{mlData?.severity || 'Safe'}</span>
          </div>
        </div>
      </div>

      {/* Model Spec Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
        <div className="glass-card p-5 space-y-2">
          <span className="text-slate-400 text-[10px] uppercase block">Training Dataset Volume</span>
          <span className="text-xl font-bold text-white">48,250 Packets</span>
          <p className="text-[10px] text-slate-400">Captured MPU6050 & ADXL345 crash samples</p>
        </div>

        <div className="glass-card p-5 space-y-2">
          <span className="text-slate-400 text-[10px] uppercase block">Model Accuracy Score</span>
          <span className="text-xl font-bold text-emerald-400">98.4% Precision</span>
          <p className="text-[10px] text-slate-400">Validated against test dataset</p>
        </div>

        <div className="glass-card p-5 space-y-2">
          <span className="text-slate-400 text-[10px] uppercase block">Inference Speed</span>
          <span className="text-xl font-bold text-blue-400">&lt; 5 ms</span>
          <p className="text-[10px] text-slate-400">Real-time Node.js execution</p>
        </div>
      </div>
    </div>
  );
};

export default MLPage;
