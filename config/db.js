import mongoose from 'mongoose';

/**
 * Connect to MongoDB database via Mongoose.
 * Non-blocking: logs warning if connection fails so server stays functional.
 */
export const connectDB = async () => {
  const connUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/weather_dashboard';
  
  try {
    const conn = await mongoose.connect(connUri, {
      serverSelectionTimeoutMS: 3000,
    });
    console.log(`[MongoDB] Connected successfully: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.warn(`[MongoDB Warning] Could not connect to MongoDB at ${connUri}`);
    console.warn(`[MongoDB Warning] Details: ${error.message}`);
    console.warn(`[MongoDB Warning] History & Favorites endpoints will use graceful in-memory storage fallback.`);
    return false;
  }
};
