const mongoose = require('mongoose');

/**
 * File Metadata Mongoose Schema
 */
const fileSchema = new mongoose.Schema(
  {
    uploader: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    meetingId: {
      type: String, // Associated room key
      default: '',
    },
    cloudinaryUrl: {
      type: String,
      required: true,
    },
    fileType: {
      type: String,
      required: true, // e.g. 'image', 'code', 'text'
    },
    fileSize: {
      type: String,
      required: true, // e.g. '2.4 MB'
    },
    originalName: {
      type: String,
      required: true,
    },
    folder: {
      type: String,
      default: 'Sprint Assets',
    },
    pinned: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('File', fileSchema);
