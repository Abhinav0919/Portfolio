import mongoose from 'mongoose';

// Cached across invocations in serverless environments (Vercel reuses the
// same Node process for consecutive warm invocations), so this avoids
// opening a new MongoDB connection on every request.
let connectionPromise = null;

export default function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    throw new Error('MONGO_URI is not set. Copy .env.example to .env and fill it in.');
  }

  if (mongoose.connection.readyState === 1) {
    return Promise.resolve();
  }

  if (!connectionPromise) {
    mongoose.set('strictQuery', true);
    connectionPromise = mongoose.connect(uri).then((conn) => {
      console.log(`MongoDB connected: ${conn.connection.host}`);
      return conn;
    });

    mongoose.connection.on('error', (err) => {
      console.error('MongoDB connection error:', err.message);
      connectionPromise = null;
    });
  }

  return connectionPromise;
}
