// backend/src/sockets/chat.js
const jwt = require('jsonwebtoken');
const Message = require('../models/Message');
const Conversation = require('../models/Conversation');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET;

module.exports = function attachChatHandlers(io) {
  // namespace (optional) or root: io
  io.use(async (socket, next) => {
    try {
      // Expect token in socket.handshake.auth.token
      const token = socket.handshake.auth && socket.handshake.auth.token;
      if (!token) return next(new Error('Authentication error: missing token'));

      const payload = jwt.verify(token, JWT_SECRET);
      const user = await User.findById(payload.sub);
      if (!user) return next(new Error('Authentication error: user not found'));

      socket.user = { id: user._id.toString(), email: user.email, name: user.name };
      return next();
    } catch (err) {
      return next(new Error('Authentication error'));
    }
  });

  io.on('connection', (socket) => {
    const user = socket.user;
    console.log(`socket connected: ${socket.id} user:${user.email}`);

    // Join a conversation room
    socket.on('join', async ({ conversationId }) => {
      if (!conversationId) return;
      const conv = await Conversation.findById(conversationId);
      if (!conv) {
        socket.emit('error', { message: 'conversation-not-found' });
        return;
      }
      // optional: check membership
      if (!conv.participants.map(String).includes(user.id)) {
        // add user as participant (optional) or reject
        conv.participants.push(user.id);
        await conv.save();
      }
      socket.join(conversationId);
      socket.emit('joined', { conversationId });
    });

    // Send new message event (persist and broadcast)
    socket.on('sendMessage', async ({ conversationId, content, attachments = [] }) => {
      try {
        if (!conversationId || (!content && attachments.length === 0)) return;

        // create message document
        const message = await Message.create({
          conversationId,
          senderId: user.id,
          content,
          attachments,
          createdAt: new Date()
        });

        // emit to room
        io.to(conversationId).emit('message', {
          _id: message._id,
          conversationId,
          senderId: user.id,
          content,
          attachments,
          createdAt: message.createdAt
        });
      } catch (err) {
        console.error('sendMessage error', err);
        socket.emit('error', { message: 'send_failed' });
      }
    });

    // Typing indicator
    socket.on('typing', ({ conversationId, isTyping }) => {
      if (!conversationId) return;
      socket.to(conversationId).emit('typing', { conversationId, user: { id: user.id, name: user.name }, isTyping });
    });

    socket.on('leave', ({ conversationId }) => {
      if (conversationId) socket.leave(conversationId);
    });

    socket.on('disconnect', (reason) => {
      console.log(`socket disconnected: ${socket.id} reason: ${reason}`);
    });
  });
};
