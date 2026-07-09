const mongoose = require('mongoose');

/**
 * Whiteboard Canvas Data Mongoose Schema
 */
const whiteboardDataSchema = new mongoose.Schema(
  {
    meetingId: {
      type: String,
      required: true,
      unique: true, // One whiteboard session canvas database per room namespace
    },
    canvasData: {
      type: Array,
      default: [], // Array representing SVG path descriptors, stickies text coordinates, elements
    },
    lastUpdated: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('WhiteboardData', whiteboardDataSchema);
