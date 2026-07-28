import mongoose from 'mongoose';

const TelemetrySchema = new mongoose.Schema({
  deviceId: { type: String, required: true, index: true },
  timestamp: { type: Date, default: Date.now, index: true },
  gps: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    alt: { type: Number, default: 0 },
    direction: { type: String, default: 'N' },
    locationName: { type: String, default: 'Unknown Location' },
    district: { type: String, default: '' },
    state: { type: String, default: '' },
    satellites: { type: Number, default: 0 },
    status: { type: String, default: 'Locked' },
    accuracy: { type: String, default: '1.0m' },
    speed: { type: Number, default: 0.0 }
  },
  accelerometer: {
    x: { type: Number, required: true },
    y: { type: Number, required: true },
    z: { type: Number, required: true }
  },
  gyroscope: {
    roll: { type: Number, required: true },
    pitch: { type: Number, required: true },
    yaw: { type: Number, required: true }
  },
  impact: {
    force: { type: Number, required: true },
    peak: { type: Number, default: 0.0 }
  },
  tilt: {
    angle: { type: Number, default: 0.0 },
    rollover: { type: Boolean, default: false }
  },
  vibration: { type: Number, default: 0.0 },
  battery: {
    level: { type: Number, default: 100 },
    voltage: { type: Number, default: 12.0 },
    powerConsumption: { type: Number, default: 0.0 },
    charging: { type: Boolean, default: true }
  },
  temperature: { type: Number, default: 25.0 },
  humidity: { type: Number, default: 50 },
  signal: {
    strength: { type: Number, default: 100 },
    status: { type: String, default: 'Connected' },
    simStatus: { type: String, default: 'Ready' },
    imei: { type: String, default: '' },
    serial: { type: String, default: '' }
  },
  vehicleState: {
    vehicleMoving: { type: Boolean, default: false },
    rollover: { type: Boolean, default: false },
    highImpact: { type: Boolean, default: false },
    hardBraking: { type: Boolean, default: false },
    deviceHealth: { type: String, default: 'Healthy' },
    location: { type: String, default: '' },
    speed: { type: Number, default: 0.0 },
    orientation: { type: String, default: 'Upright' }
  },
  accidentResult: {
    accidentDetected: { type: Boolean, default: false },
    severity: { type: String, default: 'Safe' },
    confidence: { type: Number, default: 0 },
    reason: { type: String, default: 'Normal Operating Telemetry' }
  },
  prediction: {
    prediction: { type: String, default: 'Normal Driving' },
    confidence: { type: Number, default: 100 },
    falseAlarm: { type: Boolean, default: false },
    severity: { type: String, default: 'Safe' },
    predictedReason: { type: String, default: '' },
    roadCondition: { type: String, default: 'Good' },
    vehicleState: { type: String, default: 'Normal' },
    bumpType: { type: String, default: 'None' }
  }
}, { timestamps: true });

export default mongoose.model('Telemetry', TelemetrySchema);
