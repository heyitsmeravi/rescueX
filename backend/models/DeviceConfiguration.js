import mongoose from 'mongoose';

const DeviceConfigurationSchema = new mongoose.Schema({
  deviceId: { type: String, required: true, unique: true, index: true },
  samplingRate: { type: Number, default: 100 }, // Hz
  impactThreshold: { type: Number, default: 4.0 }, // g
  accelerationThreshold: { type: Number, default: 3.5 }, // g
  tiltAngleThreshold: { type: Number, default: 30 }, // degrees
  gpsInterval: { type: Number, default: 1 }, // seconds
  alertDelay: { type: Number, default: 0 }, // ms
  emergencyNumbers: [{ type: String }],
  serverUrl: { type: String, default: 'http://localhost:5000/api' },
  mqttBroker: { type: String, default: 'ws://localhost:5000/ws' },
  firmwareVersion: { type: String, default: 'v2.4.1-STABLE-PROD' }
}, { timestamps: true });

export default mongoose.model('DeviceConfiguration', DeviceConfigurationSchema);
