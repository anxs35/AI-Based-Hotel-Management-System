const Booking = require('../models/Booking');
const Room = require('../models/Room');

// @desc    Get all rooms with current booking status
// @route   GET /api/admin/rooms-status
// @access  Private/Admin
const getRoomStatuses = async (req, res) => {
    try {
        const rooms = await Room.find({});
        const today = new Date();

        // Find active bookings for today
        const activeBookings = await Booking.find({
            checkIn: { $lte: today },
            checkOut: { $gte: today },
            status: { $in: ['Confirmed', 'Checked In'] }
        });

        // Map bookings by room ID for easy lookup
        const bookingMap = {};
        activeBookings.forEach(booking => {
            bookingMap[booking.room.toString()] = booking;
        });

        const roomStatuses = rooms.map(room => {
            const booking = bookingMap[room._id.toString()];
            let status = 'Available';
            let bookingId = null;
            let guestName = null;

            if (booking) {
                // If booking exists and covers 'now' roughly. 
                // Simple logic: if today is between checkIn and checkOut or just same day
                status = booking.status === 'Checked In' ? 'Checked In' : 'Booked';
                bookingId = booking._id;
                // We'd need to populate user to get name, let's do that above
            }

            return {
                ...room.toObject(),
                status,
                bookingId
            };
        });

        res.json(roomStatuses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update booking status (Check In / Check Out)
// @route   PUT /api/admin/bookings/:id/status
// @access  Private/Admin
const updateBookingStatus = async (req, res) => {
    const { status } = req.body; // 'Checked In' or 'Checked Out'

    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        if (status === 'Checked Out') {
            booking.status = 'Checked Out';
            booking.paymentStatus = 'Paid'; // Auto-mark as paid
            booking.ecoImpactSaved = (booking.ecoImpactSaved || 0) + 10; // Add points on checkout
        } else if (status === 'Checked In') {
            booking.status = 'Checked In';
        } else {
            return res.status(400).json({ message: 'Invalid status update' });
        }

        const updatedBooking = await booking.save();
        res.json(updatedBooking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all bookings (History)
// @route   GET /api/admin/bookings
// @access  Private/Admin
const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({})
            .populate('user', 'name email')
            .populate('room', 'name price')
            .sort({ createdAt: -1 });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getRoomStatuses, updateBookingStatus, getAllBookings };
