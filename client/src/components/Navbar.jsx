import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, User, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { user, logout } = useAuth();

    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <nav className="fixed w-full z-50 bg-glass-white backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="text-2xl font-heading font-bold text-primary dark:text-white">
                            LuxeStay
                        </Link>
                    </div>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            <Link to="/" className="hover:text-accent transition-colors px-3 py-2 rounded-md text-sm font-medium">Home</Link>
                            <Link to="/rooms" className="hover:text-accent transition-colors px-3 py-2 rounded-md text-sm font-medium">Rooms</Link>
                            <Link to="/about" className="hover:text-accent transition-colors px-3 py-2 rounded-md text-sm font-medium">About</Link>
                            <Link to="/contact" className="hover:text-accent transition-colors px-3 py-2 rounded-md text-sm font-medium">Contact</Link>

                            {user ? (
                                <div className="flex items-center space-x-4">
                                    <Link to={user.role === 'admin' ? "/dashboard" : "/my-bookings"} className="text-sm font-medium hover:text-primary transition-colors">
                                        {user.role === 'admin' ? 'Dashboard' : 'My Bookings'}
                                    </Link>
                                    <span className="text-sm font-medium text-gray-500">|</span>
                                    <span className="text-sm font-medium">{user.name}</span>
                                    <button onClick={logout} className="text-red-500 hover:text-red-600"><LogOut size={20} /></button>
                                </div>
                            ) : (
                                <Link to="/login" className="bg-primary hover:bg-primary-light text-white px-4 py-2 rounded-full transition-colors text-sm font-medium flex items-center gap-2">
                                    <User size={16} /> Login
                                </Link>
                            )}
                        </div>
                    </div>

                    <div className="-mr-2 flex md:hidden">
                        <button onClick={toggleMenu} className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-primary focus:outline-none">
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white/95 backdrop-blur-md"
                    >
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                            <Link to="/" className="block hover:text-accent px-3 py-2 rounded-md text-base font-medium">Home</Link>
                            <Link to="/rooms" className="block hover:text-accent px-3 py-2 rounded-md text-base font-medium">Rooms</Link>
                            <Link to="/about" className="block hover:text-accent px-3 py-2 rounded-md text-base font-medium">About</Link>
                            <Link to="/contact" className="block hover:text-accent px-3 py-2 rounded-md text-base font-medium">Contact</Link>
                            <Link to="/login" className="block w-full text-left hover:text-accent px-3 py-2 rounded-md text-base font-medium">Login</Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
