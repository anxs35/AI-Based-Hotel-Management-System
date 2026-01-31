const express = require('express');
const router = express.Router();
const { getRoomStatuses, updateBookingStatus, getAllBookings } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/rooms-status', protect, authorize('admin'), getRoomStatuses);
router.get('/bookings', protect, authorize('admin'), getAllBookings);
router.put('/bookings/:id/status', protect, authorize('admin'), updateBookingStatus);

module.exports = router;
