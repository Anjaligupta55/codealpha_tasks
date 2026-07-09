const express = require('express');
const userController = require('../controllers/userController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect); // Secure user endpoints

router.get('/me', userController.getMe);
router.put('/update', userController.updateMe);
router.get('/', userController.getAllUsers);

module.exports = router;
