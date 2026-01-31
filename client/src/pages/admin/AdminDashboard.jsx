import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

import AddRoomForm from './components/AddRoomForm';
import RoomStatusBoard from './components/RoomStatusBoard';
import BookingHistory from './components/BookingHistory';
import AdminMessages from './AdminMessages';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const { user, logout, loading: authLoading } = useAuth();
    const [activeTab, setActiveTab] = useState('bookings'); // 'bookings' or 'status'

    useEffect(() => {
        if (!authLoading && !user) {
            navigate('/login');
        } else if (user && user.role !== 'admin') {
            navigate('/dashboard'); // Not admin? Go to user dashboard
        }
    }, [user, authLoading, navigate]);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    if (authLoading || !user) return <div className="min-h-screen pt-24 text-center">Loading...</div>;

    return (
        <div className="min-h-screen pt-24 px-4 bg-gray-50 max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-heading font-bold text-primary">
                        Admin Dashboard
                    </h1>
                    <p className="text-gray-500">Welcome, {user.name}</p>
                </div>
                <button onClick={handleLogout} className="flex items-center gap-2 text-red-500 hover:text-red-700 font-medium px-4 py-2 bg-white rounded-lg shadow-sm border border-red-100">
                    <LogOut size={20} /> Logout
                </button>
            </div>

            {/* Admin Tabs */}
            <div className="flex gap-4 mb-8">
                <button
                    onClick={() => setActiveTab('bookings')}
                    className={`px-6 py-2 rounded-lg font-bold transition-all ${activeTab === 'bookings' ? 'bg-primary text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
                >
                    Room Management
                </button>
                <button
                    onClick={() => setActiveTab('status')}
                    className={`px-6 py-2 rounded-lg font-bold transition-all ${activeTab === 'status' ? 'bg-primary text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
                >
                    Room Status Board
                </button>
                <button
                    onClick={() => setActiveTab('history')}
                    className={`px-6 py-2 rounded-lg font-bold transition-all ${activeTab === 'history' ? 'bg-primary text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
                >
                    Booking History
                </button>
                <button
                    onClick={() => setActiveTab('messages')}
                    className={`px-6 py-2 rounded-lg font-bold transition-all ${activeTab === 'messages' ? 'bg-primary text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
                >
                    Messages
                </button>
            </div>

            {activeTab === 'bookings' ? (
                <div className="max-w-4xl mx-auto">
                    <AddRoomForm />
                </div>
            ) : activeTab === 'status' ? (
                <RoomStatusBoard />
            ) : activeTab === 'history' ? (
                <BookingHistory />
            ) : (
                <AdminMessages />
            )}
        </div>
    );
};

export default AdminDashboard;
