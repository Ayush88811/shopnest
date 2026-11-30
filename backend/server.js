import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import connectDB from './config/db.js';
import auth from './routes/auth.js';
import products from './routes/products.js';
import orders from './routes/orders.js';
const app = express();
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use(cookieParser());
app.get('/api/health', (_, res) => res.json({ ok: true }));
app.use('/api/auth', auth);
app.use('/api/products', products);
app.use('/api/orders', orders);
app.use((err, req, res, next) => { console.error(err); res.status(500).json({ message: err.message || 'Server error' }); });
connectDB().then(() => app.listen(process.env.PORT || 5000, () => console.log('API on port ' + (process.env.PORT || 5000))))
  .catch((e) => { console.error('DB connection failed:', e.message); process.exit(1); });
