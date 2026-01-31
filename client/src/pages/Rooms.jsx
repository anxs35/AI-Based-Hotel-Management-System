import React, { useState, useEffect } from 'react';
import axios from 'axios';
import RoomCard from '../components/RoomCard';
import { Search, Loader } from 'lucide-react';

const Rooms = () => {
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [mood, setMood] = useState('');
    const [budget, setBudget] = useState(1000);

    const fetchRooms = async () => {
        setLoading(true);
        try {
            // In a real app, query params would go here
            const query = mood ? `?mood=${mood}&maxPrice=${budget}` : `?maxPrice=${budget}`;
            const { data } = await axios.get(`/rooms${query}`);
            setRooms(data);
        } catch (error) {
            console.error('Error fetching rooms:', error);
            // Fallback mock data if server isn't running or empty
            setRooms([
                {
                    _id: '1',
                    name: 'Ocean Zen Suite',
                    description: 'A calming suite overlooking the ocean, perfect for relaxation and meditation.',
                    price: 450,
                    mood: 'Relax',
                    capacity: 2,
                    rating: 4.8,
                    numReviews: 120,
                    images: ['https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&q=80'],
                    ecoStats: { electricityUsage: 12, waterUsage: 150 }
                },
                {
                    _id: '2',
                    name: 'Executive Business Loft',
                    description: 'High-speed minimalist loft tailored for productivity and focus.',
                    price: 320,
                    mood: 'Business',
                    capacity: 1,
                    rating: 4.5,
                    numReviews: 85,
                    images: ['https://images.unsplash.com/photo-1505691938895-1758d7bab589?auto=format&fit=crop&q=80'],
                    ecoStats: { electricityUsage: 18, waterUsage: 100 }
                },
                {
                    _id: '3',
                    name: 'Royal Honeymoon Villa',
                    description: 'Private villa with private pool and romantic lighting.',
                    price: 850,
                    mood: 'Romantic',
                    capacity: 2,
                    rating: 4.9,
                    numReviews: 45,
                    images: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80'],
                    ecoStats: { electricityUsage: 45, waterUsage: 400 }
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRooms();
    }, [mood, budget]);

    return (
        <div className="min-h-screen pt-20 pb-20 px-4 max-w-7xl mx-auto">
            <div className="mb-12 text-center">
                <h1 className="text-4xl font-heading font-bold text-primary mb-4">Find Your Perfect Stay</h1>
                <p className="text-gray-500">Curated spaces designed for your mood.</p>
            </div>

            {/* Filters */}
            <div className="glass-card p-6 mb-12 flex flex-col md:flex-row gap-6 items-center justify-between">
                <div className="flex-1 w-full">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Mood</label>
                    <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
                        {['All', 'Relax', 'Business', 'Romantic', 'Family'].map((m) => (
                            <button
                                key={m}
                                onClick={() => setMood(m === 'All' ? '' : m)}
                                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${(mood === m || (m === 'All' && !mood))
                                    ? 'bg-white text-primary shadow-sm'
                                    : 'text-gray-500 hover:text-gray-700'
                                    }`}
                            >
                                {m}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="w-full md:w-64">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Max Budget: ${budget}</label>
                    <input
                        type="range"
                        min="100"
                        max="2000"
                        step="50"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full accent-primary"
                    />
                </div>
            </div>

            {/* Grid */}
            {loading ? (
                <div className="flex justify-center py-20"><Loader className="animate-spin text-primary" size={40} /></div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {rooms.map(room => (
                        <RoomCard key={room._id} room={room} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Rooms;
