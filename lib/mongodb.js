import { MongoClient } from 'mongodb';
import mongoose from 'mongoose';

if (!process.env.MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}

const MONGODB_URI = process.env.MONGODB_URI;
const MONGODB_DB = process.env.MONGODB_DB || 'healthcare_plus';

// MongoDB Native Client
let cachedClient = null;
let cachedDb = null;

export async function connectToDatabase() {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  try {
    const client = new MongoClient(MONGODB_URI, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });

    await client.connect();
    const db = client.db(MONGODB_DB);

    cachedClient = client;
    cachedDb = db;

    console.log('✅ Connected to MongoDB');
    return { client, db };
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    throw error;
  }
}

// Mongoose Connection
let isConnected = false;

export async function connectToMongoose() {
  if (isConnected) {
    return;
  }

  try {
    await mongoose.connect(MONGODB_URI, {
      dbName: MONGODB_DB,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      bufferCommands: false,
    });

    isConnected = true;
    console.log('✅ Connected to MongoDB via Mongoose');
  } catch (error) {
    console.error('❌ Mongoose connection error:', error);
    throw error;
  }
}

// Database utilities
export const dbUtils = {
  // Create indexes
  async createIndexes() {
    try {
      const { db } = await connectToDatabase();
      
      // Users collection indexes
      await db.collection('users').createIndex({ email: 1 }, { unique: true });
      await db.collection('users').createIndex({ role: 1 });
      
      // Appointments collection indexes
      await db.collection('appointments').createIndex({ patientId: 1 });
      await db.collection('appointments').createIndex({ doctorId: 1 });
      await db.collection('appointments').createIndex({ date: 1 });
      await db.collection('appointments').createIndex({ status: 1 });
      
      // Services collection indexes
      await db.collection('services').createIndex({ isActive: 1 });
      await db.collection('services').createIndex({ category: 1 });
      
      // News collection indexes
      await db.collection('news').createIndex({ status: 1 });
      await db.collection('news').createIndex({ publishedAt: -1 });
      
      // Ticker collection indexes
      await db.collection('ticker').createIndex({ isActive: 1 });
      await db.collection('ticker').createIndex({ startDate: 1, endDate: 1 });
      
      console.log('✅ Database indexes created');
    } catch (error) {
      console.error('❌ Error creating indexes:', error);
    }
  },

  // Health check
  async healthCheck() {
    try {
      const { client } = await connectToDatabase();
      await client.db('admin').command({ ping: 1 });
      return { status: 'connected', timestamp: new Date() };
    } catch (error) {
      return { status: 'error', error: error.message, timestamp: new Date() };
    }
  },

  // Clean up connections
  async closeConnections() {
    try {
      if (cachedClient) {
        await cachedClient.close();
        cachedClient = null;
        cachedDb = null;
      }
      
      if (isConnected) {
        await mongoose.disconnect();
        isConnected = false;
      }
      
      console.log('✅ Database connections closed');
    } catch (error) {
      console.error('❌ Error closing connections:', error);
    }
  }
};

export default { connectToDatabase, connectToMongoose, dbUtils };