const express = require('express');
const messageController = require('../controllers/messageController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect); // Secure messages endpoints

router.get('/:meetingId', messageController.getMessages);
router.post('/:meetingId', messageController.sendMessage);

module.exports = router;
