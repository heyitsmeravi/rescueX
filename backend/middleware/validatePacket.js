// Middleware for validating raw ESP32 / Arduino packet integrity

export const validatePacket = (req, res, next) => {
  const packet = req.body;

  if (!packet || typeof packet !== 'object') {
    return res.status(400).json({
      error: 'Malformed Packet',
      message: 'Request body must be a valid JSON object'
    });
  }

  // 1. Validate Missing Device ID
  if (!packet.deviceId || typeof packet.deviceId !== 'string' || packet.deviceId.trim() === '') {
    return res.status(400).json({
      error: 'Validation Error',
      message: 'Missing or invalid required field: deviceId'
    });
  }

  // 2. Validate Accelerometer (Optional default if missing)
  if (!packet.accelerometer) {
    packet.accelerometer = { x: 0, y: 0, z: 9.81 };
  }

  // 3. Optional Gyroscope fallback (For ADXL335 hardware)
  if (!packet.gyroscope) {
    packet.gyroscope = { roll: 0, pitch: 0, yaw: 0 };
  }

  // 4. Validate GPS Coordinates
  if (packet.gps) {
    const { lat, lng } = packet.gps;
    if (typeof lat === 'number' && (lat < -90 || lat > 90)) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Invalid GPS latitude coordinate (-90 to +90 degrees allowed)'
      });
    }
    if (typeof lng === 'number' && (lng < -180 || lng > 180)) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Invalid GPS longitude coordinate (-180 to +180 degrees allowed)'
      });
    }
  }

  // 5. Validate Battery
  if (packet.battery) {
    const { level, voltage } = packet.battery;
    if (typeof level === 'number' && (level < 0 || level > 100)) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Invalid battery percentage level (0% to 100% allowed)'
      });
    }
    if (typeof voltage === 'number' && voltage < 0) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Invalid battery voltage value'
      });
    }
  }

  next();
};
