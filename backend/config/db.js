const mongoose = require('mongoose');
const dns = require('node:dns');
const env = require('./environment');

// Use public DNS resolvers for MongoDB Atlas SRV lookup.
// This avoids the local DNS resolver issue on this machine.
dns.setServers(['1.1.1.1', '8.8.8.8']);

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(env.mongodbUri);
    console.log(`MongoDB connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    throw error;
  }
};

module.exports = connectDB;
