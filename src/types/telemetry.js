/**
 * Unified JSDoc Data Schemas & Neutral Default Constants
 */

export const DEFAULT_TELEMETRY = {
  vehicleId: 'VEH-IOT-9924',
  speed: 0.0,
  impactForce: 0.0,
  accelerometer: { x: 0.0, y: 0.0, z: 9.81 },
  gyroscope: { roll: 0.0, pitch: 0.0, yaw: 0.0 },
  gps: {
    lat: 0.0,
    lng: 0.0,
    alt: 0,
    direction: '--',
    locationName: 'Waiting for Hardware Stream...',
    satellites: 0,
    status: 'Searching'
  },
  battery: { level: 0, voltage: 0.0, charging: false },
  signal: { strength: 0, status: 'Disconnected' },
  temperature: 0.0,
  humidity: 0,
  lastUpdated: null
};

export const DEFAULT_CONNECTION_STATUS = {
  frontend: true,
  backend: false,
  socket: false,
  mqtt: false,
  iotDevice: false,
  gps: false,
  internet: typeof navigator !== 'undefined' ? navigator.onLine : true,
  lastPing: null,
  latency: 0
};

export const DEFAULT_DEVICE_STATUS = {
  deviceId: 'ESP32-WROOM-892',
  vehicleNumber: 'VEH-IOT-9924',
  status: 'Offline (Waiting for Hardware Stream)',
  isOnline: false,
  firmwareVersion: 'v2.4.1-STABLE-PROD',
  lastSeen: null,
  cpuUsage: 0,
  ramUsage: 0,
  storage: 0,
  temp: 0
};

export const DEFAULT_ML_PREDICTION = {
  prediction: 'Normal Driving',
  confidence: 99.4,
  falseAlarm: false,
  severity: 'Safe',
  predictedReason: 'Standard Vehicle Dynamics',
  roadCondition: 'Normal',
  vehicleState: 'Stable',
  bumpType: 'None'
};

export const DEFAULT_ML_DATA = DEFAULT_ML_PREDICTION;

export const DEFAULT_ROAD_INTELLIGENCE = {
  roadName: 'Primary Route',
  surfaceQuality: 'Optimal',
  speedLimit: 80,
  potholeDensity: 'Low',
  hazardCount: 0
};

export const DEFAULT_SETTINGS = {
  primaryEmergencyNumber: '+91 98765 43210',
  secondaryEmergencyNumber: '+91 98765 43211',
  hospitalContact: '+91 80 2345 6789',
  policeContact: '112',
  vehicleNumber: 'VEH-IOT-9924',
  vehicleName: 'Smart Vehicle IoT System',
  ownerName: 'Vehicle Fleet Owner',
  driverName: 'Assigned Driver',
  impactThreshold: 4.0,
  tiltAngleThreshold: 30,
  serverUrl: 'https://accident-detection-rescue.onrender.com/api',
  mqttBroker: 'wss://accident-detection-rescue.onrender.com'
};
