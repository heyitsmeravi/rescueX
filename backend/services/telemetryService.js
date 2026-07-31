import Telemetry from '../models/Telemetry.js';
import Device from '../models/Device.js';
import { fuseSensorData } from './sensorFusionService.js';
import { evaluateAccident } from './accidentDetectionService.js';
import { predictMLInference } from './mlService.js';
import { handleEmergencyWorkflow } from './emergencyService.js';
import { broadcastSocketEvent } from '../socket/socketHandler.js';

export const processLiveTelemetry = async (packet) => {
  // 1. Fuse sensor data into unified Vehicle State
  console.log("🟢 [HARDWARE INGESTION] Received Packet from Device:", packet.deviceId);
  const vehicleState = fuseSensorData(packet);

  // 2. Evaluate Rule-Based Accident Detection Engine
  const accidentResult = evaluateAccident(vehicleState, packet);

  // 3. Evaluate ML Prediction Engine
  const prediction = predictMLInference(vehicleState, packet);

  // 4. Create and Save Telemetry Record in MongoDB
  const telemetryRecord = new Telemetry({
    deviceId: packet.deviceId,
    timestamp: packet.timestamp ? new Date(packet.timestamp) : new Date(),
    gps: {
      lat: packet.gps?.lat || 0,
      lng: packet.gps?.lng || 0,
      alt: packet.gps?.alt || 0,
      direction: packet.gps?.direction || 'N',
      locationName: packet.gps?.locationName || vehicleState.location,
      district: packet.gps?.district || '',
      state: packet.gps?.state || '',
      satellites: packet.gps?.satellites || 0,
      status: packet.gps?.status || 'Locked',
      accuracy: packet.gps?.accuracy || '1.0m',
      speed: vehicleState.speed
    },
    accelerometer: {
      x: packet.accelerometer?.x || 0,
      y: packet.accelerometer?.y || 0,
      z: packet.accelerometer?.z || 9.81
    },
    gyroscope: {
      roll: packet.gyroscope?.roll || 0,
      pitch: packet.gyroscope?.pitch || 0,
      yaw: packet.gyroscope?.yaw || 0
    },
    impact: {
      force: vehicleState.impactForce,
      peak: packet.impact?.peak || vehicleState.impactForce
    },
    tilt: {
      angle: vehicleState.tiltAngle,
      rollover: vehicleState.rollover
    },
    vibration: packet.vibration || 0,
    battery: {
      level: packet.battery?.level || 100,
      voltage: packet.battery?.voltage || 12.0,
      powerConsumption: packet.battery?.powerConsumption || 4.2,
      charging: packet.battery?.charging !== undefined ? packet.battery.charging : true
    },
    temperature: packet.temperature || 30.0,
    humidity: packet.humidity || 50,
    signal: {
      strength: packet.signal?.strength || 90,
      status: packet.signal?.status || 'Connected',
      simStatus: packet.signal?.simStatus || 'Ready',
      imei: packet.signal?.imei || '',
      serial: packet.signal?.serial || ''
    },
    vehicleState,
    accidentResult,
    prediction
  });

  await telemetryRecord.save();

  // 5. Update Device Registry in MongoDB
  await Device.findOneAndUpdate(
    { deviceId: packet.deviceId },
    {
      isOnline: true,
      lastSeen: new Date(),
      status: 'Active',
      temp: packet.temperature || 41.2,
      cpuUsage: 28,
      ramUsage: 42,
      storage: 65
    },
    { upsert: true, new: true }
  );

  // 6. If Accident Detected, trigger Emergency Workflow
  if (accidentResult.accidentDetected) {
    await handleEmergencyWorkflow(accidentResult, packet, vehicleState);
  }

  const hasGpsLock = !!(packet.gps && (packet.gps.lat !== 0 || packet.gps.lng !== 0 || (packet.gps.satellites || 0) > 0));

  // 7. Broadcast Socket.IO Realtime Telemetry Event to React Frontend
  broadcastSocketEvent('device-data', {
    telemetry: telemetryRecord.toObject ? telemetryRecord.toObject() : telemetryRecord,
    vehicleState,
    accidentResult,
    prediction,
    connectionStatus: {
      frontend: true,
      backend: true,
      iotDevice: true,
      mqtt: true,
      socket: true,
      gps: hasGpsLock,
      internet: true,
      lastPing: new Date()
    }
  });

  console.log("⚡ [SOCKET.IO BROADCAST] device-data emitted to all connected dashboards");

  return {
    success: true,
    telemetry: telemetryRecord,
    accidentResult,
    prediction
  };
};
