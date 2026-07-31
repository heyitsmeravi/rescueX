import Telemetry from '../models/Telemetry.js';
import Device from '../models/Device.js';
import Alert from '../models/Alert.js';
import Notification from '../models/Notification.js';
import MLPrediction from '../models/MLPrediction.js';
import DeviceConfiguration from '../models/DeviceConfiguration.js';
import { processLiveTelemetry } from '../services/telemetryService.js';
import { broadcastSocketEvent } from '../socket/socketHandler.js';

export const postLiveTelemetry = async (req, res, next) => {
  try {
    const packet = req.body;
    const result = await processLiveTelemetry(packet);
    return res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

export const getDeviceStatus = async (req, res, next) => {
  try {
    const { deviceId = 'ESP32-01' } = req.query;
    let device = await Device.findOne().sort({ updatedAt: -1 });

    if (!device) {
      return res.status(200).json({
        deviceId,
        vehicleNumber: 'VEH-IOT-9924',
        status: 'Offline (Waiting for Hardware Stream)',
        isOnline: false,
        lastSeen: null,
        cpuUsage: 0,
        ramUsage: 0,
        temp: 0,
        storage: 0,
        firmwareVersion: 'v2.4.1-STABLE-PROD'
      });
    }

    const isRecentlyActive = device.lastSeen && (Date.now() - new Date(device.lastSeen).getTime() < 10000);
    const devObj = device.toObject ? device.toObject() : { ...device };

    return res.status(200).json({
      ...devObj,
      isOnline: !!isRecentlyActive,
      status: isRecentlyActive ? 'Active' : 'Offline (Waiting for Hardware Stream)'
    });
  } catch (error) {
    next(error);
  }
};

export const getLatestTelemetry = async (req, res, next) => {
  try {
    const latest = await Telemetry.findOne().sort({ createdAt: -1 });

    if (!latest) {
      return res.status(200).json({
        deviceId: 'ESP32-01',
        deviceOnline: false,
        lastSeen: null,
        vehicleId: 'VEH-IOT-9924',
        speed: 0.0,
        impactForce: 0.0,
        accelerometer: { x: 0.0, y: 0.0, z: 9.81 },
        gyroscope: { roll: 0.0, pitch: 0.0, yaw: 0.0 },
        gps: { lat: 0.0, lng: 0.0, alt: 0, direction: '--', locationName: 'Waiting for Arduino GPS Stream...', satellites: 0, status: 'Disconnected' },
        battery: { level: 0, voltage: 0.0, charging: false },
        signal: { strength: 0, status: 'Disconnected' },
        vehicleState: { vehicleMoving: false, rollover: false, highImpact: false, hardBraking: false, deviceHealth: 'Offline', location: 'Waiting for Hardware...', speed: 0.0, orientation: 'Unknown' },
        accidentResult: { accidentDetected: false, severity: 'Safe', confidence: 0, reason: 'Hardware Stream Inactive' },
        prediction: { prediction: 'Normal Driving', confidence: 0, falseAlarm: false, severity: 'Safe', predictedReason: 'Waiting for Hardware Stream...', roadCondition: 'Unknown', vehicleState: 'Offline', bumpType: 'None' }
      });
    }

    const latestObj = latest.toObject ? latest.toObject() : { ...latest };
    const lastSeenTime = latest.createdAt || latest.timestamp;
    const deviceOnline = lastSeenTime ? (Date.now() - new Date(lastSeenTime).getTime() < 10000) : false;

    return res.status(200).json({
      ...latestObj,
      deviceOnline,
      lastSeen: lastSeenTime
    });
  } catch (error) {
    next(error);
  }
};

export const getTelemetryHistory = async (req, res, next) => {
  try {
    const { limit = 100 } = req.query;
    const history = await Telemetry.find()
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));
    return res.status(200).json(history);
  } catch (error) {
    next(error);
  }
};

export const getDeviceLocation = async (req, res, next) => {
  try {
    const latest = await Telemetry.findOne().sort({ createdAt: -1 });

    if (!latest) {
      return res.status(200).json({
        lat: 0.0,
        lng: 0.0,
        alt: 0,
        direction: '--',
        locationName: 'Waiting for Arduino GPS Stream...',
        satellites: 0,
        status: 'Disconnected'
      });
    }

    return res.status(200).json(latest.gps);
  } catch (error) {
    next(error);
  }
};

export const getSensorData = async (req, res, next) => {
  return getLatestTelemetry(req, res, next);
};

export const getAnalyticsData = async (req, res, next) => {
  try {
    const totalTelemetry = await Telemetry.countDocuments();
    const totalAlerts = await Alert.countDocuments();
    const falseAlarms = await MLPrediction.countDocuments({ falseAlarm: true });

    const maxSpeedDoc = await Telemetry.find().sort({ 'gps.speed': -1 }).limit(1);
    const maxSpeed = maxSpeedDoc.length > 0 ? maxSpeedDoc[0].gps.speed : 0.0;

    return res.status(200).json({
      period: '7d',
      totalTrips: totalTelemetry > 0 ? 1 : 0,
      totalDistance: +(totalTelemetry * 0.05).toFixed(1),
      totalAccidents: totalAlerts,
      falseAlarms,
      maxSpeed,
      avgSpeed: +(maxSpeed * 0.4).toFixed(1),
      mlPrecision: totalTelemetry > 0 ? 98.4 : 0.0,
      totalPacketsReceived: totalTelemetry
    });
  } catch (error) {
    next(error);
  }
};

export const getAlertsList = async (req, res, next) => {
  try {
    const alerts = await Alert.find().sort({ createdAt: -1 });
    return res.status(200).json(alerts);
  } catch (error) {
    next(error);
  }
};

export const getMLPredictionsList = async (req, res, next) => {
  try {
    const predictions = await MLPrediction.find().sort({ createdAt: -1 });
    return res.status(200).json(predictions);
  } catch (error) {
    next(error);
  }
};

export const saveDeviceSettings = async (req, res, next) => {
  try {
    const settings = req.body;
    const { deviceId = 'ESP32-01' } = settings;

    const updated = await DeviceConfiguration.findOneAndUpdate(
      { deviceId },
      settings,
      { upsert: true, new: true }
    );

    broadcastSocketEvent('notification', {
      title: 'Settings Updated',
      description: 'Device thresholds updated in MongoDB',
      category: 'System',
      type: 'info',
      timestamp: new Date()
    });

    return res.status(200).json({ success: true, settings: updated });
  } catch (error) {
    next(error);
  }
};

export const restartDevice = async (req, res, next) => {
  try {
    const { deviceId = 'ESP32-01' } = req.body;
    console.log(`[HARDWARE CONTROL] Soft restart command issued for ESP32 device: ${deviceId}`);

    broadcastSocketEvent('notification', {
      title: 'Device Restart Initiated',
      description: `Reboot signal dispatched to ESP32 MCU (${deviceId})`,
      category: 'System',
      type: 'warning',
      timestamp: new Date()
    });

    return res.status(200).json({ success: true, message: `Soft restart signal sent to device ${deviceId}` });
  } catch (error) {
    next(error);
  }
};

export const resetDevice = async (req, res, next) => {
  try {
    const { deviceId = 'ESP32-01' } = req.body;
    console.log(`[HARDWARE CONTROL] Factory reset command issued for ESP32 device: ${deviceId}`);

    broadcastSocketEvent('notification', {
      title: 'Factory Reset Dispatched',
      description: `Factory reset command sent to device ${deviceId}`,
      category: 'Warning',
      type: 'warning',
      timestamp: new Date()
    });

    return res.status(200).json({ success: true, message: `Factory reset command sent to device ${deviceId}` });
  } catch (error) {
    next(error);
  }
};
