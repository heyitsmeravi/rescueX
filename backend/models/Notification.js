import mongoose from 'mongoose';

const NotificationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, enum: ['Emergency', 'Warning', 'Success', 'System'], default: 'System' },
  type: { type: String, enum: ['error', 'warning', 'success', 'info'], default: 'info' },
  timestamp: { type: Date, default: Date.now },
  deviceId: { type: String, default: 'ESP32-01' }
}, { timestamps: true });

export default mongoose.model('Notification', NotificationSchema);
