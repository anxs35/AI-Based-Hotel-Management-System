const Room = require('../models/Room');

// @desc    Get all rooms (with filters)
// @route   GET /api/rooms
// @access  Public
const getRooms = async (req, res) => {
    try {
        const { mood, type, minPrice, maxPrice } = req.query;
        let query = {};

        if (mood) query.mood = mood;
        if (type) query.type = type;
        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice) query.price.$gte = Number(minPrice);
            if (maxPrice) query.price.$lte = Number(maxPrice);
        }

        const rooms = await Room.find(query);
        res.json(rooms);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single room
// @route   GET /api/rooms/:id
// @access  Public
const getRoomById = async (req, res) => {
    try {
        const room = await Room.findById(req.params.id);
        if (room) {
            res.json(room);
        } else {
            res.status(404).json({ message: 'Room not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get AI Recommendations
// @route   POST /api/rooms/recommend
// @access  Public
const getRecommendations = async (req, res) => {
    const { mood, budget, guests, preferences } = req.body;

    try {
        // "AI" Weighted Algorithm
        // 1. Fetch all rooms
        const allRooms = await Room.find({});

        // 2. Score each room based on inputs
        const scoredRooms = allRooms.map(room => {
            let score = 0;

            // Mood Match (High Priority)
            if (room.mood === mood) score += 50;

            // Budget Match (Moderate Priority) - Check if within budget (per night)
            if (budget && room.price <= budget) score += 30;

            // Capacity Match (Critical)
            if (guests && room.capacity >= guests) score += 20;

            // Preferences Match (e.g. "Eco-friendly", "View", "Jacuzzi")
            if (preferences && preferences.length > 0) {
                preferences.forEach(pref => {
                    if (room.amenities.includes(pref)) score += 10;
                    if (pref === 'Eco-friendly' && room.ecoStats.electricityUsage < 50) score += 15;
                });
            }

            return { ...room.toObject(), score };
        });

        // 3. Sort by score and take top 3
        const recommendations = scoredRooms
            .filter(r => r.score > 0) // Only relevant rooms
            .sort((a, b) => b.score - a.score)
            .slice(0, 3);

        res.json(recommendations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a room (Admin)
// @route   POST /api/rooms
// @access  Private/Admin
const createRoom = async (req, res) => {
    try {
        let imageUrls = [];

        // Handle uploaded files
        if (req.files) {
            req.files.forEach(file => {
                imageUrls.push(`${req.protocol}://${req.get('host')}/uploads/${file.filename}`);
            });
        }

        // Handle manually entered URLs (if any, validation needed)
        if (req.body.images) {
            // If images is just a string (one URL or comma separated)
            const manualImages = req.body.images.split(',').map(url => url.trim()).filter(url => url !== '');
            imageUrls = [...imageUrls, ...manualImages];
        }

        let amenities = req.body.amenities;
        if (typeof amenities === 'string') {
            amenities = amenities.split(',').map(item => item.trim()).filter(item => item !== '');
        }

        const roomData = {
            ...req.body,
            images: imageUrls,
            amenities: amenities
        };

        const room = await Room.create(roomData);
        res.status(201).json(room);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getRooms, getRoomById, getRecommendations, createRoom };
