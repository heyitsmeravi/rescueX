// Telemetry & Hardware Type Definitions & Schema Constants

export const DEFAULT_TELEMETRY = {
  vehicleId: "--",
  speed: 0.0, // km/h
  impactForce: 0.0, // g
  acceleration: { x: 0.0, y: 0.0, z: 0.0 },
  gyroscope: { roll: 0.0, pitch: 0.0, yaw: 0.0 },
  vibration: 0.0,
  tiltAngle: 0.0,
  gps: {
    lat: 0.0,
    lng: 0.0,
    alt: 0,
    direction: "--",
    locationName: "Connecting to Backend GPS...",
    district: "--",
    state: "--",
    satellites: 0,
    status: "Searching Satellite Lock...",
    accuracy: "--"
  },
  battery: {
    level: 0,
    voltage: 0.0,
    powerConsumption: 0.0,
    charging: false
  },
  temperature: 0.0,
  humidity: 0,
  gsm: {
    signalStrength: 0,
    status: "Disconnected",
    simStatus: "Unknown",
    imei: "--",
    serial: "--"
  },
  nearestHospital: {
    name: "Searching Nearest Hospital...",
    dist: "--",
    eta: "--",
    phone: "--",
    lat: 0.0,
    lng: 0.0
  },
  nearestPolice: {
    name: "Searching Police Station...",
    dist: "--",
    eta: "--",
    phone: "--",
    lat: 0.0,
    lng: 0.0
  },
  lastUpdated: null
};

export const DEFAULT_ML_PREDICTION = {
  prediction: "Normal Driving", // Normal Driving, Speed Breaker, Pothole, Minor Collision, Major Collision, Vehicle Rollover, False Alarm
  confidence: 0, // %
  falseAlarm: false,
  severity: "Safe", // Safe, Low, Medium, Critical
  predictedReason: "Awaiting ML telemetry inference from backend...",
  roadCondition: "Normal Asphalt",
  vehicleState: "Stationary / Safe",
  bumpType: "None" // Normal Road Bump, Speed Breaker, Pothole, Actual Vehicle Collision
};

export const DEFAULT_ROAD_INTELLIGENCE = {
  speedBreakers: [],
  potholes: [],
  sharpTurns: [],
  blindCurves: [],
  schoolZones: [],
  accidentProneAreas: [],
  constructionZones: [],
  trafficDensity: "Normal",
  roadCondition: "Good",
  weather: {
    condition: "Clear",
    temperature: 0.0,
    humidity: 0
  }
};

export const DEFAULT_CONNECTION_STATUS = {
  frontend: true,
  backend: false,
  iotDevice: false,
  mqtt: false,
  socket: false,
  gps: false,
  internet: false,
  lastPing: null,
  uptimeSeconds: 0
};
