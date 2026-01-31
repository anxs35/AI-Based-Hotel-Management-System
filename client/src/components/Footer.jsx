import React from 'react';
import { Facebook, Twitter, Instagram, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-primary-dark text-white pt-12 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="text-2xl font-heading font-bold mb-4">LuxeStay</h3>
                        <p className="text-gray-300 max-w-sm">
                            Experience logic meeting luxury. AI-powered stays designed for your mood and preferences.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-gray-300">
                            <li><a href="/" className="hover:text-accent transition-colors">Home</a></li>
                            <li><a href="/rooms" className="hover:text-accent transition-colors">Rooms</a></li>
                            <li><a href="/about" className="hover:text-accent transition-colors">About Us</a></li>
                            <li><a href="/contact" className="hover:text-accent transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-4">Connect</h4>
                        <div className="flex space-x-4">
                            <a href="#" className="hover:text-accent transition-colors"><Facebook size={20} /></a>
                            <a href="#" className="hover:text-accent transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="hover:text-accent transition-colors"><Instagram size={20} /></a>
                            <a href="#" className="hover:text-accent transition-colors"><Mail size={20} /></a>
                        </div>
                    </div>
                </div>
                <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-400 text-sm">
                    &copy; {new Date().getFullYear()} LuxeStay. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
