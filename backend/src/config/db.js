const mongoose = require('mongoose');

/**
 * Scalable MongoDB Atlas connection setup
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/connecthub', {
      maxPoolSize: 10, // Maintain up to 10 socket connections
      serverSelectionTimeoutMS: 5000, // Timeout after 5s selection
      socketTimeoutMS: 45000, // Close sockets after 45s inactivity
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1); // Exit server process on database failure
  }
};

module.exports = connectDB;
