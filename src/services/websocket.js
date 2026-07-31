import { io } from 'socket.io-client';

const getSocketUrl = () => {
  if (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
    return 'http://localhost:5000';
  }
  return import.meta.env.VITE_SOCKET_URL || 'https://accident-detection-rescue.onrender.com';
};

class RealtimeIoTService {
  constructor() {
    this.socket = null;
    this.listeners = {
      telemetry: [],
      alert: [],
      ml: [],
      deviceHealth: [],
      notification: [],
      connection: []
    };
    this.isConnected = false;
    this.serverUrl = getSocketUrl();

    this.connect();
  }

  connect() {
    if (this.socket) {
      this.socket.disconnect();
    }

    this.serverUrl = getSocketUrl();

    this.socket = io(this.serverUrl, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      timeout: 20000
    });

    this.socket.on('connect', () => {
      this.isConnected = true;
      this.emit('connection', { socket: true, backend: true, frontend: true });
      console.log('🟢 Socket.IO Connected to IoT Backend:', this.serverUrl);
    });

    this.socket.on('device-data', (data) => {
      console.log('⚡ [SOCKET.IO INCOMING] device-data event:', data);

      if (data.telemetry) {
        this.emit('telemetry', data.telemetry);
      }
      if (data.vehicleState) {
        this.emit('deviceHealth', data.vehicleState);
      }
      if (data.prediction) {
        this.emit('ml', data.prediction);
      }
      if (data.connectionStatus) {
        this.emit('connection', data.connectionStatus);
      }
      if (data.accidentResult) {
        this.emit('alert', data.accidentResult);
      }
    });

    this.socket.on('accident-update', (data) => {
      console.log('🚨 [SOCKET.IO INCOMING] accident-update event:', data);
      this.emit('alert', data);
    });

    this.socket.on('notification', (data) => {
      this.emit('notification', data);
    });

    this.socket.on('connection_status', (data) => {
      this.emit('connection', data);
    });

    this.socket.on('connect_error', (error) => {
      this.isConnected = false;
      this.emit('connection', { socket: false, backend: false, error: error.message });
      console.warn('⚠️ Socket.IO Connection Error:', error.message);
    });

    this.socket.on('disconnect', (reason) => {
      this.isConnected = false;
      this.emit('connection', { socket: false, backend: false, reason });
      console.warn('🔴 Socket.IO Disconnected:', reason);
    });
  }

  subscribe(channel, callback) {
    if (!this.listeners[channel]) this.listeners[channel] = [];
    this.listeners[channel].push(callback);

    return () => {
      this.listeners[channel] = this.listeners[channel].filter(cb => cb !== callback);
    };
  }

  emit(channel, payload) {
    if (this.listeners[channel]) {
      this.listeners[channel].forEach(cb => {
        try {
          cb(payload);
        } catch (err) {
          console.error(`Error in ${channel} subscriber callback:`, err);
        }
      });
    }
  }

  send(eventName, payload = {}) {
    if (this.socket && this.socket.connected) {
      this.socket.emit(eventName, payload);
    } else {
      console.warn('Cannot emit via Socket.IO: Client disconnected');
    }
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }
}

export const realtimeIoTService = new RealtimeIoTService();

///helllo