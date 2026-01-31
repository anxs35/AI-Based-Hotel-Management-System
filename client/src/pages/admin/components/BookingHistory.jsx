import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, CreditCard, User, Box } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';

const BookingHistory = () => {
    const { user } = useAuth();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const config = {
                    headers: { Authorization: `Bearer ${user.token}` }
                };
                const { data } = await axios.get('/admin/bookings', config);
                setBookings(data);
            } catch (error) {
                console.error('Error fetching booking history:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, [user.token]);

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString();
    };

    if (loading) return <div className="text-center py-8">Loading history...</div>;

    return (
        <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-primary">
                <Calendar className="text-accent" /> Booking History
            </h2>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50 border-b border-gray-200 text-gray-600 text-sm uppercase tracking-wider">
                            <th className="p-4 font-bold">Booking ID</th>
                            <th className="p-4 font-bold">Guest</th>
                            <th className="p-4 font-bold">Room</th>
                            <th className="p-4 font-bold">Check In - Out</th>
                            <th className="p-4 font-bold">Payment</th>
                            <th className="p-4 font-bold">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {bookings.length > 0 ? (
                            bookings.map((booking) => (
                                <tr key={booking._id} className="hover:bg-gray-50 transition-colors">
                                    <td className="p-4 text-sm font-mono text-gray-500">
                                        #{booking._id.slice(-6).toUpperCase()}
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-2">
                                            <div className="bg-blue-100 p-1 rounded-full text-blue-600">
                                                <User size={14} />
                                            </div>
                                            <span className="font-medium text-gray-800">{booking.user?.name || 'Unknown'}</span>
                                        </div>
                                        <div className="text-xs text-gray-500 ml-7">{booking.user?.email}</div>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-2">
                                            <Box size={14} className="text-gray-400" />
                                            <span>{booking.room?.name || 'Deleted Room'}</span>
                                        </div>
                                    </td>
                                    <td className="p-4 text-sm text-gray-600">
                                        <div>{formatDate(booking.checkIn)}</div>
                                        <div className="text-xs text-gray-400">to</div>
                                        <div>{formatDate(booking.checkOut)}</div>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex flex-col gap-1">
                                            <div className="flex items-center gap-1 text-sm font-medium">
                                                <CreditCard size={14} className="text-gray-400" />
                                                ${booking.totalPrice}
                                            </div>
                                            <div className="flex gap-2 text-xs">
                                                <span className={`px-2 py-0.5 rounded ${booking.paymentMethod === 'Razorpay' ? 'bg-blue-50 text-blue-600' : 'bg-green-50 text-green-600'}`}>
                                                    {booking.paymentMethod}
                                                </span>
                                                <span className={`px-2 py-0.5 rounded ${booking.paymentStatus === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                                    {booking.paymentStatus}
                                                </span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${booking.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                                                booking.status === 'Checked In' ? 'bg-blue-100 text-blue-700' :
                                                    booking.status === 'Checked Out' ? 'bg-gray-100 text-gray-700' :
                                                        'bg-red-100 text-red-700'
                                            }`}>
                                            {booking.status}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="p-8 text-center text-gray-500">
                                    No bookings found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default BookingHistory;
