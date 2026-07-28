import mongoose from 'mongoose';

const AnalyticsSchema = new mongoose.Schema({
  deviceId: { type: String, required: true, index: true },
  date: { type: String, required: true }, // YYYY-MM-DD
  totalTrips: { type: Number, default: 0 },
  totalDistance: { type: Number, default: 0.0 },
  totalAccidents: { type: Number, default: 0 },
  falseAlarms: { type: Number, default: 0 },
  maxSpeed: { type: Number, default: 0.0 },
  avgSpeed: { type: Number, default: 0.0 },
  mlPrecision: { type: Number, default: 98.4 }
}, { timestamps: true });

export default mongoose.model('Analytics', AnalyticsSchema);
