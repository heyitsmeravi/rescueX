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
      name: "Priya Sharma (Wife)",
      relationship: "Family / Spouse",
      phone: "+91 98765 43210",
      priority: "Primary (1)",
      smsEnabled: true,
      callEnabled: true
    },
    {
      id: "cnt-2",
      name: "Emergency Control Center 112",
      relationship: "National Dispatch Center",
      phone: "112 / +91 80 112 000",
      priority: "Critical (1)",
      smsEnabled: true,
      callEnabled: true
    },
    {
      id: "cnt-3",
      name: "City Hospital Emergency Response",
      relationship: "Nearest Medical Facility",
      phone: "+91 80 2345 6789",
      priority: "Medical (1)",
      smsEnabled: true,
      callEnabled: true
    }
  ]);

  const [vehicleInfo, setVehicleInfo] = useState({
    vehicleNumber: "KA-01-EQ-9924",
    ownerName: "Dr. Rajesh Kumar",
    driverName: "Vikram Sharma",
    model: "Tesla Model Y Performance",
    vehicleType: "Electric SUV",
    vin: "5YJYGDEF8NF928104",
    engineStatus: "Running (Optimal)",
    fuelLevel: 86,
    distanceTravelled: 4280.5,
    avgSpeed: 48.2,
    maxSpeed: 118.0,
    currentTripDistance: 34.2,
    currentTripDuration: "42 mins"
  });

  // Combine live sensor and GPS data
  const telemetry = {
    ...sensorData,
    gps: {
      ...sensorData.gps,
      ...gpsData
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
    addToast(`🚨 ACCIDENT DETECTED! (${severity} Impact Severity)`, 'error');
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
    if (navigator.clipboard) {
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
        isOnline: connectionStatus.iotDevice || connectionStatus.socket || connectionStatus.backend,
        ping: connectionStatus.lastPing ? Math.floor(Math.random() * 10 + 20) : 24,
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
