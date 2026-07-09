require('dotenv').config();
const http = require('http');
const { Server } = require('socket.io');

const app = require('./app');
const connectDB = require('./config/db');
const { configureCloudinary } = require('./config/cloudinary');
const socketHandler = require('./socket/socketHandler');

// 1. RECOVERY HANDLERS ON GLOBAL EXCEPTIONS
process.on('uncaughtException', (err) => {
  console.error('UNCAUGHT EXCEPTION! Shutting server down...');
  console.error(err.name, err.message, err.stack);
  process.exit(1);
});

// 2. CONNECT DATABASE AND ASSETS CORE
connectDB();
configureCloudinary();

// Create HTTP Server
const server = http.createServer(app);

// 3. SOCKET.IO INTEGRATION WITH CORS
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true,
  },
  pingTimeout: 60000, // Disconnect active sockets after 60s ping loss
});

// Load WebSocket rooms signaling
socketHandler(io);

// 4. PORT LISTEN SETUP
const PORT = process.env.PORT || 5000;
const expressServer = server.listen(PORT, () => {
  console.log(`ConnectHub API Server running in ${process.env.NODE_ENV} mode on Port: ${PORT}`);
});

// Handle unhandled Promise rejections
process.on('unhandledRejection', (err) => {
  console.error('UNHANDLED REJECTION! Shutting server down gracefully...');
  console.error(err.name, err.message);
  expressServer.close(() => {
    process.exit(1);
  });
});
