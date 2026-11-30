
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import path from 'path';
import { fileURLToPath } from 'url';

import connectDB from './config/db.js';
import auth from './routes/auth.js';
import products from './routes/products.js';
import orders from './routes/orders.js';

const app = express();

// Get current directory path (ES Module)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middlewares
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// Health check API
app.get('/api/health', (_, res) => {
  res.json({ ok: true });
});

// Backend API routes
app.use('/api/auth', auth);
app.use('/api/products', products);
app.use('/api/orders', orders);

// Return 404 for unknown API routes
app.use('/api', (req, res) => {
  res.status(404).json({ message: 'API route not found' });
});

// Serve React frontend build files
const frontendPath = path.join(__dirname, '../frontend/dist');

app.use(express.static(frontendPath));

// React Router fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    message: err.message || 'Server error'
  });
});

// Connect database and start server
connectDB()
  .then(() => {
    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log('ShopNest server running on port ' + PORT);
    });
  })
  .catch((e) => {
    console.error('DB connection failed:', e.message);
    process.exit(1);
  });
