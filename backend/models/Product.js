import mongoose from 'mongoose';
export default mongoose.model('Product', new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, default: '' },
  price: { type: Number, required: true, min: 0 },
  image: { type: String, default: '' },
  category: { type: String, default: 'General' },
  stock: { type: Number, default: 10, min: 0 },
}, { timestamps: true }));
