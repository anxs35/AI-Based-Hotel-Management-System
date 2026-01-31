import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
    const navigate = useNavigate();
    const { user, logout, loading: authLoading } = useAuth();

    useEffect(() => {
        if (!authLoading && !user) {
            navigate('/login');
        } else if (user && user.role === 'admin') {
            navigate('/admin'); // Admin? Go to admin dashboard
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
                        Welcome back, {user.name}
                    </h1>
                    <p className="text-gray-500 capitalize">User Dashboard</p>
                </div>
                <button onClick={handleLogout} className="flex items-center gap-2 text-red-500 hover:text-red-700 font-medium px-4 py-2 bg-white rounded-lg shadow-sm border border-red-100">
                    <LogOut size={20} /> Logout
                </button>
            </div>

            <div className="text-center py-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Welcome to your dashboard</h2>
                <p className="text-gray-500 max-w-md mx-auto mb-8">
                    View your reservation history and manage your stays easily.
                </p>
                <button onClick={() => navigate('/my-bookings')} className="bg-primary hover:bg-primary-light text-white px-6 py-3 rounded-lg font-bold shadow-lg transition-all">
                    View My Bookings
                </button>
            </div>
        </div>
    );
};

export default Dashboard;
