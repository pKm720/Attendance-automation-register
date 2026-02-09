// Database configuration
// Add your database connection setup here
const mongoose = require('mongoose');   
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DB_CONNECTION); 
            console.log('MongoDB connected successfully');
        }catch (error) {
            console.error('MongoDB connection failed:', error.message);
            process.exit(1);
        }
    };
module.exports = connectDB;