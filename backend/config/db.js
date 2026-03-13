import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const maskedURI = process.env.MONGODB_URI.replace(/:([^@]+)@/, ':****@');
    console.log(`Connecting to MongoDB with URI: ${maskedURI}`);
    
    // Set strictly to true to ensure we wait for the connection
    mongoose.set('strictQuery', false);
    
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.log('\n--- HOW TO FIX THIS ERROR ---');
    console.log('1. Go to "Database Access" in Atlas and verify username "kasish-m" exists.');
    console.log('2. Reset password for "kasish-m" to "kasish1311" and click "Update User".');
    console.log('3. Go to "Network Access" and ensure "0.0.0.0/0" is added.');
    console.log('4. Ensure your password does not contain special characters if not encoded.\n');
    return false;
  }
};

export default connectDB;
