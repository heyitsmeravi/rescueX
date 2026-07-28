// Accident Detection Engine: Multi-Condition Multi-Threshold Sensor Rule Engine

export const evaluateAccident = (vehicleState, packet) => {
  const { highImpact, rollover, hardBraking, impactForce, tiltAngle, speed } = vehicleState;

  if (highImpact && (rollover || tiltAngle > 30)) {
    return {
      accidentDetected: true,
      severity: 'Critical',
      confidence: 98,
      reason: `Severe Vehicle Rollover & High Impact Peak (${impactForce}g, Tilt: ${tiltAngle}°)`
    };
  }

  if (impactForce >= 4.5) {
    return {
      accidentDetected: true,
      severity: 'Critical',
      confidence: 95,
      reason: `Critical Impact Force Exceeded Threshold (${impactForce}g)`
    };
  }

  if (impactForce >= 3.0 && (hardBraking || speed < 5)) {
    return {
      accidentDetected: true,
      severity: 'Medium',
      confidence: 88,
      reason: `Medium Collision Impact with Rapid Vehicle Deceleration (${impactForce}g)`
    };
  }

  if (impactForce >= 2.2 && (hardBraking || rollover)) {
    return {
      accidentDetected: true,
      severity: 'Minor',
      confidence: 75,
      reason: `Minor Collision Impulse Detected (${impactForce}g)`
    };
  }

  return {
    accidentDetected: false,
    severity: 'Safe',
    confidence: 0,
    reason: 'Normal Vehicle Dynamic Operation'
  };
};
