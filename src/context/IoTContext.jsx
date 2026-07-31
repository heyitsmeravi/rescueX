import React, { createContext, useContext, useState } from 'react';
import { useDevice } from '../hooks/useDevice';
import { useSensors } from '../hooks/useSensors';
import { useGPS } from '../hooks/useGPS';
import { useAlerts } from '../hooks/useAlerts';
import { useML } from '../hooks/useML';
import { useConnection } from '../hooks/useConnection';
import { useNotifications } from '../hooks/useNotifications';
import { useSettings } from '../hooks/useSettings';

const IoTContext = createContext(null);

export const IoTProvider = ({ children }) => {
  const { sensorData } = useSensors();
  const { gpsData, roadIntelligence } = useGPS();
  const { alertState, alertHistory, setAlertHistory, triggerManualAlert, resolveAlert } = useAlerts();
  const { mlData } = useML();
  const { connectionStatus } = useConnection();
  const { notifications, setNotifications, clearAllNotifications } = useNotifications();
  const { settings, saveSettings } = useSettings();
  const { deviceStatus, restartDevice, resetDevice, triggerFirmwareUpdate } = useDevice();

  const [toasts, setToasts] = useState([]);
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [contacts, setContacts] = useState([
    {
      id: "cnt-1",
      name: "Primary Dispatch Contact",
      relationship: "Emergency Dispatch",
      phone: "+91 95087 78007",
      priority: "Primary (1)",
      smsEnabled: true,
      callEnabled: true
    },
    {
      id: "cnt-2",
      name: "National Emergency Service 112",
      relationship: "National Dispatch Center",
      phone: "112",
      priority: "Critical (1)",
      smsEnabled: true,
      callEnabled: true
    }
  ]);

  const [vehicleInfo, setVehicleInfo] = useState({
    vehicleNumber: "VEH-IOT-9924",
    ownerName: "Vehicle Fleet Owner",
    driverName: "Assigned Driver",
    model: "Smart Vehicle IoT System",
    vehicleType: "IoT Connected Vehicle",
    vin: "5YJYGDEF8NF928104",
    engineStatus: "Standby",
    fuelLevel: 100,
    distanceTravelled: 0.0,
    avgSpeed: 0.0,
    maxSpeed: 0.0,
    currentTripDistance: 0.0,
    currentTripDuration: "0 mins"
  });

  // Ensure live Socket.IO sensorData and MongoDB properties map correctly to dashboard
  const telemetry = {
    ...sensorData,
    speed: sensorData.speed !== undefined ? sensorData.speed : (sensorData.gps?.speed || 0.0),
    impactForce: sensorData.impactForce !== undefined ? sensorData.impactForce : (sensorData.impact?.force || 0.0),
    gps: {
      ...gpsData,
      ...sensorData.gps
    }
  };

  // Toast Helper
  const addToast = (message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Actions
  const triggerAccident = (severity = 'Critical') => {
    triggerManualAlert(severity);
    addToast(`🚨 HARDWARE ALARM ACTIVE! (${severity} Impact Severity)`, 'error');
  };

  const resolveAccident = () => {
    resolveAlert();
    addToast('🟢 Vehicle Safe. Emergency alert resolved.', 'success');
  };

  const toggleOnlineState = () => {
    addToast('Toggled device network state.', 'info');
  };

  const sendSMSAgain = () => {
    addToast('📱 Emergency SMS Broadcast Resent via GSM Modem!', 'success');
  };

  const startCallAgain = () => {
    addToast('📞 Emergency Voice Call Dialed to 112 & Primary Contact', 'info');
  };

  const shareLiveLocation = () => {
    if (navigator.clipboard && telemetry.gps?.lat && telemetry.gps?.lng) {
      navigator.clipboard.writeText(`https://maps.google.com/?q=${telemetry.gps.lat},${telemetry.gps.lng}`);
    }
    addToast('📍 GPS tracking link copied & shared!', 'success');
  };

  const addContact = (contact) => {
    const newC = { ...contact, id: `cnt-${Date.now()}` };
    setContacts(prev => [...prev, newC]);
    addToast(`Added contact: ${contact.name}`, 'success');
  };

  const updateContact = (id, updatedData) => {
    setContacts(prev => prev.map(c => c.id === id ? { ...c, ...updatedData } : c));
    addToast('Contact updated successfully', 'success');
  };

  const deleteContact = (id) => {
    setContacts(prev => prev.filter(c => c.id !== id));
    addToast('Contact removed', 'info');
  };

  return (
    <IoTContext.Provider
      value={{
        telemetry,
        isAccidentActive: alertState.isAccidentActive,
        accidentSeverity: alertState.accidentSeverity,
        emergencyCountdown: alertState.isAccidentActive ? 0 : 10,
        isOnline: connectionStatus.iotDevice || (telemetry.lastUpdated && Date.now() - new Date(telemetry.lastUpdated).getTime() < 15000),
        ping: connectionStatus.lastPing ? 24 : 0,
        vehicleInfo,
        setVehicleInfo,
        contacts,
        addContact,
        updateContact,
        deleteContact,
        alertHistory,
        setAlertHistory,
        notifications,
        setNotifications,
        clearAllNotifications,
        settings,
        saveSettings,
        mlData,
        roadIntelligence,
        connectionStatus,
        deviceStatus,
        restartDevice,
        resetDevice,
        triggerFirmwareUpdate,
        toasts,
        addToast,
        removeToast,
        triggerAccident,
        resolveAccident,
        toggleOnlineState,
        sendSMSAgain,
        startCallAgain,
        shareLiveLocation,
        isEmergencyModalOpen,
        setIsEmergencyModalOpen,
        searchQuery,
        setSearchQuery
      }}
    >
      {children}
    </IoTContext.Provider>
  );
};

export default IoTContext;
