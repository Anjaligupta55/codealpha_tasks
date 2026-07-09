const express = require('express');
const meetingController = require('../controllers/meetingController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect); // Secure meeting endpoints

router.post('/', meetingController.createMeeting);
router.get('/history', meetingController.getMeetingHistory);
router.get('/:meetingId', meetingController.getMeetingDetails);
router.post('/:meetingId/join', meetingController.joinMeeting);
router.post('/:meetingId/leave', meetingController.leaveMeeting);
router.delete('/:meetingId', meetingController.deleteMeeting);
router.post('/:meetingId/invite', meetingController.inviteUser);

module.exports = router;
