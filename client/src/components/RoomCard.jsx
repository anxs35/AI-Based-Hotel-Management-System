import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Users, Wifi, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const RoomCard = ({ room }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card overflow-hidden hover:shadow-2xl transition-shadow duration-300"
        >
            <div className="relative h-64">
                <img
                    src={room.images[0] || 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80'}
                    alt={room.name}
                    className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-glass-black backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-bold uppercase tracking-wider border border-white/20">
                    {room.mood} Mood
                </div>
            </div>

            <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-xl font-heading font-bold text-primary">{room.name}</h3>
                        <div className="flex items-center text-yellow-500 text-sm mt-1">
                            <Star size={16} fill="currentColor" />
                            <span className="ml-1 font-medium">{room.rating} ({room.numReviews} reviews)</span>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-2xl font-bold text-primary">${room.price}</p>
                        <p className="text-sm text-gray-500">per night</p>
                    </div>
                </div>

                <p className="text-gray-600 text-sm mb-6 line-clamp-2">{room.description}</p>

                <div className="flex items-center gap-4 mb-6 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                        <Users size={16} />
                        <span>{room.capacity} Guests</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <Leaf size={16} className="text-green-500" />
                        <span>Eco: {room.ecoStats?.electricityUsage}kWh</span>
                    </div>
                </div>

                <Link
                    to={`/rooms/${room._id}`}
                    className="block w-full py-3 bg-primary text-white text-center rounded-lg font-medium hover:bg-primary-light transition-colors"
                >
                    View Details
                </Link>
            </div>
        </motion.div>
    );
};

export default RoomCard;
