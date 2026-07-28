import mongoose from 'mongoose';

const AlertSchema = new mongoose.Schema({
  alertId: { type: String, required: true, unique: true, index: true },
  deviceId: { type: String, required: true, index: true },
  vehicleNumber: { type: String, default: 'KA-01-EQ-9924' },
  timestamp: { type: Date, default: Date.now },
  severity: { type: String, enum: ['Minor', 'Medium', 'Critical'], default: 'Critical' },
  location: { type: String, default: 'Unknown Location' },
  gps: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  impactForce: { type: Number, required: true },
  tiltAngle: { type: Number, default: 0 },
  smsStatus: { type: String, default: 'Sent' },
  callStatus: { type: String, default: 'Initiated' },
  status: { type: String, enum: ['Active Alert', 'Resolved', 'False Alarm'], default: 'Active Alert' },
  reason: { type: String, default: 'High Impact Force Exceeded Threshold' }
}, { timestamps: true });

export default mongoose.model('Alert', AlertSchema);
