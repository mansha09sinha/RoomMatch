import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import User from './models/User.js';
import Listing from './models/Listing.js';

dotenv.config();

const seedDB = async () => {
  await connectDB();
  
  await User.deleteMany();
  await Listing.deleteMany();

  const user1 = await User.create({
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password', 
    role: 'user',
    budget: 15000,
    location: 'Bangalore',
    lifestyle: { food: 'Veg', sleep: 'Early Bird', smoke: 'Non-Smoker' }
  });

  const user2 = await User.create({
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'password',
    role: 'user',
    budget: 12000,
    location: 'Bhopal',
    lifestyle: { food: 'Non-Veg', sleep: 'Night Owl', smoke: 'Any' }
  });

  const adminUser = await User.create({
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'password',
    role: 'admin',
    budget: 10000,
    location: 'Delhi',
    lifestyle: { food: 'Any', sleep: 'Any', smoke: 'Any' }
  });

  await Listing.create([
    {
      owner: user1._id,
      title: 'Spacious Room in HSR Layout',
      description: 'A beautiful room with attached bathroom.',
      rent: 14000,
      location: 'Bangalore',
      amenities: ['WiFi', 'AC', 'Washing Machine'],
      genderPreference: 'Male',
      type: 'Room',
      images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=600&auto=format&fit=crop']
    },
    {
      owner: user2._id,
      title: 'Cozy PG in MP Nagar, Bhopal',
      description: 'Fully furnished PG with 3-times meals included. Very close to all major coaching centers and colleges in MP Nagar.',
      rent: 8000,
      location: 'Bhopal',
      amenities: ['Food', 'WiFi', 'TV', 'Laundry'],
      genderPreference: 'Female',
      type: 'PG',
      images: ['https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=600&auto=format&fit=crop']
    },
    {
      owner: user2._id,
      title: 'Premium Boys PG in Indrapuri',
      description: 'Newly constructed PG in Indrapuri Bhopal. Air conditioned rooms with high-speed internet.',
      rent: 9500,
      location: 'Bhopal',
      amenities: ['AC', 'WiFi', 'Gym'],
      genderPreference: 'Male',
      type: 'PG',
      images: ['https://images.unsplash.com/photo-1502672260266-1c1e525044c7?q=80&w=600&auto=format&fit=crop']
    },
    {
      owner: adminUser._id,
      title: 'Affordable PG in South Delhi',
      description: 'Clean and safe PG for working professionals and students.',
      rent: 12000,
      location: 'Delhi',
      amenities: ['WiFi', 'Food', 'Housekeeping'],
      genderPreference: 'Any',
      type: 'PG',
      images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=600&auto=format&fit=crop']
    }
  ]);

  console.log('Database seeded with Bhopal PGs!');
  process.exit();
};

seedDB();
