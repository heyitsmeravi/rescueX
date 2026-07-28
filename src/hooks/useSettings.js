import { useState, useEffect } from 'react';
import { settingsService } from '../api/settingsService';

export const useSettings = () => {
  const [settings, setSettingsState] = useState({
    vehicleName: "Smart Vehicle IoT System (VEH-IOT-9924)",
    ownerPhone: "+91 98765 43210",
    primaryEmergencyNumber: "112",
    secondaryEmergencyNumber: "+91 80 2345 6789",
    smsGateway: "SIM800L Embedded GSM Modem",
    smsRetryCount: 3,
    callTimeoutSeconds: 30,
    impactThreshold: 4.0,
    accelerationThreshold: 3.5,
    tiltAngleThreshold: 30,
    vibrationThreshold: 8.5,
    autoEmergencyCountdown: 10,
    darkMode: true,
    themeColor: "Red Alert",
    mapProvider: "OpenStreetMap / React Leaflet",
    soundAlerts: true,
    language: "English (US)",
    autoShareLocation: true,
    serverUrl: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
    mqttBroker: "ws://localhost:5000/ws",
    samplingRate: 100, // Hz
    gpsFrequency: 1 // Hz
  });

  useEffect(() => {
    settingsService.getSettings().then(data => {
      if (data) setSettingsState(prev => ({ ...prev, ...data }));
    });
  }, []);

  const saveSettings = async (newSettings) => {
    setSettingsState(prev => ({ ...prev, ...newSettings }));
    if (newSettings.serverUrl) {
      localStorage.setItem('iot_server_url', newSettings.serverUrl);
    }
    if (newSettings.mqttBroker) {
      localStorage.setItem('iot_ws_url', newSettings.mqttBroker);
    }
    return await settingsService.saveSettings(newSettings);
  };

  return { settings, saveSettings };
};
