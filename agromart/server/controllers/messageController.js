const Message = require('../models/Message');
const User = require('../models/User');

// @desc   Send a message
// @route  POST /api/messages
const sendMessage = async (req, res) => {
  try {
    const { receiverId, text, productId } = req.body;
    const conversationId = Message.getConversationId(req.user._id.toString(), receiverId);

    const message = await Message.create({
      conversationId,
      sender: req.user._id,
      receiver: receiverId,
      product: productId,
      text,
    });

    await message.populate('sender', 'name avatar');
    await message.populate('receiver', 'name avatar');

    res.status(201).json({ success: true, message });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Get conversation between two users
// @route  GET /api/messages/:userId
const getConversation = async (req, res) => {
  try {
    const conversationId = Message.getConversationId(req.user._id.toString(), req.params.userId);
    const messages = await Message.find({ conversationId })
      .populate('sender', 'name avatar')
      .populate('product', 'name images price')
      .sort('createdAt');

    // Mark as read
    await Message.updateMany(
      { conversationId, receiver: req.user._id, isRead: false },
      { isRead: true, readAt: new Date() }
    );

    res.json({ success: true, messages });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Get all conversations for a user
// @route  GET /api/messages/conversations
const getConversations = async (req, res) => {
  try {
    // Find all unique conversations involving this user
    const messages = await Message.find({
      $or: [{ sender: req.user._id }, { receiver: req.user._id }],
    })
      .sort('-createdAt')
      .populate('sender', 'name avatar')
      .populate('receiver', 'name avatar')
      .populate('product', 'name images');

    // Group by conversationId, keep only the latest message
    const map = new Map();
    messages.forEach((msg) => {
      if (!map.has(msg.conversationId)) map.set(msg.conversationId, msg);
    });

    // Count unread per conversation
    const conversations = await Promise.all(
      Array.from(map.values()).map(async (msg) => {
        const unread = await Message.countDocuments({
          conversationId: msg.conversationId,
          receiver: req.user._id,
          isRead: false,
        });
        return { ...msg.toObject(), unread };
      })
    );

    res.json({ success: true, conversations });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { sendMessage, getConversation, getConversations };
