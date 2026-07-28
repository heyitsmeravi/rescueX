import { useState, useEffect } from 'react';
import { alertService } from '../api/alertService';
import { realtimeIoTService } from '../services/websocket';

export const useAlerts = () => {
  const [alertState, setAlertState] = useState({
    isAccidentActive: false,
    accidentSeverity: "Safe",
    confidence: 0,
    impactForce: 0,
    timestamp: null,
    location: null
  });

  const [alertHistory, setAlertHistory] = useState([]);

  useEffect(() => {
    // Initial fetch from REST API
    alertService.getAlerts().then(history => {
      if (Array.isArray(history)) setAlertHistory(history);
    });

    // Subscribe to realtime alert events from backend
    const unsubscribe = realtimeIoTService.subscribe('alert', (payload) => {
      if (payload) {
        setAlertState({
          isAccidentActive: !!payload.accidentDetected,
          accidentSeverity: payload.severity || "Critical",
          confidence: payload.confidence || 95,
          impactForce: payload.impactForce || 0,
          timestamp: payload.timestamp || new Date().toISOString(),
          location: payload.location || "Unknown Location"
        });

        if (payload.accidentDetected) {
          const newAlertRecord = {
            id: payload.id || `ALT-${Date.now()}`,
            vehicle: payload.vehicleId || "KA-01-EQ-9924",
            date: new Date().toISOString().slice(0, 10),
            time: new Date().toLocaleTimeString(),
            severity: payload.severity || "Critical",
            location: payload.location || "GPS Location",
            sms: payload.smsStatus || "Sent",
            call: payload.callStatus || "Initiated",
            status: "Active Alert",
            impactForce: `${payload.impactForce || 0}g`,
            angle: `${payload.tiltAngle || 0}°`
          };
          setAlertHistory(prev => [newAlertRecord, ...prev]);
        }
      }
    });

    return unsubscribe;
  }, []);

  const triggerManualAlert = async (severity = 'Critical') => {
    const res = await alertService.triggerManualAlert(severity);
    if (res && res.success) {
      setAlertState({
        isAccidentActive: true,
        accidentSeverity: severity,
        confidence: 100,
        impactForce: 6.8,
        timestamp: new Date().toISOString(),
        location: "Manual Test Alert Location"
      });
    }
    return res;
  };

  const resolveAlert = async (alertId) => {
    const res = await alertService.resolveAlert(alertId);
    setAlertState({
      isAccidentActive: false,
      accidentSeverity: "Safe",
      confidence: 0,
      impactForce: 0,
      timestamp: null,
      location: null
    });
    return res;
  };

  return {
    alertState,
    alertHistory,
    setAlertHistory,
    triggerManualAlert,
    resolveAlert
  };
};
