const mongoose = require("mongoose");
require("dotenv").config({ path: ".env" });

// Import models
const categoryModel = require("./backend/models/categoryModel");
const productModel = require("./backend/models/productModel");
const userModel = require("./backend/models/userModel");

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB for seeding");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
};

// Sample categories
const categories = [
  {
    categoryName: "Fruits",
    categoryImage: "https://via.placeholder.com/200x200?text=Fruits"
  },
  {
    categoryName: "Vegetables",
    categoryImage: "https://via.placeholder.com/200x200?text=Vegetables"
  },
  {
    categoryName: "Dairy",
    categoryImage: "https://via.placeholder.com/200x200?text=Dairy"
  },
  {
    categoryName: "Grains",
    categoryImage: "https://via.placeholder.com/200x200?text=Grains"
  }
];

// Sample products
const products = [
  {
    name: "Fresh Apples",
    rate: 120,
    stocks: 50,
    kilogramOption: [0.5, 1, 2],
    url: "https://via.placeholder.com/300x300?text=Apples",
    public_id: "sample_apples_id"
  },
  {
    name: "Organic Bananas",
    rate: 80,
    stocks: 30,
    kilogramOption: [0.5, 1, 2],
    url: "https://via.placeholder.com/300x300?text=Bananas",
    public_id: "sample_bananas_id"
  },
  {
    name: "Fresh Carrots",
    rate: 60,
    stocks: 40,
    kilogramOption: [0.5, 1, 2],
    url: "https://via.placeholder.com/300x300?text=Carrots",
    public_id: "sample_carrots_id"
  },
  {
    name: "Milk",
    rate: 50,
    stocks: 25,
    kilogramOption: [1, 2],
    url: "https://via.placeholder.com/300x300?text=Milk",
    public_id: "sample_milk_id"
  }
];

// Seed function
const seedDatabase = async () => {
  try {
    await connectDB();
    
    // Clear existing data
    await categoryModel.deleteMany({});
    await productModel.deleteMany({});
    console.log("Cleared existing data");
    
    // Insert categories
    const insertedCategories = await categoryModel.insertMany(categories);
    console.log(`Inserted ${insertedCategories.length} categories`);
    
    // Insert products with category references
    const productsWithCategories = products.map((product, index) => ({
      ...product,
      category: insertedCategories[index % insertedCategories.length]._id
    }));
    
    const insertedProducts = await productModel.insertMany(productsWithCategories);
    console.log(`Inserted ${insertedProducts.length} products`);
    
    console.log("Database seeded successfully!");
    process.exit(0);
    
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

// Run the seed function
seedDatabase();
