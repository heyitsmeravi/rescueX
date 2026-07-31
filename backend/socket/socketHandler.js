import { Server } from 'socket.io';
import Device from '../models/Device.js';

let ioInstance = null;

export const initSocketServer = (httpServer, corsOptions) => {
  ioInstance = new Server(httpServer, {
    cors: corsOptions || {
      origin: '*',
      methods: ['GET', 'POST']
    }
  });

  ioInstance.on('connection', async (socket) => {
    console.log(`🟢 React Frontend Client Connected via Socket.IO: ${socket.id}`);

    // Check if Arduino / ESP32 hardware transmitted telemetry within last 10s
    let device = await Device.findOne().sort({ updatedAt: -1 });
    const isHardwareActive = device && device.lastSeen && (Date.now() - new Date(device.lastSeen).getTime() < 10000);

    socket.emit('connection_status', {
      frontend: true,
      backend: true,
      socket: true,
      mqtt: false,
      iotDevice: !!isHardwareActive,
      gps: !!isHardwareActive,
      internet: true,
      lastPing: new Date()
    });

    socket.on('ping', () => {
      socket.emit('pong', { timestamp: new Date() });
    });

    socket.on('disconnect', () => {
      console.log(`🔴 Socket Client Disconnected: ${socket.id}`);
    });
  });

  return ioInstance;
};

export const broadcastSocketEvent = (eventName, payload) => {
  if (ioInstance) {
    ioInstance.emit(eventName, payload);
  }
};

export const getIO = () => ioInstance;
