import { Router } from 'express';
import Product from '../models/Product.js';
import { protect, admin } from '../middleware/auth.js';
const r = Router();
r.get('/', async (req, res) => {
  const { search, category } = req.query;
  const q = {};
  if (search) q.name = { $regex: String(search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  if (category && category !== 'All') q.category = category;
  res.json(await Product.find(q).sort('-createdAt'));
});
r.get('/categories', async (req, res) => res.json(await Product.distinct('category')));
r.get('/:id', async (req, res) => {
  try {
    const p = await Product.findById(req.params.id);
    p ? res.json(p) : res.status(404).json({ message: 'Product not found' });
  } catch { res.status(404).json({ message: 'Product not found' }); }
});
r.post('/', protect, admin, async (req, res) => res.status(201).json(await Product.create(req.body)));
r.put('/:id', protect, admin, async (req, res) =>
  res.json(await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })));
r.delete('/:id', protect, admin, async (req, res) => { await Product.findByIdAndDelete(req.params.id); res.json({ message: 'Deleted' }); });
export default r;
