import express from 'express';
import {
  postLiveTelemetry,
  getDeviceStatus,
  getLatestTelemetry,
  getTelemetryHistory,
  getDeviceLocation,
  getSensorData,
  getAnalyticsData,
  getAlertsList,
  getMLPredictionsList,
  saveDeviceSettings,
  restartDevice,
  resetDevice
} from '../controllers/deviceController.js';
import { validatePacket } from '../middleware/validatePacket.js';

const router = express.Router();

// 1. ESP32 Real Hardware Ingestion Endpoints
router.post('/live', validatePacket, postLiveTelemetry);
router.post('/device/live', validatePacket, postLiveTelemetry);

// 2. Device Status
router.get('/status', getDeviceStatus);
router.get('/device/status', getDeviceStatus);

// 3. Sensor Endpoints
router.get('/sensors', getSensorData);
router.get('/sensors/live', getSensorData);
router.get('/sensors/history', getTelemetryHistory);
router.get('/device/sensors', getSensorData);

// 4. GPS & Location Endpoints
router.get('/location', getDeviceLocation);
router.get('/location/gps', getDeviceLocation);
router.get('/location/road-hazards', (req, res) => res.json({ speedBreakers: [], potholes: [], sharpTurns: [], schoolZones: [] }));
router.get('/location/facilities', (req, res) => res.json({ hospital: { name: 'City Care Hospital', dist: '1.8 km' }, police: { name: 'Central Police Station', dist: '1.2 km' } }));
router.get('/device/location', getDeviceLocation);

// 5. Alerts Endpoints
router.get('/alerts', getAlertsList);
router.get('/device/alerts', getAlertsList);
router.post('/alerts/trigger', (req, res) => res.json({ success: true }));
router.post('/alerts/resolve', (req, res) => res.json({ success: true }));

// 6. Analytics Endpoints
router.get('/analytics', getAnalyticsData);
router.get('/device/analytics', getAnalyticsData);

// 7. ML Prediction Endpoints
router.get('/ml/prediction', (req, res) => res.json({ prediction: 'Normal Driving', confidence: 99, falseAlarm: false, severity: 'Safe', predictedReason: 'Normal Telemetry', roadCondition: 'Good Asphalt', vehicleState: 'Moving Safely', bumpType: 'None' }));
router.get('/ml/insights', (req, res) => res.json({ precision: 98.4, falseAlarmsFiltered: 18 }));
router.get('/device/predictions', getMLPredictionsList);

// 8. Notifications Endpoints
router.get('/notifications', (req, res) => res.json([]));
router.delete('/notifications', (req, res) => res.json({ success: true }));

// 9. Settings Endpoints
router.get('/settings', (req, res) => res.json({
  vehicleName: 'Smart Vehicle IoT System (VEH-IOT-9924)',
  ownerPhone: '+91 98765 43210',
  primaryEmergencyNumber: '112',
  secondaryEmergencyNumber: '+91 80 2345 6789',
  smsGateway: 'SIM800L Embedded GSM Modem',
  smsRetryCount: 3,
  impactThreshold: 4.0,
  accelerationThreshold: 3.5,
  tiltAngleThreshold: 30,
  autoEmergencyCountdown: 10,
  serverUrl: process.env.VITE_API_URL || 'http://localhost:5000/api',
  mqttBroker: 'ws://localhost:5000/ws',
  samplingRate: 100,
  gpsFrequency: 1
}));
router.post('/settings', saveDeviceSettings);
router.post('/device/settings', saveDeviceSettings);

// 10. Hardware Maintenance Commands
router.post('/restart', restartDevice);
router.post('/device/restart', restartDevice);
router.post('/reset', resetDevice);
router.post('/device/reset', resetDevice);

export default router;
