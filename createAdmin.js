const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const createAdmin = async () => {
    try {
        const adminExists = await User.findOne({ email: 'admin@neelas.com' });

        if (adminExists) {
            console.log('Admin already exists');
            process.exit();
        }

        const admin = await User.create({
            name: 'Admin User',
            email: 'admin@neelas.com',
            password: 'admin123', // Will be hashed by the model middleware
            isAdmin: true,
        });

        if (admin) {
            console.log('Admin user created successfully');
            process.exit();
        }
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

createAdmin();
