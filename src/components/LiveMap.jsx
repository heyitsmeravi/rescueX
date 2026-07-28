import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import * as L from 'leaflet';
import { Navigation, Compass, MapPin } from 'lucide-react';
import { useIoT } from '../context/useIoT';

const leafletObj = L.default || L;

// Helper for custom div icon with safety try-catch fallback
const getCustomIcon = (color, isPulse = false) => {
  try {
    if (leafletObj && leafletObj.divIcon) {
      const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${color}" width="34" height="34" stroke="#ffffff" stroke-width="1.5">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        </svg>
      `;
      return leafletObj.divIcon({
        className: 'custom-map-icon',
        html: `
          <div style="position:relative; display:flex; align-items:center; justify-content:center;">
            ${isPulse ? `<div style="position:absolute; width:40px; height:40px; border-radius:50%; background-color:#ef4444; opacity:0.75; animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>` : ''}
            ${svg}
          </div>
        `,
        iconSize: [34, 34],
        iconAnchor: [17, 34],
        popupAnchor: [0, -30]
      });
    }
  } catch (err) {
    console.warn("Leaflet custom icon creation warning:", err);
  }
  return null;
};

// Component to re-center map dynamically
const MapRecenter = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    if (map && center && Array.isArray(center) && !isNaN(center[0]) && !isNaN(center[1])) {
      try {
        map.flyTo(center, map.getZoom(), { animate: true, duration: 1.2 });
      } catch (e) {
        console.warn("Map recenter warning:", e);
      }
    }
  }, [center, map]);
  return null;
};

const LiveMap = ({ height = "400px" }) => {
  const { telemetry, isAccidentActive } = useIoT();
  const [hasMapError, setHasMapError] = useState(false);

  const gps = telemetry?.gps || { lat: 12.9716, lng: 77.5946, locationName: "Awaiting GPS Satellite Lock...", direction: "N" };
  const nearestHospital = telemetry?.nearestHospital || { name: "City Hospital Emergency", dist: "1.8 km", eta: "4 mins", phone: "+91 80 2345 6789", lat: 12.9780, lng: 77.5990 };
  const nearestPolice = telemetry?.nearestPolice || { name: "Central Police Station", dist: "1.2 km", eta: "3 mins", phone: "+91 80 1000 0100", lat: 12.9690, lng: 77.5890 };

  const vehiclePosition = [gps.lat || 12.9716, gps.lng || 77.5946];
  const hospitalPosition = [nearestHospital.lat || 12.9780, nearestHospital.lng || 77.5990];
  const policePosition = [nearestPolice.lat || 12.9690, nearestPolice.lng || 77.5890];

  const vehicleIcon = getCustomIcon(isAccidentActive ? '#ef4444' : '#3b82f6', isAccidentActive);
  const hospitalIcon = getCustomIcon('#10b981');
  const policeIcon = getCustomIcon('#f59e0b');

  if (hasMapError) {
    return (
      <div style={{ height }} className="w-full rounded-2xl bg-slate-900 border border-slate-800 p-6 flex flex-col items-center justify-center text-center space-y-3">
        <MapPin className="w-8 h-8 text-blue-400" />
        <h4 className="text-sm font-bold text-white uppercase">GPS Live Telemetry Location</h4>
        <p className="text-xs text-slate-400 font-mono">{gps.locationName} ({gps.lat}°, {gps.lng}°)</p>
        <button onClick={() => setHasMapError(false)} className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-bold">
          Reload Interactive Map
        </button>
      </div>
    );
  }

  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-slate-800 shadow-2xl glass-card">
      {/* Map Control Bar Overlay */}
      <div className="absolute top-3 left-3 right-3 z-[1000] flex flex-wrap items-center justify-between gap-3 bg-slate-900/90 backdrop-blur-md p-3 rounded-xl border border-slate-800 text-xs">
        <div className="flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full ${isAccidentActive ? 'bg-rose-500 animate-ping' : 'bg-emerald-500'}`} />
          <span className="font-bold text-white uppercase font-mono tracking-wider">
            {isAccidentActive ? '🚨 ACCIDENT DISPATCH MAP' : 'GPS VEHICLE TELEMETRY MAP'}
          </span>
        </div>

        <div className="flex items-center gap-4 text-slate-300 font-mono">
          <div className="flex items-center gap-1.5">
            <Navigation className="w-3.5 h-3.5 text-blue-400" />
            <span>{gps.lat.toFixed(4)}°, {gps.lng.toFixed(4)}°</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-indigo-400" />
            <span>{gps.direction}</span>
          </div>
        </div>
      </div>

      <div style={{ height }}>
        <MapContainer
          center={vehiclePosition}
          zoom={14}
          scrollWheelZoom={true}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <MapRecenter center={vehiclePosition} />

          <Circle
            center={vehiclePosition}
            radius={isAccidentActive ? 800 : 400}
            pathOptions={{
              color: isAccidentActive ? '#ef4444' : '#3b82f6',
              fillColor: isAccidentActive ? '#ef4444' : '#3b82f6',
              fillOpacity: 0.15,
              weight: 1.5
            }}
          />

          <Marker position={vehiclePosition} icon={vehicleIcon || undefined}>
            <Popup>
              <div className="p-1 max-w-xs text-slate-900">
                <div className="font-bold text-sm text-blue-600 mb-1">
                  🚘 Smart IoT Vehicle ({telemetry.vehicleId})
                </div>
                <p className="text-xs text-slate-600"><strong>Status:</strong> {isAccidentActive ? '🔴 ACCIDENT DETECTED' : '🟢 Safe / Moving'}</p>
                <p className="text-xs text-slate-600"><strong>Speed:</strong> {telemetry.speed} km/h</p>
                <p className="text-xs text-slate-600"><strong>Location:</strong> {gps.locationName}</p>
              </div>
            </Popup>
          </Marker>

          <Marker position={hospitalPosition} icon={hospitalIcon || undefined}>
            <Popup>
              <div className="p-1 text-slate-900">
                <div className="font-bold text-sm text-emerald-600">🏥 {nearestHospital.name}</div>
                <p className="text-xs text-slate-600"><strong>Distance:</strong> {nearestHospital.dist} (ETA: {nearestHospital.eta})</p>
                <p className="text-xs text-slate-600"><strong>Phone:</strong> {nearestHospital.phone}</p>
              </div>
            </Popup>
          </Marker>

          <Marker position={policePosition} icon={policeIcon || undefined}>
            <Popup>
              <div className="p-1 text-slate-900">
                <div className="font-bold text-sm text-amber-600">🚔 {nearestPolice.name}</div>
                <p className="text-xs text-slate-600"><strong>Distance:</strong> {nearestPolice.dist} (ETA: {nearestPolice.eta})</p>
                <p className="text-xs text-slate-600"><strong>Phone:</strong> {nearestPolice.phone}</p>
              </div>
            </Popup>
          </Marker>
        </MapContainer>
      </div>

      <div className="p-3 bg-slate-950/80 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-slate-300">
            <span className="w-3 h-3 rounded-full bg-blue-500" /> Vehicle Marker
          </span>
          <span className="flex items-center gap-1.5 text-slate-300">
            <span className="w-3 h-3 rounded-full bg-emerald-500" /> Nearest Hospital ({nearestHospital.dist})
          </span>
          <span className="flex items-center gap-1.5 text-slate-300">
            <span className="w-3 h-3 rounded-full bg-amber-500" /> Police Station ({nearestPolice.dist})
          </span>
        </div>
        <span className="text-[11px] text-slate-400 font-mono">OpenStreetMap GIS Engine</span>
      </div>
    </div>
  );
};

export default LiveMap;
