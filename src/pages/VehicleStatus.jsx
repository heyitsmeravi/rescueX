import React from 'react';
import {
  Car,
  User,
  ShieldCheck,
  Fuel,
  Gauge,
  MapPin,
  Clock,
  Calendar,
  FileText,
  Key,
  Compass
} from 'lucide-react';
import { useIoT } from '../context/useIoT';

const VehicleStatus = () => {
  const { vehicleInfo, telemetry, isAccidentActive } = useIoT();
  const { gps } = telemetry;

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="p-6 glass-card border-blue-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3.5 bg-blue-600/20 text-blue-400 rounded-2xl border border-blue-500/40">
            <Car className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white uppercase tracking-wider">
              VEHICLE STATUS & PROFILE
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Registered Telematics Profile & Trip Metrics
            </p>
          </div>
        </div>

        <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider ${
          isAccidentActive ? 'bg-rose-500 text-white animate-pulse' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50'
        }`}>
          {isAccidentActive ? '🚨 ACCIDENT DISPATCH MODE' : '🟢 SYSTEM SAFE'}
        </span>
      </div>

      {/* Main Grid: Vehicle Info & Trip Telemetry */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Vehicle Identity */}
        <div className="glass-card p-6 space-y-4 lg:col-span-1">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-black uppercase tracking-wider text-white flex items-center gap-2">
              <Key className="w-4 h-4 text-blue-400" />
              Registration Details
            </h3>
            <span className="text-xs font-mono font-bold text-blue-400">{vehicleInfo.vehicleNumber}</span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 flex justify-between items-center">
              <span className="text-slate-400">Vehicle Number</span>
              <span className="font-mono font-bold text-white">{vehicleInfo.vehicleNumber}</span>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 flex justify-between items-center">
              <span className="text-slate-400">Vehicle Model</span>
              <span className="font-bold text-slate-200">{vehicleInfo.model}</span>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 flex justify-between items-center">
              <span className="text-slate-400">Vehicle Type</span>
              <span className="font-semibold text-blue-400">{vehicleInfo.vehicleType}</span>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 flex justify-between items-center">
              <span className="text-slate-400">Vehicle Owner</span>
              <span className="font-semibold text-slate-200">{vehicleInfo.ownerName}</span>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 flex justify-between items-center">
              <span className="text-slate-400">Driver Name</span>
              <span className="font-semibold text-indigo-400">{vehicleInfo.driverName}</span>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 flex justify-between items-center">
              <span className="text-slate-400">VIN Number</span>
              <span className="font-mono text-[11px] text-slate-400">{vehicleInfo.vin}</span>
            </div>
          </div>
        </div>

        {/* Right Columns: Current Trip & Location Profile */}
        <div className="glass-card p-6 space-y-6 lg:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-black uppercase tracking-wider text-white flex items-center gap-2">
              <Gauge className="w-4 h-4 text-emerald-400" />
              Active Trip Metrics & Location State
            </h3>
            <span className="text-xs text-emerald-400 font-mono font-semibold">Engine: {vehicleInfo.engineStatus}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-950/60 rounded-xl border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">Current Speed</span>
              <span className="text-2xl font-black text-blue-400 font-mono">{telemetry.speed} km/h</span>
              <p className="text-[10px] text-slate-500">Live GPS velocity</p>
            </div>

            <div className="p-4 bg-slate-950/60 rounded-xl border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">Average Speed</span>
              <span className="text-2xl font-black text-indigo-400 font-mono">{vehicleInfo.avgSpeed} km/h</span>
              <p className="text-[10px] text-slate-500">Today's trip average</p>
            </div>

            <div className="p-4 bg-slate-950/60 rounded-xl border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">Maximum Speed</span>
              <span className="text-2xl font-black text-amber-400 font-mono">{vehicleInfo.maxSpeed} km/h</span>
              <p className="text-[10px] text-slate-500">Peak recorded today</p>
            </div>

            <div className="p-4 bg-slate-950/60 rounded-xl border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">Battery / Fuel Level</span>
              <span className="text-2xl font-black text-emerald-400 font-mono">{vehicleInfo.fuelLevel}%</span>
              <p className="text-[10px] text-slate-500">EV Battery Charge</p>
            </div>

            <div className="p-4 bg-slate-950/60 rounded-xl border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">Trip Distance</span>
              <span className="text-2xl font-black text-cyan-400 font-mono">{vehicleInfo.currentTripDistance} km</span>
              <p className="text-[10px] text-slate-500">Duration: {vehicleInfo.currentTripDuration}</p>
            </div>

            <div className="p-4 bg-slate-950/60 rounded-xl border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">Total Distance</span>
              <span className="text-2xl font-black text-purple-400 font-mono">{vehicleInfo.distanceTravelled} km</span>
              <p className="text-[10px] text-slate-500">Odometer reading</p>
            </div>
          </div>

          {/* Detailed Location Address Block */}
          <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-3">
            <h4 className="text-xs font-bold uppercase text-slate-300 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-rose-400" />
              Geographic Location Details
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
              <div>
                <span className="text-slate-400 block text-[10px]">Current Address</span>
                <span className="text-slate-200 font-semibold">{gps.locationName}</span>
              </div>

              <div>
                <span className="text-slate-400 block text-[10px]">GPS Coordinates</span>
                <span className="text-blue-400 font-bold">{gps.lat}° N, {gps.lng}° E</span>
              </div>

              <div>
                <span className="text-slate-400 block text-[10px]">District & State</span>
                <span className="text-slate-300">{gps.district}, {gps.state}</span>
              </div>

              <div>
                <span className="text-slate-400 block text-[10px]">Current Date & Time</span>
                <span className="text-indigo-400">{new Date().toLocaleDateString()} {new Date().toLocaleTimeString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleStatus;
