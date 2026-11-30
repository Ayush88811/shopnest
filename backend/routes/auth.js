import { Router } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';
const r = Router();
const send = (res, user, code = 200) => {
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.cookie('token', token, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', maxAge: 7 * 864e5 });
  res.status(code).json({ _id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin });
};
r.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password || password.length < 6)
    return res.status(400).json({ message: 'Name, email and a 6+ char password are required' });
  if (await User.findOne({ email: email.toLowerCase() })) return res.status(400).json({ message: 'Email already registered' });
  send(res, await User.create({ name, email, password }), 201);
});
r.post('/login', async (req, res) => {
  const user = await User.findOne({ email: (req.body.email || '').toLowerCase() });
  if (!user || !(await user.matchPassword(req.body.password || ''))) return res.status(401).json({ message: 'Invalid email or password' });
  send(res, user);
});
r.post('/logout', (req, res) => { res.clearCookie('token'); res.json({ message: 'Logged out' }); });
r.get('/me', protect, (req, res) => res.json(req.user));
export default r;
