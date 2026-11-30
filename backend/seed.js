import 'dotenv/config';
import mongoose from 'mongoose';
import User from './models/User.js';
import Product from './models/Product.js';
import Order from './models/Order.js';
const u = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;
const products = [
  ['Wireless Headphones', 'Over-ear Bluetooth headphones with deep bass and 30-hour battery.', 2499, 'photo-1505740420928-5e560c06d30e', 'Electronics', 25],
  ['Smart Watch', 'Fitness tracking, heart-rate monitor and notifications on your wrist.', 3999, 'photo-1523275335684-37898b6baf30', 'Electronics', 18],
  ['Mechanical Keyboard', 'Compact RGB mechanical keyboard with tactile switches.', 3299, 'photo-1587829741301-dc798b83add3', 'Electronics', 15],
  ['Running Shoes', 'Lightweight breathable shoes built for daily runs.', 2799, 'photo-1542291026-7eec264c27ff', 'Fashion', 30],
  ['Classic Sunglasses', 'UV-protected polarized sunglasses with a timeless frame.', 899, 'photo-1572635196237-14b3f281503f', 'Fashion', 40],
  ['Leather Backpack', 'Water-resistant backpack with a padded 15-inch laptop sleeve.', 1999, 'photo-1553062407-98eeb64c6a62', 'Fashion', 22],
  ['Ceramic Coffee Mug Set', 'Set of 4 handcrafted ceramic mugs, microwave safe.', 799, 'photo-1514228742587-6b1558fcca3d', 'Home', 50],
  ['Table Lamp', 'Warm minimalist LED lamp with adjustable brightness.', 1199, 'photo-1507473885765-e6ed057f782c', 'Home', 20],
  ['Yoga Mat', 'Non-slip 6mm eco-friendly yoga mat with carry strap.', 699, 'photo-1601925260368-ae2f83cf8b7f', 'Sports', 45],
  ['Bluetooth Speaker', 'Portable waterproof speaker with 12 hours of playtime.', 1799, 'photo-1608043152269-423dbba4e7e1', 'Electronics', 28],
  ['Cotton Hoodie', 'Soft fleece-lined hoodie for everyday comfort.', 1299, 'photo-1556821840-3a63f95609a7', 'Fashion', 35],
  ['Stainless Water Bottle', 'Insulated 750ml bottle keeps drinks cold for 24 hours.', 599, 'photo-1602143407151-7111542de6e8', 'Sports', 60],
].map(([name, description, price, id, category, stock]) => ({ name, description, price, image: u(id), category, stock }));
await mongoose.connect(process.env.MONGO_URI);
await Promise.all([User.deleteMany(), Product.deleteMany(), Order.deleteMany()]);
await User.create({ name: 'Admin', email: 'admin@shopnest.com', password: 'admin123', isAdmin: true });
await User.create({ name: 'Demo User', email: 'user@shopnest.com', password: 'user123' });
await Product.insertMany(products);
console.log('Seeded. Admin: admin@shopnest.com / admin123  |  User: user@shopnest.com / user123');
process.exit(0);
