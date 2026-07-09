const express = require('express');
const whiteboardController = require('../controllers/whiteboardController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect); // Secure whiteboard endpoints

router.get('/:meetingId', whiteboardController.getCanvas);
router.post('/:meetingId', whiteboardController.saveCanvas);

module.exports = router;
