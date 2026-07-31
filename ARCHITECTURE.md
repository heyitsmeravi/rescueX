# 🛡️ Commercial IoT Accident Detection & Emergency Response Platform
## System Architecture & Data Flow Documentation

This document describes the high-performance, real-time IoT system architecture for the Smart Accident Detection & Emergency Response Dashboard.

---

## 🏗️ 1. High-Level Architecture Overview

```
 ┌─────────────────────────────────────────────────────────┐
 │               ESP32 / ARDUINO EMBEDDED MCU               │
 │ (ADXL345 Accel / MPU6050 Gyro / NEO-6M GPS / SIM800L GSM)│
 └────────────────────────────┬────────────────────────────┘
                              │
                              │ Realtime HTTP POST Packets
                              ▼
 ┌─────────────────────────────────────────────────────────┐
 │               EXPRESS.JS INGESTION BACKEND               │
 │                  (Port 5000 / Render)                   │
 ├─────────────────────────────────────────────────────────┤
 │ 1. Middleware Integrity Validation (validatePacket.js)  │
 │ 2. Sensor Data Fusion Engine (sensorFusionService.js)   │
 │ 3. Deterministic Accident Evaluator (accidentEngine.js) │
 │ 4. ML False Alarm Classifier (mlService.js)             │
 │ 5. Emergency Notification Workflow (emergencyService.js)│
 └─────────────┬─────────────────────────────┬─────────────┘
               │                             │
               │ Mongoose Storage            │ Socket.IO Emission
               ▼                             ▼
 ┌───────────────────────────┐ ┌───────────────────────────┐
 │       MONGODB ATLAS       │ │    SOCKET.IO WEBSOCKET    │
 │ (Telemetry / Alerts DB)   │ │      STREAMING SERVER     │
 └───────────────────────────┘ └─────────────┬─────────────┘
                                             │
                                             │ Realtime Broadcast
                                             ▼
                               ┌───────────────────────────┐
                               │  REACT OPERATOR DASHBOARD │
                               │  (Central IoTProvider)    │
                               └───────────────────────────┘
```

---

## ⚡ 2. Realtime Data Pipeline

1. **Hardware Packet Ingestion**:
   - The embedded device sends an HTTP POST packet to `/api/device/live`.
2. **Backend Processing**:
   - `validatePacket`: Ensures numerical ranges for g-force, tilt, and GPS coordinates.
   - `sensorFusionService`: Merges IMU 3-axis readings into total impact impulse (g) and vehicle tilt orientation (°).
   - `accidentDetectionService`: Evaluates thresholds (`impactForce > 4.0g` OR `rollover == true`).
   - `mlService`: Filters false alarms (e.g. speed bumps or potholes).
   - `telemetryRecord.save()`: Stores packet into MongoDB.
3. **Socket.IO Realtime Dispatch**:
   - Backend calls `broadcastSocketEvent('device-data', payload)`.
   - The React frontend `RealtimeIoTService` receives the packet and updates the global `IoTContext` store without reloading.

---

## 🔒 3. System Resilience & Failover Modes

- **10-Second Hardware Freshness Window**: If no packet arrives from the ESP32 within 10 seconds, the system automatically transitions device status to `🔴 Offline (Waiting for Hardware Stream)`.
- **REST Failover Polling**: `useConnection` runs a background 5-second REST healthcheck to verify HTTP server status independently of WebSocket connectivity.

---

## 🛠️ 4. System API Endpoints

- `POST /api/device/live`: Telemetry packet ingestion endpoint for hardware.
- `GET /api/sensors/live`: Latest telemetry packet for monitoring cards.
- `GET /api/sensors/history?range=24h`: Historical telemetry timeline.
- `GET /api/alerts`: Permanent accident incident log store.
- `GET /api/analytics`: Aggregated operational metrics.
- `GET /api/device/status`: Hardware health, RAM/CPU/Storage usage, and firmware version.
- `POST /api/settings`: Updates emergency contact numbers and G-force thresholds in MongoDB.
