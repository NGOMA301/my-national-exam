const mongoose = require('mongoose');

// Connect to MongoDB. Uses MONGO_URI env or local default.
const connectDB = async () => {
    const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/VRS';
    try {
        await mongoose.connect(uri, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log('Connected to MongoDB');
    } catch (err) {
        console.error('MongoDB connection error', err);
        process.exit(1);
    }
};

module.exports = connectDB;
