import { useState, useEffect } from 'react';
import { realtimeIoTService } from '../services/websocket';
import { apiClient } from '../services/apiClient';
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

    const checkBackendHealth = async () => {
      try {
        const res = await apiClient.get('/device/status');
        const isBackendUp = res !== null;
        setConnectionStatus(prev => ({
          ...prev,
          backend: isBackendUp,
          iotDevice: isBackendUp ? (res?.isOnline ?? prev.iotDevice) : false
        }));
      } catch (err) {
        setConnectionStatus(prev => ({ ...prev, backend: false, iotDevice: false }));
      }
    };

    // Ping backend REST API immediately and every 5 seconds
    checkBackendHealth();
    const intervalId = setInterval(checkBackendHealth, 5000);

    const handleOnline = () => setConnectionStatus(prev => ({ ...prev, internet: true }));
    const handleOffline = () => setConnectionStatus(prev => ({ ...prev, internet: false }));

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Subscribe to backend Socket.IO connection updates
    const unsubscribe = realtimeIoTService.subscribe('connection', (status) => {
      if (status) {
        setConnectionStatus(prev => ({
          ...prev,
          ...status,
          backend: status.backend !== undefined ? status.backend : prev.backend,
          lastPing: new Date()
        }));
      }
    });

    return () => {
      clearInterval(intervalId);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      unsubscribe();
    };
  }, []);

  return { connectionStatus };
};
