import mongoose from 'mongoose';

const MLPredictionSchema = new mongoose.Schema({
  deviceId: { type: String, required: true, index: true },
  timestamp: { type: Date, default: Date.now, index: true },
  prediction: { type: String, required: true },
  confidence: { type: Number, required: true },
  falseAlarm: { type: Boolean, default: false },
  severity: { type: String, default: 'Safe' },
  predictedReason: { type: String, default: '' },
  roadCondition: { type: String, default: 'Normal' },
  vehicleState: { type: String, default: 'In Motion' },
  bumpType: { type: String, default: 'None' }
}, { timestamps: true });

export default mongoose.model('MLPrediction', MLPredictionSchema);
