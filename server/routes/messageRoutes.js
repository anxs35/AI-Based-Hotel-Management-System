const express = require('express');
const router = express.Router();
const { createMessage, getAllMessages, updateMessageStatus } = require('../controllers/messageController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', createMessage);
router.get('/', protect, authorize('admin'), getAllMessages);
router.patch('/:id/status', protect, authorize('admin'), updateMessageStatus);

module.exports = router;
