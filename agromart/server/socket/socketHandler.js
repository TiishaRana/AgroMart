const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');
const Message = require('../models/Message');

const onlineUsers = new Map(); // userId -> socketId

const initSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_URL || 'http://localhost:3000',
      credentials: true,
    },
  });

  // Auth middleware for socket
  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (!token) return next(new Error('Authentication error: no token'));

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.userId = decoded.id;
      next();
    } catch {
      next(new Error('Authentication error: invalid token'));
    }
  });

  io.on('connection', (socket) => {
    console.log(`Socket connected: ${socket.userId}`);
    onlineUsers.set(socket.userId, socket.id);

    // Broadcast online users
    io.emit('online_users', Array.from(onlineUsers.keys()));

    // Join personal room
    socket.join(socket.userId);

    // Handle sending messages
    socket.on('send_message', async (data) => {
      try {
        const { receiverId, text, productId } = data;
        const conversationId = Message.getConversationId(socket.userId, receiverId);

        const message = await Message.create({
          conversationId,
          sender: socket.userId,
          receiver: receiverId,
          product: productId,
          text,
        });

        await message.populate('sender', 'name avatar');
        await message.populate('product', 'name images price');

        // Emit to receiver if online
        const receiverSocket = onlineUsers.get(receiverId);
        if (receiverSocket) {
          io.to(receiverId).emit('receive_message', message);
        }

        // Confirm to sender
        socket.emit('message_sent', message);
      } catch (err) {
        socket.emit('message_error', { message: err.message });
      }
    });

    // Typing indicators
    socket.on('typing', ({ receiverId }) => {
      io.to(receiverId).emit('user_typing', { userId: socket.userId });
    });

    socket.on('stop_typing', ({ receiverId }) => {
      io.to(receiverId).emit('user_stop_typing', { userId: socket.userId });
    });

    // Mark messages as read
    socket.on('mark_read', async ({ senderId }) => {
      const conversationId = Message.getConversationId(socket.userId, senderId);
      await Message.updateMany(
        { conversationId, receiver: socket.userId, isRead: false },
        { isRead: true, readAt: new Date() }
      );
      io.to(senderId).emit('messages_read', { by: socket.userId });
    });

    // Disconnect
    socket.on('disconnect', () => {
      onlineUsers.delete(socket.userId);
      io.emit('online_users', Array.from(onlineUsers.keys()));
      console.log(`Socket disconnected: ${socket.userId}`);
    });
  });

  return io;
};

module.exports = initSocket;
