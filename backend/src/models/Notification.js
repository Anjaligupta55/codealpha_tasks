const mongoose = require('mongoose');

/**
 * Notifications Event Mongoose Schema
 */
const notificationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    type: {
      type: String,
      enum: ['invitation', 'upload', 'recording', 'join', 'left', 'share', 'alert'],
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    desc: {
      type: String,
      required: true,
    },
    unread: {
      type: Boolean,
      default: true,
    },
    time: {
      type: String,
      default: 'Just now',
    },
    timeline: {
      type: String,
      enum: ['Today', 'Yesterday', 'Earlier'],
      default: 'Today',
    },
    sender: {
      type: String,
      default: '',
    },
    fileName: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Notification', notificationSchema);
