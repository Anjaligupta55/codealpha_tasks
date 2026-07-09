const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Message = require('../models/Message');

/**
 * Socket.io connections signaling server handler (Mesh WebRTC)
 */
const socketHandler = (io) => {
  
  // Auth handshake middleware
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token || socket.handshake.headers.token;
      
      if (!token) {
        return next(new Error('Authentication failed. Access Token missing.'));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'super_secret_session_jwt_key_signature_128_bit');
      const user = await User.findById(decoded.id).select('-password');
      
      if (!user) {
        return next(new Error('User not found.'));
      }

      socket.user = user; // Attach user metadata to socket
      next();
    } catch (err) {
      next(new Error('Session signature invalid. Connection rejected.'));
    }
  });

  io.on('connection', (socket) => {
    console.log(`Socket connected: ${socket.user.name} (${socket.id})`);

    // 1. JOIN ROOM HUDDLE
    socket.on('join-room', ({ roomId }) => {
      socket.join(roomId);
      socket.roomId = roomId;

      // Broadcast join event to all other peers in room
      socket.to(roomId).emit('user-joined', {
        socketId: socket.id,
        userId: socket.user._id,
        name: socket.user.name,
        avatar: socket.user.avatar,
      });

      console.log(`User ${socket.user.name} joined room: ${roomId}`);
    });

    // 2. CHAT FEED MESSAGES
    socket.on('chat-message', async (messageData) => {
      const { roomId, message, replyTo, replyText } = messageData;
      
      try {
        const msg = await Message.create({
          meetingId: roomId,
          sender: socket.user._id,
          message,
          replyTo: replyTo || null,
          replyText: replyText || null,
        });

        const populatedMsg = await Message.findById(msg._id).populate(
          'sender',
          'name email avatar status'
        );

        // Broadcast to everyone in room including sender
        io.to(roomId).emit('receive-message', populatedMsg);
      } catch (err) {
        socket.emit('error', { message: 'Failed to dispatch chat message.' });
      }
    });

    // 3. TYPING STATUS
    socket.on('typing', ({ roomId, isTyping }) => {
      socket.to(roomId).emit('typing-status', {
        userId: socket.user._id,
        name: socket.user.name,
        isTyping,
      });
    });

    // 4. WHITEBOARD REALTIME SYNC
    socket.on('whiteboard-update', ({ roomId, canvasData }) => {
      socket.to(roomId).emit('whiteboard-sync', { canvasData });
    });

    // 5. WEBRTC MESH SIGNALING RELAYS
    socket.on('webrtc-offer', ({ targetSocketId, offer }) => {
      io.to(targetSocketId).emit('webrtc-offer', {
        senderSocketId: socket.id,
        offer,
      });
    });

    socket.on('webrtc-answer', ({ targetSocketId, answer }) => {
      io.to(targetSocketId).emit('webrtc-answer', {
        senderSocketId: socket.id,
        answer,
      });
    });

    socket.on('ice-candidate', ({ targetSocketId, candidate }) => {
      io.to(targetSocketId).emit('ice-candidate', {
        senderSocketId: socket.id,
        candidate,
      });
    });

    // 6. PARTICIPANTS CONTROLS
    socket.on('mute-status', ({ roomId, micMuted }) => {
      socket.to(roomId).emit('peer-mute-status', {
        userId: socket.user._id,
        micMuted,
      });
    });

    socket.on('camera-status', ({ roomId, cameraMuted }) => {
      socket.to(roomId).emit('peer-camera-status', {
        userId: socket.user._id,
        cameraMuted,
      });
    });

    // 7. DISCONNECT & LEAVE
    socket.on('disconnect', () => {
      if (socket.roomId) {
        socket.to(socket.roomId).emit('user-left', {
          socketId: socket.id,
          userId: socket.user._id,
          name: socket.user.name,
        });
      }
      console.log(`Socket disconnected: ${socket.user.name} (${socket.id})`);
    });
  });
};

module.exports = socketHandler;
