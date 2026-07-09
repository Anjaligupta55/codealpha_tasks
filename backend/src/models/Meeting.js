const mongoose = require('mongoose');

/**
 * Meeting Room Session Mongoose Schema
 */
const meetingSchema = new mongoose.Schema(
  {
    meetingId: {
      type: String,
      required: [true, 'Please provide a meeting room namespace ID'],
      unique: true,
      trim: true,
    },
    meetingName: {
      type: String,
      required: [true, 'Please provide a meeting name'],
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    host: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    participants: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
        joinedAt: {
          type: Date,
          default: Date.now,
        },
        role: {
          type: String,
          enum: ['host', 'guest'],
          default: 'guest',
        },
        micActive: {
          type: Boolean,
          default: true,
        },
        videoActive: {
          type: Boolean,
          default: true,
        },
      },
    ],
    status: {
      type: String,
      enum: ['scheduled', 'active', 'concluded'],
      default: 'scheduled',
    },
    startedAt: {
      type: Date,
    },
    endedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Meeting', meetingSchema);
