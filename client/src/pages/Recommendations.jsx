import React, { useState } from 'react';
import axios from 'axios';
import RoomCard from '../components/RoomCard';
import { Sparkles, Search, Loader } from 'lucide-react';

const Recommendations = () => {
    const [mood, setMood] = useState('Relaxed');
    const [budget, setBudget] = useState(500);
    const [guests, setGuests] = useState(2);
    const [recommendations, setRecommendations] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);

    const handleSearch = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await axios.post('/rooms/recommend', {
                mood,
                budget,
                guests
            });
            setRecommendations(data);
            setSearched(true);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen pt-24 px-4 max-w-7xl mx-auto">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-heading font-bold text-primary mb-4 flex justify-center items-center gap-3">
                    <Sparkles className="text-accent" size={32} /> AI Concierge
                </h1>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    Tell us your mood and preferences, and let our AI curate the perfect stay for you.
                </p>
            </div>

            <div className="glass-card p-8 rounded-2xl mb-12 bg-white/50 border border-white/40 shadow-lg">
                <form onSubmit={handleSearch} className="grid md:grid-cols-4 gap-6 items-end">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Current Mood</label>
                        <select
                            value={mood}
                            onChange={(e) => setMood(e.target.value)}
                            className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary outline-none"
                        >
                            <option value="Relaxed">Relaxed & Zen</option>
                            <option value="Romantic">Romantic & Cozy</option>
                            <option value="Energetic">Energetic & Fun</option>
                            <option value="Professional">Business & Professional</option>
                            <option value="Family">Family & Playful</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Max Budget (per night)</label>
                        <input
                            type="number"
                            value={budget}
                            onChange={(e) => setBudget(e.target.value)}
                            className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Guests</label>
                        <input
                            type="number"
                            value={guests}
                            onChange={(e) => setGuests(e.target.value)}
                            className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary outline-none"
                            min="1"
                        />
                    </div>

                    <button
                        type="submit"
                        className="bg-primary text-white p-3 rounded-lg font-bold hover:bg-primary-light transition-all flex justify-center items-center gap-2"
                        disabled={loading}
                    >
                        {loading ? <Loader className="animate-spin" /> : <><Sparkles size={20} /> Find Rooms</>}
                    </button>
                </form>
            </div>

            {searched && (
                <div className="animate-fade-in-up">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Top Recommendations for You</h2>
                    {recommendations.length === 0 ? (
                        <div className="text-center py-12 text-gray-500">
                            No perfect matches found. Try adjusting your filters.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {recommendations.map(room => (
                                <div key={room._id} className="relative">
                                    <div className="absolute -top-4 -right-4 bg-accent text-primary font-bold px-4 py-1 rounded-full shadow-lg z-10 text-sm">
                                        {room.score} Match Score
                                    </div>
                                    <RoomCard room={room} />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Recommendations;
