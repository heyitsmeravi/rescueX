import { apiClient } from '../services/apiClient';

export const locationService = {
  async getGPSData() {
    return (await apiClient.get('/location/gps')) || null;
  },

  async getRoadHazards(lat, lng) {
    return (await apiClient.get(`/location/road-hazards?lat=${lat || ''}&lng=${lng || ''}`)) || null;
  },

  async getNearestFacilities(lat, lng) {
    return (await apiClient.get(`/location/facilities?lat=${lat || ''}&lng=${lng || ''}`)) || null;
  }
};
