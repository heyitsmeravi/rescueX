import { useState, useEffect } from 'react';
import { deviceService } from '../api/deviceService';
import { realtimeIoTService } from '../services/websocket';

export const useDevice = () => {
  const [deviceStatus, setDeviceStatus] = useState(null);

  useEffect(() => {
    // Initial fetch from REST API
    deviceService.getLiveDeviceStatus().then(data => {
      if (data) setDeviceStatus(data);
    });

    // Subscribe to realtime stream updates
    const unsubscribe = realtimeIoTService.subscribe('deviceHealth', (payload) => {
      if (payload) setDeviceStatus(prev => ({ ...prev, ...payload }));
    });

    return unsubscribe;
  }, []);

  const restartDevice = async () => {
    return await deviceService.restartDevice();
  };

  const resetDevice = async () => {
    return await deviceService.resetDevice();
  };

  const triggerFirmwareUpdate = async (fileData) => {
    return await deviceService.triggerFirmwareUpdate(fileData);
  };

  return {
    deviceStatus,
    restartDevice,
    resetDevice,
    triggerFirmwareUpdate
  };
};
