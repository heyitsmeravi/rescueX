import mongoose from 'mongoose';

const DeviceSchema = new mongoose.Schema({
  deviceId: { type: String, required: true, unique: true, index: true },
  vehicleNumber: { type: String, default: 'VEH-IOT-9924' },
  ownerName: { type: String, default: 'Vehicle Fleet Owner' },
  driverName: { type: String, default: 'Assigned Driver' },
  model: { type: String, default: 'Smart Vehicle IoT System' },
  vehicleType: { type: String, default: 'IoT Connected Vehicle' },
  vin: { type: String, default: 'VIN-5YJYGDEF8NF928104' },
  status: { type: String, enum: ['Active', 'Maintenance', 'Offline'], default: 'Active' },
  firmwareVersion: { type: String, default: 'v2.4.1-STABLE-PROD' },
  imei: { type: String, default: '864201049281726' },
  serialNumber: { type: String, default: 'ESP32-WROOM-32U-892' },
  isOnline: { type: Boolean, default: true },
  lastSeen: { type: Date, default: Date.now },
  cpuUsage: { type: Number, default: 28 },
  ramUsage: { type: Number, default: 42 },
  temp: { type: Number, default: 41.2 },
  storage: { type: Number, default: 65 }
}, { timestamps: true });

export default mongoose.model('Device', DeviceSchema);
