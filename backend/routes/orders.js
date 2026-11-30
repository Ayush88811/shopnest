import { Router } from 'express';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { protect, admin } from '../middleware/auth.js';
const r = Router();
r.post('/', protect, async (req, res) => {
  const { items, shippingAddress } = req.body;
  if (!items?.length) return res.status(400).json({ message: 'Cart is empty' });
  const a = shippingAddress || {};
  if (!a.fullName || !a.phone || !a.address || !a.city || !a.pincode) return res.status(400).json({ message: 'Complete shipping address required' });
  const orderItems = []; let total = 0;
  for (const it of items) {
    const p = await Product.findById(it.product);
    if (!p) return res.status(400).json({ message: 'A product no longer exists' });
    const qty = Math.max(1, Number(it.qty) || 1);
    if (p.stock < qty) return res.status(400).json({ message: `Only ${p.stock} left of ${p.name}` });
    orderItems.push({ product: p._id, name: p.name, image: p.image, price: p.price, qty });
    total += p.price * qty;
  }
  for (const it of orderItems) await Product.findByIdAndUpdate(it.product, { $inc: { stock: -it.qty } });
  const order = await Order.create({ user: req.user._id, items: orderItems, shippingAddress: a, totalPrice: total, paymentMethod: 'COD' });
  res.status(201).json(order);
});
r.get('/mine', protect, async (req, res) => res.json(await Order.find({ user: req.user._id }).sort('-createdAt')));
r.get('/', protect, admin, async (req, res) => res.json(await Order.find().populate('user', 'name email').sort('-createdAt')));
r.put('/:id/status', protect, admin, async (req, res) => {
  const o = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true });
  o ? res.json(o) : res.status(404).json({ message: 'Order not found' });
});
export default r;
