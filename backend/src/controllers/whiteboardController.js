const WhiteboardData = require('../models/WhiteboardData');
const asyncHandler = require('../utils/asyncHandler');

/**
 * Retrieve Canvas Data for room
 */
exports.getCanvas = asyncHandler(async (req, res, next) => {
  const { meetingId } = req.params;

  let board = await WhiteboardData.findOne({ meetingId });
  if (!board) {
    // Lazy initialisation of board canvas on room check
    board = await WhiteboardData.create({
      meetingId,
      canvasData: [],
    });
  }

  res.status(200).json({
    status: 'success',
    board,
  });
});

/**
 * Save/Restore Canvas state data
 */
exports.saveCanvas = asyncHandler(async (req, res, next) => {
  const { meetingId } = req.params;
  const { canvasData } = req.body;

  const board = await WhiteboardData.findOneAndUpdate(
    { meetingId },
    { canvasData, lastUpdated: new Date() },
    { new: true, upsert: true }
  );

  res.status(200).json({
    status: 'success',
    board,
  });
});
