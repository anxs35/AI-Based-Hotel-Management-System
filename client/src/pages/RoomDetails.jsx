import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Star, MapPin, Users, Wifi, Wind, Coffee, ArrowLeft, CheckCircle, CreditCard } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const RoomDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [room, setRoom] = useState(null);
    const [loading, setLoading] = useState(true);
    const [bookingStatus, setBookingStatus] = useState('idle'); // idle, processing, success, error
    const [paymentMethod, setPaymentMethod] = useState('Cash'); // 'Cash' or 'Razorpay'

    // Mock checking dates
    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');

    useEffect(() => {
        const fetchRoom = async () => {
            try {
                const { data } = await axios.get(`/rooms/${id}`);
                setRoom(data);
            } catch (error) {
                console.error('Error fetching room:', error);
                setRoom(null);
            } finally {
                setLoading(false);
            }
        };
        fetchRoom();
    }, [id]);

    const loadRazorpay = () => {
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const handleBook = async () => {
        if (!user) {
            alert('Please login to book a room');
            navigate('/login');
            return;
        }
        if (!checkIn || !checkOut) return alert('Please select dates');

        setBookingStatus('processing');

        try {
            const days = Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24));
            const totalPrice = days * room.price;

            if (paymentMethod === 'Razorpay') {
                const res = await loadRazorpay();
                if (!res) {
                    alert('Razorpay SDK failed to load. Are you online?');
                    setBookingStatus('idle');
                    return;
                }

                const config = { headers: { Authorization: `Bearer ${user.token}` } };

                // Create Order
                const { data: order } = await axios.post('/bookings/razorpay-order', {
                    amount: totalPrice
                }, config);

                const options = {
                    key: import.meta.env.VITE_RAZORPAY_KEY_ID || "YOUR_TEST_KEY_ID", // Replace with env
                    amount: order.amount,
                    currency: order.currency,
                    name: "Hotel Management System",
                    description: `Booking for ${room.name}`,
                    order_id: order.id,
                    handler: async function (response) {
                        await completeBooking(totalPrice, {
                            paymentMethod: 'Razorpay',
                            razorpayPaymentId: response.razorpay_payment_id,
                            razorpayOrderId: response.razorpay_order_id,
                            razorpaySignature: response.razorpay_signature
                        });
                    },
                    prefill: {
                        name: user.name,
                        email: user.email,
                    },
                    theme: {
                        color: "#3B82F6"
                    }
                };

                const rzp = new window.Razorpay(options);
                rzp.open();

            } else {
                // Cash Flow
                await completeBooking(totalPrice, { paymentMethod: 'Cash' });
            }
        } catch (error) {
            console.error(error);
            setBookingStatus('error');
            alert(error.response?.data?.message || 'Booking initiation failed');
        }
    };

    const completeBooking = async (totalPrice, paymentDetails) => {
        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` }
            };

            await axios.post('/bookings', {
                room: room._id,
                checkIn,
                checkOut,
                totalPrice,
                ...paymentDetails
            }, config);

            setBookingStatus('success');
        } catch (error) {
            console.error(error);
            setBookingStatus('error');
            alert(error.response?.data?.message || 'Booking Confirmation Failed');
        }
    };

    if (loading) return <div className="pt-24 text-center">Loading...</div>;
    if (!room) return <div className="pt-24 text-center">Room not found</div>;

    return (
        <div className="min-h-screen pt-20 pb-12 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <button onClick={() => navigate(-1)} className="flex items-center text-gray-600 hover:text-primary mb-6">
                    <ArrowLeft size={20} className="mr-2" /> Back
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Image Gallery */}
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                        <div className="rounded-2xl overflow-hidden shadow-2xl h-[400px]">
                            <img src={room.images[0]} alt={room.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="grid grid-cols-3 gap-4 mt-4">
                            {/* Placeholders for gallery */}
                            {[1, 2, 3].map(i => (
                                <div key={i} className="rounded-xl overflow-hidden h-24 bg-gray-200">
                                    {/* <img ... /> */}
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Details & Booking */}
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                        <div className="flex justify-between items-start">
                            <div>
                                <h1 className="text-3xl font-heading font-bold text-primary mb-2">{room.name}</h1>
                                <div className="flex items-center text-yellow-500 mb-4">
                                    <Star fill="currentColor" size={18} />
                                    <span className="ml-1 font-medium">{room.rating} ({room.numReviews} reviews)</span>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-3xl font-bold text-primary">${room.price}</p>
                                <p className="text-gray-500">per night</p>
                            </div>
                        </div>

                        <div className="flex gap-4 mb-6">
                            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">{room.mood} Mood</span>
                            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">Eco-Friendly</span>
                        </div>

                        <p className="text-gray-600 mb-8 leading-relaxed">{room.description}</p>

                        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 mb-8">
                            <h3 className="font-bold text-lg mb-4">Eco-Impact Estimate</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="text-center p-3 bg-blue-50 rounded-lg">
                                    <p className="text-sm text-gray-500">Water Usage</p>
                                    <p className="text-xl font-bold text-blue-600">{room.ecoStats?.waterUsage}L</p>
                                </div>
                                <div className="text-center p-3 bg-yellow-50 rounded-lg">
                                    <p className="text-sm text-gray-500">Energy</p>
                                    <p className="text-xl font-bold text-yellow-600">{room.ecoStats?.electricityUsage}kWh</p>
                                </div>
                            </div>
                        </div>

                        {/* Booking Form */}
                        <div className="glass-card p-6">
                            {bookingStatus === 'success' ? (
                                <div className="text-center py-8">
                                    <CheckCircle size={64} className="mx-auto text-green-500 mb-4" />
                                    <h3 className="text-2xl font-bold text-primary mb-2">Booking Confirmed!</h3>
                                    <p className="text-gray-600">Check your email for details.</p>
                                    <button onClick={() => navigate('/')} className="mt-6 text-primary font-medium hover:underline">Return Home</button>
                                </div>
                            ) : (
                                <>
                                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><CreditCard size={20} /> Book this Stay</h3>
                                    <div className="grid grid-cols-2 gap-4 mb-4">
                                        <div>
                                            <label className="block text-sm text-gray-600 mb-1">Check In</label>
                                            <input type="date" className="w-full p-2 border rounded-md" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-600 mb-1">Check Out</label>
                                            <input type="date" className="w-full p-2 border rounded-md" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
                                        </div>
                                    </div>

                                    <div className="mb-6">
                                        <label className="block text-sm text-gray-600 mb-2">Payment Method</label>
                                        <div className="grid grid-cols-2 gap-4">
                                            <button
                                                onClick={() => setPaymentMethod('Cash')}
                                                className={`p-3 border rounded-lg flex flex-col items-center justify-center gap-2 transition-all ${paymentMethod === 'Cash' ? 'bg-primary/10 border-primary text-primary font-bold' : 'hover:bg-gray-50'}`}
                                            >
                                                <span>💵 Pay at Hotel</span>
                                            </button>
                                            <button
                                                onClick={() => setPaymentMethod('Razorpay')}
                                                className={`p-3 border rounded-lg flex flex-col items-center justify-center gap-2 transition-all ${paymentMethod === 'Razorpay' ? 'bg-blue-50 border-blue-500 text-blue-700 font-bold' : 'hover:bg-gray-50'}`}
                                            >
                                                <span>💳 Razorpay</span>
                                            </button>
                                        </div>
                                    </div>
                                    <button
                                        onClick={handleBook}
                                        disabled={bookingStatus === 'processing'}
                                        className="w-full bg-primary hover:bg-primary-light text-white py-3 rounded-lg font-bold shadow-lg transition-all transform active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
                                    >
                                        {bookingStatus === 'processing' ? 'Processing Payment...' : `Book Now - $${room.price * 1} (est)`}
                                    </button>
                                </>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default RoomDetails;
