const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    type: {
        type: String,
        enum: ['Single', 'Double', 'Suite', 'Penthouse', 'Deluxe', 'Standard'],
        required: true
    },
    capacity: {
        type: Number,
        required: true
    },
    mood: {
        type: String,
        enum: ['Relax', 'Business', 'Family', 'Romantic', 'Luxury'],
        required: true
    },
    amenities: [{
        type: String
    }],
    images: [{
        type: String,
        required: true
    }],
    rating: {
        type: Number,
        default: 0
    },
    numReviews: {
        type: Number,
        default: 0
    },
    ecoStats: {
        waterUsage: { type: Number, default: 0 }, // Liters per stay estimate
        electricityUsage: { type: Number, default: 0 } // kWh per stay estimate
    },
    isAvailable: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

const Room = mongoose.model('Room', roomSchema);
module.exports = Room;
