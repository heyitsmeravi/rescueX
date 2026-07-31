import { useState, useEffect } from 'react';
import { sensorService } from '../api/sensorService';
import { realtimeIoTService } from '../services/websocket';
import { DEFAULT_TELEMETRY } from '../types/telemetry';

export const useSensors = () => {
  const [sensorData, setSensorData] = useState(DEFAULT_TELEMETRY);

  useEffect(() => {
    // Initial fetch from REST API
    sensorService.getSensorData().then(data => {
      if (data) setSensorData(prev => ({ ...prev, ...data }));
    });

    // Subscribe to live telemetry stream from Socket.IO
    const unsubscribe = realtimeIoTService.subscribe('telemetry', (payload) => {
      if (payload) {
        console.log('⚡ [SOCKET.IO] Live Telemetry Received:', payload);
        setSensorData(prev => ({
          ...prev,
          ...payload,
          lastUpdated: new Date()
        }));
      }
    });

    return unsubscribe;
  }, []);

  return { sensorData };
};
