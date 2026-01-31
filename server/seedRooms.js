const mongoose = require('mongoose');
const Room = require('./models/Room');
require('dotenv').config();

const rooms = [
    {
        name: "Ocean View Suite",
        type: "Suite",
        price: 500,
        description: "A luxurious suite with a panoramic view of the ocean.",
        mood: "Relax",
        amenities: ["Wifi", "Pool", "Spa", "Ocean View", "Jacuzzi"],
        images: ["https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"],
        capacity: 2,
        ecoStats: { waterUsage: 300, electricityUsage: 40 }
    },
    {
        name: "Urban Loft",
        type: "Double",
        price: 250,
        description: "Modern loft in the heart of the city, perfect for business travelers.",
        mood: "Business",
        amenities: ["Wifi", "Work Desk", "Gym Access", "Coffee Machine"],
        images: ["https://images.unsplash.com/photo-1554995207-c18c203602cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"],
        capacity: 2,
        ecoStats: { waterUsage: 150, electricityUsage: 25 }
    },
    {
        name: "Cozy Cabin",
        type: "Double",
        price: 150,
        description: "A cozy retreat in the woods.",
        mood: "Romantic",
        amenities: ["Fireplace", "Breakfast", "Hiking Trails"],
        images: ["https://images.unsplash.com/photo-1542718610-a1d656d1884c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"],
        capacity: 2,
        ecoStats: { waterUsage: 100, electricityUsage: 15 }
    },
    {
        name: "Family Villa",
        type: "Penthouse",
        price: 800,
        description: "Spacious villa for the whole family.",
        mood: "Family",
        amenities: ["Pool", "Kitchen", "Playground", "3 Bedrooms"],
        images: ["https://images.unsplash.com/photo-1591825729269-caeb344f6df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"],
        capacity: 6,
        ecoStats: { waterUsage: 500, electricityUsage: 80 }
    },
    {
        name: "Eco Pod",
        type: "Single",
        price: 100,
        description: "Sustainable living pod.",
        mood: "Relax",
        amenities: ["Solar Power", "Organic Garden", "Wifi"],
        images: ["https://images.unsplash.com/photo-1596178060671-7a80dc8059ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1469&q=80"],
        capacity: 1,
        ecoStats: { waterUsage: 50, electricityUsage: 5 }
    }
];

const seedRooms = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        await Room.deleteMany({}); // Clear existing rooms
        console.log('Cleared existing rooms');

        await Room.insertMany(rooms);
        console.log('Rooms seeded successfully');

        process.exit();
    } catch (error) {
        console.error('Error seeding rooms:', error);
        process.exit(1);
    }
};

seedRooms();
