import Message from '../models/Message.js';

// @desc    Get messages between two users
// @route   GET /api/chat/:userId
// @access  Private
const getMessages = async (req, res) => {
  const currentUserId = req.user._id;
  const otherUserId = req.params.userId;

  const messages = await Message.find({
    $or: [
      { sender: currentUserId, receiver: otherUserId },
      { sender: otherUserId, receiver: currentUserId },
    ],
  }).sort({ createdAt: 1 });

  res.json(messages);
};

// @desc    Save a message
// @route   POST /api/chat
// @access  Private
const saveMessage = async (req, res) => {
  const { receiverId, content } = req.body;
  const senderId = req.user._id;

  const message = await Message.create({
    sender: senderId,
    receiver: receiverId,
    content,
  });

  res.status(201).json(message);
};

export { getMessages, saveMessage };
