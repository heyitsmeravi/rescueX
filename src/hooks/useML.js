import { useState, useEffect } from 'react';
import { mlService } from '../api/mlService';
import { realtimeIoTService } from '../services/websocket';
import { DEFAULT_ML_PREDICTION } from '../types/telemetry';

export const useML = () => {
  const [mlData, setMlData] = useState(DEFAULT_ML_PREDICTION);

  useEffect(() => {
    // Initial fetch from REST API
    mlService.getMLPrediction().then(data => {
      if (data) setMlData(prev => ({ ...prev, ...data }));
    });

    // Subscribe to realtime ML inference stream from backend
    const unsubscribe = realtimeIoTService.subscribe('ml', (payload) => {
      if (payload) {
        setMlData(prev => ({ ...prev, ...payload }));
      }
    });

    return unsubscribe;
  }, []);

  return { mlData };
};
