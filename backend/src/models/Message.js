const mongoose = require('mongoose');

/**
 * Message Mongoose Schema
 */
const messageSchema = new mongoose.Schema(
  {
    meetingId: {
      type: String, // String representation or ObjectId room key
      required: true,
    },
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    message: {
      type: String,
      required: [true, 'Message content cannot be blank'],
      trim: true,
    },
    replyTo: {
      type: String,
      default: null,
    },
    replyText: {
      type: String,
      default: null,
    },
    edited: {
      type: Boolean,
      default: false,
    },
    deleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Message', messageSchema);
