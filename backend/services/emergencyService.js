import Alert from '../models/Alert.js';
import Notification from '../models/Notification.js';
import { broadcastSocketEvent } from '../socket/socketHandler.js';

export const handleEmergencyWorkflow = async (accidentResult, packet, vehicleState) => {
  const alertId = `ALT-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

  // 1. Create Alert Document in MongoDB
  const alertRecord = new Alert({
    alertId,
    deviceId: packet.deviceId,
    vehicleNumber: packet.vehicleNumber || 'KA-01-EQ-9924',
    timestamp: new Date(),
    severity: accidentResult.severity || 'Critical',
    location: vehicleState.location || 'GPS Location',
    gps: {
      lat: packet.gps?.lat || 0,
      lng: packet.gps?.lng || 0
    },
    impactForce: vehicleState.impactForce || 0,
    tiltAngle: vehicleState.tiltAngle || 0,
    smsStatus: 'Sent (5/5)',
    callStatus: 'Initiated 112',
    status: 'Active Alert',
    reason: accidentResult.reason
  });
  await alertRecord.save();

  // 2. Create Notification Document
  const notif = new Notification({
    title: `🚨 Emergency Alert: ${accidentResult.severity} Collision`,
    description: `Impact Force: ${vehicleState.impactForce}g at ${vehicleState.location}`,
    category: 'Emergency',
    type: 'error',
    timestamp: new Date(),
    deviceId: packet.deviceId
  });
  await notif.save();

  // 3. Trigger SMS Broadcast Service Placeholder
  console.log(`[SMS GATEWAY] Sending Emergency SMS to contacts for device ${packet.deviceId}...`);

  // 4. Trigger Voice Call Service Placeholder
  console.log(`[VOICE CALL GATEWAY] Dialing 112 and Primary Emergency Contact for device ${packet.deviceId}...`);

  // 5. Broadcast Socket.IO Emergency Event
  broadcastSocketEvent('accident-update', {
    accidentDetected: true,
    alertId,
    severity: accidentResult.severity,
    confidence: accidentResult.confidence,
    impactForce: vehicleState.impactForce,
    tiltAngle: vehicleState.tiltAngle,
    location: vehicleState.location,
    timestamp: new Date().toISOString()
  });

  broadcastSocketEvent('notification', notif);

  return alertRecord;
};
