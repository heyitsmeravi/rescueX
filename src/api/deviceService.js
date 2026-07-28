import { apiClient } from '../services/apiClient';

export const deviceService = {
  async getLiveDeviceStatus() {
    return (await apiClient.get('/device/status')) || null;
  },

  async restartDevice() {
    return (await apiClient.post('/device/restart')) || { success: false };
  },

  async resetDevice() {
    return (await apiClient.post('/device/factory-reset')) || { success: false };
  },

  async triggerFirmwareUpdate(firmwareData) {
    return (await apiClient.post('/device/firmware-update', firmwareData)) || { success: false };
  }
};
