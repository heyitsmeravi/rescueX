import express from 'express';
import http from 'http';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import { connectDB } from './config/db.js';
import { initSocketServer } from './socket/socketHandler.js';
import deviceRoutes from './routes/deviceRoutes.js';

// Load environment variables
dotenv.config();

const app = express();
const httpServer = http.createServer(app);

// Initialize Database
connectDB();

// Middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(compression());
app.use(morgan('dev'));

const corsOrigins = process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : '*';
app.use(cors({
  origin: corsOrigins,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Socket.IO Server Setup
initSocketServer(httpServer, { origin: corsOrigins });

// Root Health Check Route
app.get('/', (req, res) => {
  res.status(200).json({
    name: 'IoT Accident Safety Detection & Emergency Response System Backend API',
    status: 'Operational',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Primary API Router Mount
app.use('/api', deviceRoutes);

// Global Error Handler Middleware
app.use((err, req, res, next) => {
  console.error('⚠️ Unhandled Backend Error:', err);
  res.status(err.status || 500).json({
    error: err.name || 'Internal Server Error',
    message: err.message || 'An unexpected error occurred on the backend server',
    timestamp: new Date().toISOString()
  });
});

const PORT = process.env.PORT || 5000;

httpServer.listen(PORT, () => {
  console.log(`========================================================`);
  console.log(`🚀 IoT Emergency Backend Server Running on Port ${PORT}`);
  console.log(`📡 ESP32 HTTP POST Endpoint: http://localhost:${PORT}/api/device/live`);
  console.log(`⚡ Socket.IO Stream Server:  http://localhost:${PORT}`);
  console.log(`========================================================`);
});
