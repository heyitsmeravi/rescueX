import mongoose from 'mongoose';

const EmergencyContactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  relationship: { type: String, default: 'Family' },
  phone: { type: String, required: true },
  priority: { type: String, default: 'Primary (1)' },
  smsEnabled: { type: Boolean, default: true },
  callEnabled: { type: Boolean, default: true },
  deviceId: { type: String, default: 'ESP32-01' }
}, { timestamps: true });

export default mongoose.model('EmergencyContact', EmergencyContactSchema);
