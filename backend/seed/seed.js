import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Product from '../models/Product.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ecommerce_app';

const run = async () => {
  await mongoose.connect(MONGO_URI);
  await User.deleteMany();
  await Product.deleteMany();

  await User.create({
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin'
  });

  await Product.insertMany([
    {
      name: 'Wireless Headphones',
      description: 'Bluetooth over-ear headphones with noise cancellation.',
      price: 2999,
      stock: 15,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600'
    },
    {
      name: 'Smart Watch',
      description: 'Fitness tracking smartwatch with heart-rate monitoring.',
      price: 4599,
      stock: 10,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600'
    },
    {
      name: 'Casual Backpack',
      description: 'Water-resistant backpack suitable for college and travel.',
      price: 1499,
      stock: 20,
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600'
    }
  ]);

  console.log('Seed data inserted');
  process.exit();
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
