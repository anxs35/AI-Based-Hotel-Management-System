import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Monitor, Key, LogOut } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';

const RoomStatusBoard = () => {
    const { user } = useAuth();
    const [roomStatuses, setRoomStatuses] = useState([]);

    const fetchRoomStatuses = async () => {
        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` }
            };
            const { data } = await axios.get('/admin/rooms-status', config);
            setRoomStatuses(data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchRoomStatuses();
    }, []);

    const handleCheckIn = async (bookingId) => {
        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` }
            };
            await axios.put(`/admin/bookings/${bookingId}/status`, { status: 'Checked In' }, config);
            fetchRoomStatuses(); // refresh
        } catch (error) {
            console.error(error);
            alert('Failed to Check In');
        }
    };

    const handleCheckOut = async (bookingId) => {
        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` }
            };
            await axios.put(`/admin/bookings/${bookingId}/status`, { status: 'Checked Out' }, config);
            fetchRoomStatuses(); // refresh
        } catch (error) {
            console.error(error);
            alert('Failed to Check Out');
        }
    };

    return (
        <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold flex items-center gap-2 text-primary">
                    <Monitor className="text-accent" /> Room Status Board
                </h2>
                <button onClick={fetchRoomStatuses} className="text-sm bg-gray-100 px-3 py-1 rounded hover:bg-gray-200">Refresh</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {roomStatuses.map(room => {
                    let statusColor = 'bg-stone-50 border-stone-200';
                    let statusText = 'Available';
                    if (room.status === 'Booked') {
                        statusColor = 'bg-yellow-50 border-yellow-200';
                        statusText = 'Booked';
                    } else if (room.status === 'Checked In') {
                        statusColor = 'bg-red-50 border-red-200';
                        statusText = 'Occupied';
                    }

                    return (
                        <div key={room._id} className={`p-4 border rounded-lg ${statusColor} relative`}>
                            <div className="font-bold text-lg mb-1">{room.name}</div>
                            <div className="text-sm text-gray-600 mb-4">{room.type}</div>

                            <div className={`absolute top-4 right-4 text-xs font-bold px-2 py-1 rounded ${room.status === 'Available' ? 'bg-green-100 text-green-700' : room.status === 'Booked' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                                {statusText}
                            </div>

                            {room.status === 'Booked' && (
                                <button onClick={() => handleCheckIn(room.bookingId)} className="w-full flex items-center justify-center gap-2 bg-primary text-white py-2 rounded hover:bg-primary-light transition-colors text-sm">
                                    <Key size={14} /> Check In
                                </button>
                            )}

                            {room.status === 'Checked In' && (
                                <button onClick={() => handleCheckOut(room.bookingId)} className="w-full flex items-center justify-center gap-2 bg-red-500 text-white py-2 rounded hover:bg-red-600 transition-colors text-sm">
                                    <LogOut size={14} /> Check Out
                                </button>
                            )}
                            {room.status === 'Available' && (
                                <div className="text-center text-sm text-gray-400 py-2">
                                    -- Free --
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default RoomStatusBoard;
