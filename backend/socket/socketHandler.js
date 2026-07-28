import { Server } from 'socket.io';

let ioInstance = null;

export const initSocketServer = (httpServer, corsOptions) => {
  ioInstance = new Server(httpServer, {
    cors: corsOptions || {
      origin: '*',
      methods: ['GET', 'POST']
    }
  });

  ioInstance.on('connection', (socket) => {
    console.log(`🟢 React Frontend Client Connected via Socket.IO: ${socket.id}`);

    socket.emit('connection_status', {
      frontend: true,
      backend: true,
      socket: true,
      mqtt: true,
      iotDevice: true,
      gps: true,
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
