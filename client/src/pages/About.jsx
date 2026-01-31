import React from 'react';
import { motion } from 'framer-motion';
import { Star, Users, Globe, Award, Heart, Shield, Clock, Coffee } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
    return (
        <div className="min-h-screen bg-gray-50 pt-16">
            {/* Hero Section */}
            <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: 'url("https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80")',
                        filter: 'brightness(0.6)'
                    }}
                />
                <div className="relative z-10 text-center text-white px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-heading font-bold mb-6"
                    >
                        Our Story
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl md:text-2xl font-light max-w-2xl mx-auto"
                    >
                        Redefining luxury hospitality with a commitment to excellence and sustainability.
                    </motion.p>
                </div>
            </div>

            {/* Our Story & Mission */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl font-heading font-bold text-gray-900 mb-6">A Legacy of Luxury</h2>
                        <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                            Founded in 2010, LuxeStay began with a simple vision: to create a sanctuary where modern luxury meets timeless hospitality. What started as a boutique hotel has grown into a premier destination for travelers seeking an escape from the ordinary.
                        </p>
                        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                            Our architecture blends seamlessly with the natural surroundings, while our interiors reflect a sophisticated minimalism. Every detail, from the thread count of our linens to the curation of our art, is chosen to enhance your stay.
                        </p>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="flex items-center space-x-3">
                                <div className="p-3 bg-primary/10 rounded-full text-primary">
                                    <Award size={24} />
                                </div>
                                <span className="font-medium text-gray-800">Award Winning</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <div className="p-3 bg-primary/10 rounded-full text-primary">
                                    <Globe size={24} />
                                </div>
                                <span className="font-medium text-gray-800">Global Standards</span>
                            </div>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                                alt="Hotel Interior"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                        <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl max-w-xs hidden md:block">
                            <p className="text-4xl font-heading font-bold text-primary mb-2">15+</p>
                            <p className="text-gray-600 font-medium">Years of Excellence in Hospitality</p>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Values Section */}
            <div className="bg-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-heading font-bold text-gray-900 mb-4">Our Core Values</h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">The principles that guide every interaction and service we provide.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <Heart className="w-8 h-8" />,
                                title: "Guest First",
                                description: "Your comfort and satisfaction are our top priorities. We go above and beyond to make your stay memorable."
                            },
                            {
                                icon: <Shield className="w-8 h-8" />,
                                title: "Integrity",
                                description: "We operate with transparency and honesty, ensuring that you can trust us with your most precious moments."
                            },
                            {
                                icon: <Users className="w-8 h-8" />,
                                title: "Community",
                                description: "We believe in giving back to the local community and practicing sustainable tourism for a better future."
                            }
                        ].map((value, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-gray-100 group"
                            >
                                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                    {value.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{value.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="py-20 bg-primary text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { label: "Happy Guests", value: "50k+" },
                            { label: "Luxury Rooms", value: "120" },
                            { label: "Awards Won", value: "25" },
                            { label: "Years Active", value: "15" }
                        ].map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.5 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <div className="text-5xl font-heading font-bold mb-2">{stat.value}</div>
                                <div className="text-primary-light font-medium text-lg">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Team Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-heading font-bold text-gray-900 mb-4">Meet Our Team</h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">The dedicated professionals working behind the scenes.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {[
                        {
                            name: "Sarah Jenkins",
                            role: "General Manager",
                            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80"
                        },
                        {
                            name: "Michael Chen",
                            role: "Head Chef",
                            image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80"
                        },
                        {
                            name: "Elena Rodriguez",
                            role: "Guest Experience",
                            image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80"
                        }
                    ].map((member, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            className="group relative overflow-hidden rounded-2xl shadow-lg"
                        >
                            <img
                                src={member.image}
                                alt={member.name}
                                className="w-full h-96 object-cover object-top transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                <h3 className="text-2xl font-bold">{member.name}</h3>
                                <p className="text-gray-300">{member.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* CTA Section */}
            <div className="bg-gray-900 py-20 text-center text-white">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-heading font-bold mb-6">Ready to Experience True Luxury?</h2>
                    <p className="text-xl text-gray-400 mb-8">Book your stay today and let us take care of the rest.</p>
                    <Link
                        to="/rooms"
                        className="inline-block bg-primary hover:bg-white hover:text-primary text-white font-bold py-4 px-10 rounded-full transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-white/20"
                    >
                        Book Now
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default About;
