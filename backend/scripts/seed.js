const dotenv = require('dotenv');
const path = require('path');
dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Category = require('../models/Category');
const Subcategory = require('../models/Subcategory');

const DEFAULT_CATEGORIES = [
  {
    name: 'Clothes',
    description: 'Clean, wearable clothing for men, women, and children',
    subcategories: ['Men Clothing', 'Women Clothing', 'Kids Clothing', 'Winter Wear', 'Sarees & Ethnic']
  },
  {
    name: 'Footwear',
    description: 'Clean, usable pairs of shoes, sandals, and slippers',
    subcategories: ['Men Footwear', 'Women Footwear', 'Kids Footwear', 'School Shoes']
  },
  {
    name: 'Books & Stationery',
    description: 'Textbooks, storybooks, notebooks, and study materials',
    subcategories: ['School Textbooks', 'Story & Reference Books', 'Notebooks & Stationery']
  },
  {
    name: 'Toys & Games',
    description: 'Clean, safe toys, board games, and sports equipment',
    subcategories: ['Soft Toys', 'Educational Toys', 'Board Games', 'Sports Items']
  },
  {
    name: 'Household Items',
    description: 'Usable kitchenware, bedding, bags, and small home essentials',
    subcategories: ['Bedsheets & Blankets', 'Kitchen Utensils', 'School Bags & Luggage', 'Home Essentials']
  }
];

const seedDatabase = async () => {
  await connectDB();

  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@daanmanch.local').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@DaanManch123';
  const adminName = process.env.ADMIN_NAME || 'Platform Administrator';
  const adminPhone = process.env.ADMIN_PHONE || '9876543210';

  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    admin = await User.create({
      fullName: adminName,
      email: adminEmail,
      phone: adminPhone,
      password: adminPassword,
      role: 'admin',
      accountStatus: 'active'
    });
    console.log(`Admin account created: ${adminEmail}`);
  } else {
    console.log(`Admin account already exists: ${adminEmail}`);
  }

  for (const catData of DEFAULT_CATEGORIES) {
    let category = await Category.findOne({ name: catData.name });
    if (!category) {
      category = await Category.create({
        name: catData.name,
        description: catData.description,
        isActive: true
      });
      console.log(`Created category: ${category.name}`);
    }

    for (const subName of catData.subcategories) {
      const existingSub = await Subcategory.findOne({ category: category._id, name: subName });
      if (!existingSub) {
        await Subcategory.create({
          category: category._id,
          name: subName,
          isActive: true
        });
      }
    }
  }

  console.log('Seed completed successfully.');
  await mongoose.disconnect();
};

seedDatabase().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
