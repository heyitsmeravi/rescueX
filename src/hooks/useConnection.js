import { useState, useEffect } from 'react';
import { realtimeIoTService } from '../services/websocket';
import { DEFAULT_CONNECTION_STATUS } from '../types/telemetry';

export const useConnection = () => {
  const [connectionStatus, setConnectionStatus] = useState(DEFAULT_CONNECTION_STATUS);

  useEffect(() => {
    // Initial check
    setConnectionStatus(prev => ({
      ...prev,
      frontend: true,
      internet: navigator.onLine
    }));

    const handleOnline = () => setConnectionStatus(prev => ({ ...prev, internet: true }));
    const handleOffline = () => setConnectionStatus(prev => ({ ...prev, internet: false }));

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Subscribe to backend connection updates
    const unsubscribe = realtimeIoTService.subscribe('connection', (status) => {
      if (status) {
        setConnectionStatus(prev => ({
          ...prev,
          ...status,
          lastPing: new Date()
        }));
      }
    });

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      unsubscribe();
    };
  }, []);

  return { connectionStatus };
};
