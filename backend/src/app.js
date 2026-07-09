const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const compression = require('compression');
const morgan = require('morgan');
const path = require('path');

// Middlewares
const apiLimiter = require('./middlewares/rateLimiter');
const globalErrorHandler = require('./middlewares/errorMiddleware');
const AppError = require('./utils/AppError');

// Routes imports
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const meetingRoutes = require('./routes/meetingRoutes');
const messageRoutes = require('./routes/messageRoutes');
const fileRoutes = require('./routes/fileRoutes');
const whiteboardRoutes = require('./routes/whiteboardRoutes');
const notificationRoutes = require('./routes/notificationRoutes');

const app = express();

// 1. GLOBAL SECURITY AND LOGGING MIDDLEWARES
app.use(helmet({
  crossOriginResourcePolicy: false, // Allows media serving from local folder drives
}));

// CORS setup mapping access credentials
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'token'],
}));

// Request logger
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Throttling limiter for APIs
app.use('/api', apiLimiter);

// Payload parsers
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// Response compression
app.use(compression());

// Static uploads folder server
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// 2. ENDPOINTS REGISTER
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/meetings', meetingRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/files', fileRoutes);
app.use('/api/whiteboard', whiteboardRoutes);
app.use('/api/notifications', notificationRoutes);

// Fallback 404 handler
app.all('*', (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} endpoint route on this server.`, 404));
});

// Centralized error recovery middleware
app.use(globalErrorHandler);

module.exports = app;
