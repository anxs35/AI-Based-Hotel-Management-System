const express = require('express');
const router = express.Router();
const { getRooms, getRoomById, getRecommendations, createRoom } = require('../controllers/roomController');
const { protect, authorize } = require('../middleware/authMiddleware');

const upload = require('../middleware/uploadMiddleware');

router.route('/').get(getRooms).post(protect, authorize('admin'), upload.array('images', 5), createRoom);
router.post('/recommend', getRecommendations);
router.route('/:id').get(getRoomById);

module.exports = router;
