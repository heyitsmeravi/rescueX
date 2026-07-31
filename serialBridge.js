// USB Serial to Backend Relay Bridge
// Reads live JSON stream from Arduino USB COM Port and forwards to MongoDB Backend

import { SerialPort } from 'serialport';
import { ReadlineParser } from '@serialport/parser-readline';
import http from 'http';

// Configure COM Port (Change COM3 to your Arduino COM Port, e.g. COM4, COM5)
const COM_PORT = process.env.COM_PORT || 'COM3';
const BAUD_RATE = 9600;
const BACKEND_HOST = 'localhost';
const BACKEND_PORT = 5000;
const BACKEND_PATH = '/api/device/live';

console.log('========================================================');
console.log('🔌 ARDUINO USB SERIAL TO MONGODB BACKEND BRIDGE');
console.log(`Connecting to Arduino on Port: ${COM_PORT} at ${BAUD_RATE} Baud...`);
console.log('========================================================\n');

try {
  const port = new SerialPort({ path: COM_PORT, baudRate: BAUD_RATE });
  const parser = port.pipe(new ReadlineParser({ delimiter: '\r\n' }));

  port.on('open', () => {
    console.log(`🟢 USB Serial Connection Established on ${COM_PORT}! Listening for Arduino hardware packets...\n`);
  });

  parser.on('data', (line) => {
    const rawLine = line.trim();
    if (!rawLine.startsWith('{') || !rawLine.endsWith('}')) {
      console.log(`[Arduino Log] ${rawLine}`);
      return;
    }

    try {
      const payload = JSON.parse(rawLine);
      console.log(`📦 [ARDUINO PACKET] Received: G-Force = ${payload.impact?.force || 0}g | Speed = ${payload.gps?.speed || 0} km/h | Lat = ${payload.gps?.lat || 0}`);

      // Forward Packet to Backend REST API
      const postData = JSON.stringify(payload);
      const req = http.request({
        hostname: BACKEND_HOST,
        port: BACKEND_PORT,
        path: BACKEND_PATH,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(postData)
        }
      }, (res) => {
        if (res.statusCode === 201 || res.statusCode === 200) {
          console.log(`🟢 [BACKEND SUCCESS ${res.statusCode}] Telemetry Packet Delivered & Saved to MongoDB!`);
        } else {
          console.log(`⚠️ [BACKEND RESPONSE ${res.statusCode}]`);
        }
      });

      req.on('error', (e) => {
        console.error(`❌ Connection to Backend Failed: ${e.message}`);
      });

      req.write(postData);
      req.end();

    } catch (err) {
      console.log(`[Raw Serial] ${rawLine}`);
    }
  });

  port.on('error', (err) => {
    console.error(`❌ Serial Port Error on ${COM_PORT}:`, err.message);
    console.log(`💡 Tip: Check your Arduino COM Port in Device Manager or Arduino IDE (Tools -> Port).`);
  });

} catch (err) {
  console.error(`❌ Failed to open Serial Port ${COM_PORT}:`, err.message);
}
