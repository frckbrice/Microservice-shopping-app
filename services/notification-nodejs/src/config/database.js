const mongoose = require('mongoose');
const logger = require('./logger').getLogger();

const MONGODB_URI = process.env.MONGODB_URI || 
  `mongodb://${process.env.MONGODB_USERNAME || 'alibou'}:${process.env.MONGODB_PASSWORD || 'alibou'}@${process.env.MONGODB_HOST || 'localhost'}:${process.env.MONGODB_PORT || 27017}/${process.env.MONGODB_DATABASE || 'notification'}?authSource=admin`;

async function connectToMongoDB() {
  try {
    await mongoose.connect(MONGODB_URI, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    logger.info('MongoDB connection established');
  } catch (error) {
    logger.error('MongoDB connection error:', error);
    throw error;
  }
}

module.exports = { connectToMongoDB };

