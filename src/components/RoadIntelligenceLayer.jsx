import React from 'react';
import { Milestone, CloudSun, AlertCircle, ShieldAlert, Construction, School, Compass } from 'lucide-react';
import { useIoT } from '../context/useIoT';

const RoadIntelligenceLayer = () => {
  const { roadIntelligence } = useIoT();
  const {
    speedBreakers = [],
    potholes = [],
    sharpTurns = [],
    blindCurves = [],
    schoolZones = [],
    accidentProneAreas = [],
    constructionZones = [],
    trafficDensity = 'Normal',
    roadCondition = 'Good Asphalt',
    weather = { condition: 'Clear', temperature: 31.8, humidity: 56 }
  } = roadIntelligence || {};

  return (
    <div className="glass-card p-6 rounded-2xl space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <h3 className="text-sm font-black uppercase text-white tracking-wider flex items-center gap-2">
          <Milestone className="w-4 h-4 text-amber-400" />
          CONTEXT-AWARE ROAD INTELLIGENCE STREAM
        </h3>
        <span className="text-xs font-mono text-emerald-400 font-bold">
          Traffic: {trafficDensity}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
        <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span>Speed Breakers</span>
            <span className="w-2 h-2 rounded-full bg-amber-400" />
          </div>
          <div className="text-lg font-bold text-amber-400">{speedBreakers.length} Nearby</div>
        </div>

        <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span>Potholes Mapped</span>
            <span className="w-2 h-2 rounded-full bg-orange-400" />
          </div>
          <div className="text-lg font-bold text-orange-400">{potholes.length} Nearby</div>
        </div>

        <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span>Accident Prone Zones</span>
            <span className="w-2 h-2 rounded-full bg-rose-400" />
          </div>
          <div className="text-lg font-bold text-rose-400">{accidentProneAreas.length} Mapped</div>
        </div>

        <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span>School / Blind Curves</span>
            <span className="w-2 h-2 rounded-full bg-blue-400" />
          </div>
          <div className="text-lg font-bold text-blue-400">{schoolZones.length + blindCurves.length} Hazards</div>
        </div>
      </div>

      <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-300">
        <div className="flex items-center gap-2">
          <CloudSun className="w-4 h-4 text-amber-400" />
          <span>Weather: <strong>{weather.condition} ({weather.temperature}°C, {weather.humidity}% RH)</strong></span>
        </div>
        <div>
          <span>Road Quality: <strong className="text-emerald-400">{roadCondition}</strong></span>
        </div>
      </div>
    </div>
  );
};

export default RoadIntelligenceLayer;
