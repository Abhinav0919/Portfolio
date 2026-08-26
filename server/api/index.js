// Vercel serverless entrypoint. Vercel's Node.js runtime calls this default
// export as (req, res) for every request routed here (see ../vercel.json,
// which rewrites all paths to this function). It ensures a MongoDB
// connection exists — reusing a warm one when possible — then hands off
// to the same Express app used by `npm start` for traditional hosting
// (Render, Railway, a VPS, etc.), so there's exactly one source of truth
// for routes/middleware regardless of where this gets deployed.
import 'dotenv/config';
import app from '../app.js';
import connectDB from '../config/db.js';

export default async function handler(req, res) {
  try {
    await connectDB();
  } catch (err) {
    console.error('Database connection failed:', err.message);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ success: false, message: 'Database connection failed' }));
    return;
  }
  return app(req, res);
}
