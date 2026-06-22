import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    stock: { type: Number, required: true, default: 0 },
    category: { type: String, default: 'General' },
    image: {
      type: String,
      default: 'https://via.placeholder.com/300x200?text=Product'
    }
  },
  { timestamps: true }
);

export default mongoose.model('Product', productSchema);
