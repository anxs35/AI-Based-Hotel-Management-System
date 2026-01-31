const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const resetAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        // 1. Find and Delete existing admin if any
        await User.deleteOne({ email: 'admin@example.com' });
        console.log('Existing admin deleted (if any)');

        // 2. Create new Admin
        // Note: We use .create/save to trigger the pre-save hook for hashing
        const user = new User({
            name: 'System Admin',
            email: 'admin@example.com',
            password: 'adminpassword123',
            role: 'admin'
        });

        await user.save();

        console.log('Admin user reset successfully');
        console.log('Email: admin@example.com');
        console.log('Password: adminpassword123');

        // Verify hash
        const savedUser = await User.findOne({ email: 'admin@example.com' });
        const isMatch = await bcrypt.compare('adminpassword123', savedUser.password);
        console.log('Password verification check:', isMatch ? 'PASSED' : 'FAILED');

        process.exit();
    } catch (error) {
        console.error('Error resetting admin:', error);
        process.exit(1);
    }
};

resetAdmin();
