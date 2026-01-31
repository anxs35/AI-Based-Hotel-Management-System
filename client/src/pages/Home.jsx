import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                        alt="Luxury Hotel"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40" />
                </div>

                <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-heading font-bold mb-6"
                    >
                        Experience the <span className="text-accent">Future</span> of Luxury
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl md:text-2xl mb-8 font-light text-gray-200"
                    >
                        AI-curated stays tailored to your mood and preferences.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <Link
                            to="/rooms"
                            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-light text-white px-8 py-4 rounded-full text-lg font-medium transition-all transform hover:scale-105"
                        >
                            Book Your Stay <ArrowRight size={20} />
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Features preview (Placeholder) */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-heading font-bold text-primary mb-12">Smart Features</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {['AI Recommendations', 'Mood-Based Selection', 'Eco-Friendly Tracking'].map((feature, index) => (
                            <div key={index} className="glass-card p-8 hover:-translate-y-2 transition-transform duration-300">
                                <h3 className="text-xl font-bold mb-4">{feature}</h3>
                                <p className="text-gray-600">Personalized experience powered by advanced technology.</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
