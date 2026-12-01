import dns from 'dns';
import mongoose from 'mongoose';

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/prikshita_interiors_cms';

  // Windows Node c-ares can default to 127.0.0.1, causing querySrv ECONNREFUSED on mongodb+srv:// URIs
  if (uri.startsWith('mongodb+srv://')) {
    const servers = dns.getServers();
    if (!servers.length || servers.every((s) => s === '127.0.0.1' || s === '::1')) {
      dns.setServers(['8.8.8.8', '1.1.1.1']);
    }
  }

  try {
    const conn = await mongoose.connect(uri);
    console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

export default connectDB;
