// Sensor Fusion Engine: Fuses Accelerometer, Gyroscope, GPS, Impact, Tilt & Vibration into Unified Vehicle State

export const fuseSensorData = (packet) => {
  const { accelerometer = {}, gyroscope = {}, gps = {}, impact = {}, tilt = {}, battery = {} } = packet;

  const speed = gps.speed || Math.abs(accelerometer.x || 0) * 3.6; // km/h
  const vehicleMoving = speed > 3.0;

  const rollAbs = Math.abs(gyroscope.roll || 0);
  const pitchAbs = Math.abs(gyroscope.pitch || 0);
  const tiltAngle = tilt.angle || Math.max(rollAbs, pitchAbs);
  const rollover = tiltAngle > 35; // vehicle rollover detection

  const impactForce = impact.force || Math.sqrt(
    Math.pow(accelerometer.x || 0, 2) +
    Math.pow(accelerometer.y || 0, 2) +
    Math.pow(accelerometer.z || 9.81, 2)
  ) / 9.81;

  const highImpact = impactForce > 4.0;
  const hardBraking = (accelerometer.x || 0) < -3.0;

  const batteryVoltage = battery.voltage || 12.0;
  const deviceHealth = (batteryVoltage > 10.5 && gps.satellites >= 4) ? 'Healthy' : 'Degraded';

  const orientation = rollover ? 'Rollover / Inverted' : tiltAngle > 20 ? 'Tilted' : 'Upright';

  return {
    vehicleMoving,
    rollover,
    highImpact,
    hardBraking,
    deviceHealth,
    location: gps.locationName || `${gps.lat || 0}, ${gps.lng || 0}`,
    speed: +speed.toFixed(1),
    orientation,
    impactForce: +impactForce.toFixed(2),
    tiltAngle: +tiltAngle.toFixed(1)
  };
};
