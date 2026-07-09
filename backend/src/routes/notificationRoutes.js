const express = require('express');
const notificationController = require('../controllers/notificationController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect); // Secure notifications endpoints

router.get('/', notificationController.getNotifications);
router.put('/mark-read', notificationController.markAllRead);
router.delete('/:id', notificationController.deleteNotification);

module.exports = router;
