import React from 'react';
import { Brain, Sparkles, Sliders, ShieldCheck, Activity, Cpu } from 'lucide-react';
import MLPredictionCard from '../components/MLPredictionCard';
import RoadIntelligenceLayer from '../components/RoadIntelligenceLayer';
import { useIoT } from '../context/useIoT';

const MLPredictionPage = () => {
  const { mlData, telemetry } = useIoT();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="p-6 glass-card border-purple-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-purple-600/20 text-purple-400 rounded-2xl border border-purple-500/40">
            <Brain className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white uppercase tracking-wider">
              MACHINE LEARNING COLLISION INFERENCE
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Context-Aware IoT Event Classification & False Alarm Elimination
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-purple-400 bg-purple-500/10 px-3.5 py-1.5 rounded-xl border border-purple-500/30">
          <Sparkles className="w-4 h-4 text-amber-400" /> Backend Model Active
        </div>
      </div>

      {/* Main ML Prediction & Rationale Card */}
      <MLPredictionCard />

      {/* Road Intelligence Stream */}
      <RoadIntelligenceLayer />

      {/* Feature Discrimination Matrix */}
      <div className="glass-card p-6 space-y-4">
        <h3 className="text-sm font-black uppercase text-white tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
          <Sliders className="w-4 h-4 text-blue-400" />
          Context-Aware Impact Discrimination Matrix
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
          <div className="p-4 bg-slate-950/60 rounded-xl border border-slate-800 space-y-2">
            <span className="text-amber-400 font-bold block text-sm">🟡 Speed Breaker & Bump</span>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              Vertical Z-axis acceleration spike with minimal lateral tilt. Correlated with GIS map speed breaker markers to prevent false alarms.
            </p>
          </div>

          <div className="p-4 bg-slate-950/60 rounded-xl border border-slate-800 space-y-2">
            <span className="text-orange-400 font-bold block text-sm">🟠 Pothole Impact</span>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              Negative Z-axis drop followed by rapid dampening. Model filters high frequency piezo vibration from actual chassis damage.
            </p>
          </div>

          <div className="p-4 bg-slate-950/60 rounded-xl border border-slate-800 space-y-2">
            <span className="text-rose-400 font-bold block text-sm">🔴 Actual Vehicle Collision</span>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              Simultaneous multi-axis X/Y/Z G-force surge (&gt;4.0g), gyroscope roll/pitch rotation (&gt;30°), and rapid deceleration to 0 km/h.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MLPredictionPage;
