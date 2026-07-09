const File = require('../models/File');
const Notification = require('../models/Notification');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { cloudinary } = require('../config/cloudinary');
const fs = require('fs');

/**
 * Upload file to Workspace Drive (Cloudinary dynamic fallback)
 */
exports.uploadFile = asyncHandler(async (req, res, next) => {
  if (!req.file) {
    return next(new AppError('Please provide a file to upload.', 400));
  }

  const { meetingId, folder } = req.body;
  
  let cloudinaryUrl = '';
  const fileType = req.file.mimetype.startsWith('image') ? 'image' : req.file.mimetype.includes('javascript') || req.file.mimetype.includes('json') ? 'code' : 'text';
  const fileSize = `${(req.file.size / (1024 * 1024)).toFixed(2)} MB`;

  try {
    // If Cloudinary keys are configured, push to Cloudinary. Otherwise, fall back to local mocks!
    if (process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_KEY !== 'your_cloudinary_api_key') {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: 'connecthub_assets',
      });
      cloudinaryUrl = result.secure_url;
      
      // Remove temporary local file
      fs.unlinkSync(req.file.path);
    } else {
      // Fallback relative mockup URL path
      cloudinaryUrl = `/uploads/${req.file.filename}`;
    }

    const file = await File.create({
      uploader: req.user._id,
      meetingId: meetingId || '',
      cloudinaryUrl,
      fileType,
      fileSize,
      originalName: req.file.originalname,
      folder: folder || 'Sprint Assets',
    });

    // Write a notifications trigger
    await Notification.create({
      userId: req.user._id,
      type: 'upload',
      title: 'File Upload Complete',
      desc: `You uploaded ${req.file.originalname} to workspace drive.`,
      timeline: 'Today',
      unread: false,
      fileName: req.file.originalname,
    });

    res.status(201).json({
      status: 'success',
      file,
    });
  } catch (error) {
    // Cleanup files on exception
    if (fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    return next(new AppError(`File Upload failed: ${error.message}`, 500));
  }
});

/**
 * Retrieve files shared in room/workspace
 */
exports.getFiles = asyncHandler(async (req, res, next) => {
  const { meetingId } = req.query;

  const query = {};
  if (meetingId) query.meetingId = meetingId;

  const files = await File.find(query)
    .populate('uploader', 'name email avatar')
    .sort('-createdAt');

  res.status(200).json({
    status: 'success',
    files,
  });
});

/**
 * Delete File
 */
exports.deleteFile = asyncHandler(async (req, res, next) => {
  const { id } = req.params;

  const file = await File.findById(id);
  if (!file) {
    return next(new AppError('File not found in drive logs.', 404));
  }

  // Ensure owner authorization
  if (file.uploader.toString() !== req.user._id.toString()) {
    return next(new AppError('You lack permissions access to delete this file.', 403));
  }

  // Perform delete
  await File.findByIdAndDelete(id);

  // If local mock, we can try to unlink the local file if it exists
  if (file.cloudinaryUrl.startsWith('/uploads/')) {
    const localPath = `./src${file.cloudinaryUrl}`;
    if (fs.existsSync(localPath)) {
      fs.unlinkSync(localPath);
    }
  }

  res.status(200).json({
    status: 'success',
    message: 'File destroyed successfully.',
  });
});
