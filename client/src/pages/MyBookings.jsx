import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const MyBookings = () => {
    const { user, loading: authLoading } = useAuth();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!authLoading && user) {
            fetchBookings();
        }
    }, [user, authLoading]);

    const fetchBookings = async () => {
        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` }
            };
            const { data } = await axios.get('/bookings/mybookings', config);
            setBookings(data);
        } catch (error) {
            console.error('Error fetching bookings:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCheckout = async (bookingId) => {
        if (!window.confirm('Are you sure you want to check out?')) return;

        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` }
            };
            await axios.put(`/bookings/${bookingId}/checkout`, {}, config);

            // Refresh bookings locally
            setBookings(bookings.map(b =>
                b._id === bookingId ? { ...b, status: 'Checked Out' } : b
            ));
            alert('Checked out successfully!');
        } catch (error) {
            alert(error.response?.data?.message || 'Checkout failed');
        }
    };

    if (authLoading || loading) return <div className="min-h-screen pt-24 text-center">Loading...</div>;

    if (!user) return <div className="min-h-screen pt-24 text-center">Please log in to view bookings.</div>;

    return (
        <div className="min-h-screen pt-24 px-4 bg-gray-50 max-w-7xl mx-auto">
            <h1 className="text-3xl font-heading font-bold text-primary mb-8 flex items-center gap-2">
                <Calendar className="text-accent" /> My Bookings
            </h1>

            {bookings.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-xl shadow-sm">
                    <p className="text-gray-500 mb-4">You haven't booked any rooms yet.</p>
                    <Link to="/rooms" className="text-primary font-bold hover:underline">Browse Rooms</Link>
                </div>
            ) : (
                <div className="grid gap-6">
                    {bookings.map(booking => (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            key={booking._id}
                            className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6"
                        >
                            <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden flex-shrink-0 bg-gray-200">
                                {booking.room?.images?.[0] ? (
                                    <img src={booking.room.images[0]} alt={booking.room.name} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="flex items-center justify-center w-full h-full text-gray-400">No Image</div>
                                )}
                            </div>

                            <div className="flex-grow">
                                <div className="flex justify-between items-start">
                                    <h3 className="text-xl font-bold text-primary mb-2">{booking.room?.name || 'Room Unavailable'}</h3>
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${booking.status === 'Checked Out'
                                            ? 'bg-gray-100 text-gray-600'
                                            : 'bg-green-100 text-green-800'
                                        }`}>
                                        {booking.status || 'Confirmed'}
                                    </span>
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-4 mt-2">
                                    <div>
                                        <p className="font-medium text-gray-400">Check In</p>
                                        <p>{new Date(booking.checkIn).toLocaleDateString()}</p>
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-400">Check Out</p>
                                        <p>{new Date(booking.checkOut).toLocaleDateString()}</p>
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-400">Total Price</p>
                                        <p className="font-bold text-primary">${booking.totalPrice}</p>
                                    </div>
                                </div>

                                {booking.status !== 'Checked Out' && (
                                    <button
                                        onClick={() => handleCheckout(booking._id)}
                                        className="mt-2 bg-primary hover:bg-primary-light text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                                    >
                                        <LogOutIcon size={16} /> Check Out Now
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
};

// Custom Icon wrapper to avoid conflict with lucide vs heroicons if needed, or simple inline.
const LogOutIcon = ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
        <polyline points="16 17 21 12 16 7"></polyline>
        <line x1="21" y1="12" x2="9" y2="12"></line>
    </svg>
);

export default MyBookings;
