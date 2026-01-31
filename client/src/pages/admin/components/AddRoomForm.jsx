import React, { useState } from 'react';
import axios from 'axios';
import { PlusCircle, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';

const AddRoomForm = () => {
    const { user } = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        type: 'Suite',
        price: '',
        description: '',
        mood: 'Relax',
        images: '', // comma separated strings
        amenities: '', // comma separated strings
        capacity: 2
    });
    const [formStatus, setFormStatus] = useState({ type: '', message: '' });
    const [selectedFiles, setSelectedFiles] = useState(null);

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setSelectedFiles(e.target.files);
    };

    const handleAddRoom = async (e) => {
        e.preventDefault();
        setFormStatus({ type: 'loading', message: 'Creating room...' });

        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                    // Content-Type is set automatically for FormData
                }
            };

            const data = new FormData();
            data.append('name', formData.name);
            data.append('type', formData.type);
            data.append('price', formData.price);
            data.append('description', formData.description);
            data.append('mood', formData.mood);
            data.append('capacity', formData.capacity);

            // Append manual images string if present
            if (formData.images) {
                data.append('images', formData.images);
            }

            // Append amenities string (backend will split currently but we should probably handle it there too or send as string)
            // Backend expects comma separated string for amenities based on my plan override? Wait, let's keep it consistent.
            // The roomController uses req.body props directly for other fields.
            // Let's send amenities as a string, backend handles logic?
            // Wait, previous code: formData.amenities.split ...
            // If I send FormData, req.body will have keys.
            // But I removed the split logic in controller. 
            // Wait, I only updated CreateRoom in controller to handle images.
            // I should double check if I broke amenities saving. 
            // Controller: const roomData = { ...req.body, images: imageUrls };
            // Room model expects Array for amenities?
            // If I used to split in frontend, I need to split in backend now OR send split array.
            // FormData strings are strings. I can't append array easily without multiple keys.
            // Best to send amenity string and update backend to split it if it's a string, OR update backend to rely on frontend splits?
            // If I send 'amenities': 'Wifi, Pool', req.body.amenities will be 'Wifi, Pool'.
            // If Room model defines amenities as [String], Mongoose might cast "a, b" to ["a, b"] (one item) or error?
            // Let's stick to sending the string and ensuring backend splits it.
            // I need to update Room Controller to handle amenities split if receiving string.

            data.append('amenities', formData.amenities);

            if (selectedFiles) {
                for (let i = 0; i < selectedFiles.length; i++) {
                    data.append('images', selectedFiles[i]);
                }
            }

            await axios.post('/rooms', data, config);
            setFormStatus({ type: 'success', message: 'Room created successfully!' });
            setFormData({ name: '', type: 'Suite', price: '', description: '', mood: 'Relaxed', images: '', amenities: '', capacity: 2 });
            setSelectedFiles(null);
            // Reset file input value somehow?
            document.getElementById('fileInput').value = "";
        } catch (error) {
            setFormStatus({ type: 'error', message: error.response?.data?.message || 'Failed to create room' });
        }
    };

    return (
        <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-primary">
                <PlusCircle className="text-accent" /> Add New Room
            </h2>

            {formStatus.message && (
                <div className={`p-4 rounded-lg mb-6 flex items-center gap-2 ${formStatus.type === 'success' ? 'bg-green-50 text-green-700' : formStatus.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-blue-50 text-blue-700'}`}>
                    {formStatus.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
                    {formStatus.message}
                </div>
            )}

            <form onSubmit={handleAddRoom} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Room Name</label>
                    <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full p-2 border rounded-md" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                        <select name="type" value={formData.type} onChange={handleInputChange} className="w-full p-2 border rounded-md">
                            <option>Suite</option>
                            <option>Deluxe</option>
                            <option>Standard</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
                        <input type="number" name="price" value={formData.price} onChange={handleInputChange} className="w-full p-2 border rounded-md" required />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea name="description" value={formData.description} onChange={handleInputChange} className="w-full p-2 border rounded-md" rows="3" required></textarea>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Mood</label>
                        <select name="mood" value={formData.mood} onChange={handleInputChange} className="w-full p-2 border rounded-md">
                            <option value="Relax">Relax</option>
                            <option value="Romantic">Romantic</option>
                            <option value="Business">Business</option>
                            <option value="Family">Family</option>
                            <option value="Luxury">Luxury</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
                        <input type="number" name="capacity" value={formData.capacity} onChange={handleInputChange} className="w-full p-2 border rounded-md" />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Upload Images (Device)</label>
                    <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleFileChange}
                        id="fileInput"
                        className="w-full p-2 border rounded-md mb-2"
                    />
                    <label className="block text-sm font-medium text-gray-700 mb-1">Or Image URLs (comma separated)</label>
                    <input type="text" name="images" value={formData.images} onChange={handleInputChange} className="w-full p-2 border rounded-md" placeholder="https://..., https://..." />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Amenities (comma separated)</label>
                    <input type="text" name="amenities" value={formData.amenities} onChange={handleInputChange} className="w-full p-2 border rounded-md" placeholder="Wifi, Pool, Spa..." />
                </div>

                <button type="submit" className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-primary-light transition-all">
                    {formStatus.type === 'loading' ? 'Creating...' : 'Create Room'}
                </button>
            </form>
        </div>
    );
};

export default AddRoomForm;
