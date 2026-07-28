// Middleware for validating raw ESP32 packet integrity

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

  // 2. Validate Accelerometer
  if (!packet.accelerometer || typeof packet.accelerometer.x !== 'number' || typeof packet.accelerometer.y !== 'number' || typeof packet.accelerometer.z !== 'number') {
    return res.status(400).json({
      error: 'Validation Error',
      message: 'Missing or malformed 3-axis accelerometer data (x, y, z required as numbers)'
    });
  }

  // 3. Validate Gyroscope
  if (!packet.gyroscope || typeof packet.gyroscope.roll !== 'number' || typeof packet.gyroscope.pitch !== 'number' || typeof packet.gyroscope.yaw !== 'number') {
    return res.status(400).json({
      error: 'Validation Error',
      message: 'Missing or malformed 3-axis gyroscope data (roll, pitch, yaw required as numbers)'
    });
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
