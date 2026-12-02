import dns from 'dns';
import mongoose from 'mongoose';

let lastDbError = null;

export const getDbStatus = () => {
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };
  return {
    state: states[mongoose.connection.readyState] || 'unknown',
    readyState: mongoose.connection.readyState,
    host: mongoose.connection.host || null,
    name: mongoose.connection.name || null,
    error: lastDbError,
  };
};

const connectDB = async ({ exitOnFailure = true } = {}) => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/prikshita_interiors_cms';

  // Windows Node c-ares can default to 127.0.0.1, causing querySrv ECONNREFUSED on mongodb+srv:// URIs
  if (uri.startsWith('mongodb+srv://')) {
    const servers = dns.getServers();
    if (!servers.length || servers.every((s) => s === '127.0.0.1' || s === '::1')) {
      dns.setServers(['8.8.8.8', '1.1.1.1']);
    }
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
    });
    lastDbError = null;
    console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (error) {
    lastDbError = error.message;
    console.error('MongoDB connection error:', error.message);
    if (exitOnFailure) {
      process.exit(1);
    }
    return null;
  }
};

export default connectDB;
