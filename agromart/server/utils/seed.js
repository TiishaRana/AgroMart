require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Product = require('../models/Product');
const Review = require('../models/Review');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/agromart';

// Sample image URLs (Unsplash free-to-use)
const cropImages = {
  tomatoes: 'https://images.unsplash.com/photo-1546470427-227c6e22af4b?w=400',
  wheat: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6962e5?w=400',
  rice: 'https://images.unsplash.com/photo-1536304993881-ff86e0c9c69c?w=400',
  mangoes: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=400',
  spinach: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400',
  potatoes: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400',
  onions: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400',
  carrots: 'https://images.unsplash.com/photo-1445282768818-728615cc910a?w=400',
  tractor: 'https://images.unsplash.com/photo-1620458684690-bd93a73f7ee7?w=400',
  irrigation: 'https://images.unsplash.com/photo-1500651230702-0e2d8a49d4e7?w=400',
};

const seed = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    await Review.deleteMany({});
    console.log('Cleared existing data.');

    // Create admin
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@agromart.com',
      password: 'admin123',
      role: 'admin',
      isActive: true,
    });

    // Create farmers
    const farmersData = [
      {
        name: 'Rajesh Kumar',
        email: 'rajesh@agromart.com',
        password: 'farmer123',
        role: 'farmer',
        phone: '+91 98765 43210',
        farmName: 'Green Valley Farm',
        farmDescription: 'Organic farming for over 20 years in the fertile plains of Punjab.',
        farmSize: '15 acres',
        location: { city: 'Amritsar', state: 'Punjab', pincode: '143001' },
        isVerified: true,
        verificationBadge: true,
        averageRating: 4.8,
        totalRatings: 45,
      },
      {
        name: 'Priya Sharma',
        email: 'priya@agromart.com',
        password: 'farmer123',
        role: 'farmer',
        phone: '+91 87654 32109',
        farmName: 'Sunrise Organic Farms',
        farmDescription: 'Specializing in tropical fruits and spices from Kerala.',
        farmSize: '8 acres',
        location: { city: 'Kochi', state: 'Kerala', pincode: '682001' },
        isVerified: true,
        verificationBadge: true,
        averageRating: 4.6,
        totalRatings: 32,
      },
      {
        name: 'Mohan Das',
        email: 'mohan@agromart.com',
        password: 'farmer123',
        role: 'farmer',
        phone: '+91 76543 21098',
        farmName: 'River Side Farm',
        farmDescription: 'Rice and pulses farmer from the fertile delta of West Bengal.',
        farmSize: '25 acres',
        location: { city: 'Kolkata', state: 'West Bengal', pincode: '700001' },
        isVerified: false,
        averageRating: 4.3,
        totalRatings: 18,
      },
    ];

    const farmers = await User.insertMany(farmersData);
    console.log(`Created ${farmers.length} farmers.`);

    // Create buyers
    const buyersData = [
      {
        name: 'Anita Singh',
        email: 'anita@example.com',
        password: 'buyer123',
        role: 'buyer',
        phone: '+91 65432 10987',
        location: { city: 'Delhi', state: 'Delhi', pincode: '110001' },
      },
      {
        name: 'Vikram Patel',
        email: 'vikram@example.com',
        password: 'buyer123',
        role: 'buyer',
        phone: '+91 54321 09876',
        location: { city: 'Mumbai', state: 'Maharashtra', pincode: '400001' },
      },
      {
        name: 'Deepa Nair',
        email: 'deepa@example.com',
        password: 'buyer123',
        role: 'buyer',
        phone: '+91 43210 98765',
        location: { city: 'Bangalore', state: 'Karnataka', pincode: '560001' },
      },
    ];

    const buyers = await User.insertMany(buyersData);
    console.log(`Created ${buyers.length} buyers.`);

    // Create products
    const productsData = [
      {
        farmer: farmers[0]._id,
        name: 'Organic Tomatoes',
        description: 'Farm-fresh organic tomatoes grown without pesticides. Rich in lycopene and vitamins.',
        category: 'vegetables',
        type: 'crop',
        images: [cropImages.tomatoes],
        price: 45,
        priceUnit: 'kg',
        quantity: 500,
        quantityUnit: 'kg',
        minimumOrder: 5,
        harvestDate: new Date('2026-07-20'),
        isOrganic: true,
        isFeatured: true,
        location: { city: 'Amritsar', state: 'Punjab' },
        averageRating: 4.7,
        totalRatings: 23,
        totalSales: 340,
        tags: ['organic', 'fresh', 'tomatoes', 'vegetables'],
      },
      {
        farmer: farmers[0]._id,
        name: 'Basmati Rice (Grade A)',
        description: 'Premium quality long-grain Basmati rice from Punjab. Aged for 2 years for perfect aroma.',
        category: 'grains',
        type: 'crop',
        images: [cropImages.rice],
        price: 80,
        priceUnit: 'kg',
        quantity: 2000,
        quantityUnit: 'kg',
        minimumOrder: 25,
        isOrganic: false,
        isFeatured: true,
        location: { city: 'Amritsar', state: 'Punjab' },
        averageRating: 4.9,
        totalRatings: 41,
        totalSales: 1200,
        tags: ['rice', 'basmati', 'grains'],
      },
      {
        farmer: farmers[1]._id,
        name: 'Alphonso Mangoes',
        description: 'The king of mangoes! Fresh Alphonso mangoes from Ratnagiri — sweet, fragrant, export quality.',
        category: 'fruits',
        type: 'crop',
        images: [cropImages.mangoes],
        price: 350,
        priceUnit: 'dozen',
        quantity: 200,
        quantityUnit: 'dozen',
        minimumOrder: 2,
        harvestDate: new Date('2026-06-01'),
        isOrganic: true,
        isFeatured: true,
        location: { city: 'Kochi', state: 'Kerala' },
        averageRating: 4.8,
        totalRatings: 29,
        totalSales: 156,
        tags: ['alphonso', 'mangoes', 'fruits', 'organic'],
      },
      {
        farmer: farmers[1]._id,
        name: 'Fresh Spinach',
        description: 'Tender baby spinach leaves, harvested daily. Perfect for salads, smoothies, and cooking.',
        category: 'vegetables',
        type: 'crop',
        images: [cropImages.spinach],
        price: 30,
        priceUnit: 'kg',
        quantity: 150,
        quantityUnit: 'kg',
        minimumOrder: 2,
        isOrganic: true,
        isFeatured: false,
        location: { city: 'Kochi', state: 'Kerala' },
        averageRating: 4.5,
        totalRatings: 12,
        totalSales: 87,
        tags: ['spinach', 'greens', 'organic', 'vegetables'],
      },
      {
        farmer: farmers[2]._id,
        name: 'Golden Potatoes',
        description: 'Fresh farm potatoes, perfect for all cooking purposes. Harvested from nutrient-rich delta soil.',
        category: 'vegetables',
        type: 'crop',
        images: [cropImages.potatoes],
        price: 25,
        priceUnit: 'kg',
        quantity: 3000,
        quantityUnit: 'kg',
        minimumOrder: 10,
        isOrganic: false,
        isFeatured: false,
        location: { city: 'Kolkata', state: 'West Bengal' },
        averageRating: 4.2,
        totalRatings: 15,
        totalSales: 892,
        tags: ['potatoes', 'vegetables'],
      },
      {
        farmer: farmers[2]._id,
        name: 'Red Onions',
        description: 'Premium quality red onions, perfect for cooking and export. Dried naturally in the sun.',
        category: 'vegetables',
        type: 'crop',
        images: [cropImages.onions],
        price: 35,
        priceUnit: 'kg',
        quantity: 1500,
        quantityUnit: 'kg',
        minimumOrder: 5,
        isOrganic: false,
        isFeatured: true,
        location: { city: 'Kolkata', state: 'West Bengal' },
        averageRating: 4.4,
        totalRatings: 20,
        totalSales: 643,
        tags: ['onions', 'vegetables'],
      },
      {
        farmer: farmers[0]._id,
        name: 'Mini Tractor (Rental)',
        description: '35HP mini tractor available for daily rental. Ideal for small and medium farms. Operator included.',
        category: 'equipment',
        type: 'equipment',
        images: [cropImages.tractor],
        price: 1500,
        priceUnit: 'day',
        quantity: 1,
        quantityUnit: 'piece',
        isOrganic: false,
        isRental: true,
        rentalPricePerDay: 1500,
        isFeatured: true,
        location: { city: 'Amritsar', state: 'Punjab' },
        averageRating: 4.6,
        totalRatings: 8,
        totalSales: 45,
        tags: ['tractor', 'equipment', 'rental'],
      },
      {
        farmer: farmers[2]._id,
        name: 'Drip Irrigation System',
        description: 'Complete drip irrigation setup for 1 acre. Energy efficient, saves 60% water. Installation support available.',
        category: 'equipment',
        type: 'equipment',
        images: [cropImages.irrigation],
        price: 25000,
        priceUnit: 'piece',
        quantity: 5,
        quantityUnit: 'piece',
        isOrganic: false,
        isRental: false,
        isFeatured: false,
        location: { city: 'Kolkata', state: 'West Bengal' },
        averageRating: 4.7,
        totalRatings: 6,
        totalSales: 12,
        tags: ['irrigation', 'equipment', 'drip'],
      },
    ];

    const products = await Product.insertMany(productsData);
    console.log(`Created ${products.length} products.`);

    // Create reviews
    const reviewsData = [
      {
        reviewer: buyers[0]._id,
        product: products[0]._id,
        rating: 5,
        title: 'Excellent quality!',
        comment: 'The tomatoes were incredibly fresh and organic. Will definitely order again!',
        isVerifiedPurchase: true,
      },
      {
        reviewer: buyers[1]._id,
        product: products[1]._id,
        rating: 5,
        title: 'Best Basmati I have ever had',
        comment: 'The aroma and quality is unmatched. Truly premium basmati rice from Punjab.',
        isVerifiedPurchase: true,
      },
      {
        reviewer: buyers[2]._id,
        product: products[2]._id,
        rating: 5,
        title: 'Authentic Alphonso!',
        comment: 'Pure Alphonso mangoes. The taste brought back childhood memories. Packaging was great too.',
        isVerifiedPurchase: true,
      },
      {
        reviewer: buyers[0]._id,
        targetUser: farmers[0]._id,
        rating: 5,
        title: 'Very reliable farmer',
        comment: 'Rajesh is very professional and always delivers on time. Highly recommended!',
      },
      {
        reviewer: buyers[1]._id,
        targetUser: farmers[1]._id,
        rating: 4,
        title: 'Good experience',
        comment: 'Priya is a great farmer. Products are fresh and communication is excellent.',
      },
    ];

    await Review.insertMany(reviewsData);
    console.log(`Created ${reviewsData.length} reviews.`);

    console.log('\n=============================');
    console.log('   SEED COMPLETED SUCCESSFULLY');
    console.log('=============================');
    console.log('\nTest Credentials:');
    console.log('Admin:   admin@agromart.com  / admin123');
    console.log('Farmer:  rajesh@agromart.com / farmer123');
    console.log('Farmer:  priya@agromart.com  / farmer123');
    console.log('Buyer:   anita@example.com   / buyer123');
    console.log('Buyer:   vikram@example.com  / buyer123');
    console.log('=============================\n');

    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
};

seed();
