const Booking = require('../models/Booking');
const Room = require('../models/Room');
const Razorpay = require('razorpay');
const crypto = require('crypto');

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID || 'YOUR_KEY_ID',
    key_secret: process.env.RAZORPAY_KEY_SECRET || 'YOUR_KEY_SECRET'
});

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
// @desc    Create new booking (Cash or verified Razorpay)
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
    const { room, checkIn, checkOut, totalPrice, paymentMethod, razorpayPaymentId, razorpayOrderId, razorpaySignature } = req.body;

    try {
        // Check for existing bookings
        const existingBooking = await Booking.findOne({
            room: room,
            status: { $in: ['Confirmed', 'Checked In'] },
            checkIn: { $lt: checkOut },
            checkOut: { $gt: checkIn }
        });

        if (existingBooking) {
            return res.status(400).json({ message: 'Room is not available for the selected dates' });
        }

        let paymentStatus = 'Pending';
        let paymentId = 'N/A';

        if (paymentMethod === 'Razorpay') {
            if (!razorpayPaymentId || !razorpayOrderId || !razorpaySignature) {
                return res.status(400).json({ message: 'Payment details missing' });
            }

            // Verify Signature
            const body = razorpayOrderId + "|" + razorpayPaymentId;
            const expectedSignature = crypto
                .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || 'YOUR_KEY_SECRET')
                .update(body.toString())
                .digest('hex');

            if (expectedSignature === razorpaySignature) {
                paymentStatus = 'Paid';
                paymentId = razorpayPaymentId;
            } else {
                return res.status(400).json({ message: 'Invalid payment signature' });
            }
        } else if (paymentMethod === 'Cash') {
            paymentStatus = 'Pending'; // Pay at hotel
        }

        const booking = new Booking({
            user: req.user._id,
            room,
            checkIn,
            checkOut,
            totalPrice,
            paymentMethod,
            paymentStatus,
            paymentId,
            razorpayOrderId,
            razorpayPaymentId
        });

        const createdBooking = await booking.save();
        res.status(201).json(createdBooking);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Generate Razorpay Order
// @route   POST /api/bookings/razorpay-order
// @access  Private
const createRazorpayOrder = async (req, res) => {
    const { amount } = req.body; // Amount in smallest currency unit (paise)

    const options = {
        amount: amount * 100, // Convert to paise
        currency: "INR",
        receipt: "receipt#" + Date.now()
    };

    try {
        const order = await razorpay.orders.create(options);
        res.json(order);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Something went wrong with Razorpay' });
    }
};

// @desc    Get logged in user bookings
// @route   GET /api/bookings/mybookings
// @access  Private
const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user._id }).populate('room');
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Checkout a booking
// @route   PUT /api/bookings/:id/checkout
// @access  Private
const checkoutBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        // Verify ownership
        if (booking.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }

        booking.status = 'Checked Out';
        // Mock calculating eco-impact saved if checked out early, etc.
        booking.ecoImpactSaved += 10;

        await booking.save();
        res.json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createBooking, getMyBookings, checkoutBooking, createRazorpayOrder };
