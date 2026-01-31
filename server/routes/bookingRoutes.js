const express = require('express');
const router = express.Router();
const { createBooking, getMyBookings, checkoutBooking, createRazorpayOrder } = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').post(protect, createBooking);
router.route('/razorpay-order').post(protect, createRazorpayOrder);
router.route('/mybookings').get(protect, getMyBookings);
router.put('/:id/checkout', protect, checkoutBooking);

module.exports = router;
