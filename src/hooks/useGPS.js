import { useState, useEffect } from 'react';
import { locationService } from '../api/locationService';
import { realtimeIoTService } from '../services/websocket';
import { DEFAULT_ROAD_INTELLIGENCE } from '../types/telemetry';

export const useGPS = () => {
  const [gpsData, setGpsData] = useState({
    lat: 0.0,
    lng: 0.0,
    alt: 0,
    direction: "--",
    locationName: "Awaiting GPS Signal...",
    district: "--",
    state: "--",
    satellites: 0,
    status: "Searching...",
    accuracy: "--"
  });

  const [roadIntelligence, setRoadIntelligence] = useState(DEFAULT_ROAD_INTELLIGENCE);

  useEffect(() => {
    // Initial fetch from REST API
    locationService.getGPSData().then(data => {
      if (data) setGpsData(prev => ({ ...prev, ...data }));
    });

    // Subscribe to telemetry stream
    const unsubscribe = realtimeIoTService.subscribe('telemetry', (payload) => {
      if (payload && payload.gps) {
        setGpsData(prev => ({ ...prev, ...payload.gps }));
      }
    });

    return unsubscribe;
  }, []);

  // Fetch road intelligence when GPS updates
  useEffect(() => {
    if (gpsData.lat && gpsData.lng) {
      locationService.getRoadHazards(gpsData.lat, gpsData.lng).then(hazards => {
        if (hazards) setRoadIntelligence(prev => ({ ...prev, ...hazards }));
      });
    }
  }, [gpsData.lat, gpsData.lng]);

  return { gpsData, roadIntelligence };
};
