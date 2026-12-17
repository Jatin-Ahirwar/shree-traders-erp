require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const connectDB = require("../config/db");

const User = require("../models/User");
const Customer = require("../models/Customer");
const Product = require("../models/Product");
const StockMovement = require("../models/StockMovement");

const seedData = async () => {
  try {
    await connectDB();

    // 1. Create users
    let admin = await User.findOne({ email: "admin@shreetraders.com" });

    if (!admin) {
      admin = await User.create({
        name: "Admin",
        email: "admin@shreetraders.com",
        password: await bcrypt.hash("Admin@123", 10),
        role: "Admin",
      });
    }

    let salesUser = await User.findOne({
      email: "sales@shreetraders.com",
    });

    if (!salesUser) {
      salesUser = await User.create({
        name: "Sales User",
        email: "sales@shreetraders.com",
        password: await bcrypt.hash("Sales@123", 10),
        role: "Sales User",
      });
    }

    // 2. Create customers
    const customers = [
      {
        name: "ABC Retailers",
        phone: "9876543210",
        email: "abc@gmail.com",
        billingAddress: "MP Nagar, Bhopal",
        state: "Madhya Pradesh",
        gstin: "23ABCDE1234F1Z5",
      },
      {
        name: "Sharma Traders",
        phone: "9876543211",
        email: "sharma@gmail.com",
        billingAddress: "Indore, MP",
        state: "Madhya Pradesh",
        gstin: "23BCDEF1234G1Z6",
      },
      {
        name: "Delhi Wholesale",
        phone: "9876543212",
        email: "delhi@gmail.com",
        billingAddress: "Karol Bagh, Delhi",
        state: "Delhi",
        gstin: "07CDEFG1234H1Z7",
      },
      {
        name: "Mumbai Stores",
        phone: "9876543213",
        email: "mumbai@gmail.com",
        billingAddress: "Andheri, Mumbai",
        state: "Maharashtra",
        gstin: "27DEFGH1234J1Z8",
      },
      {
        name: "Gujarat Distributors",
        phone: "9876543214",
        email: "gujarat@gmail.com",
        billingAddress: "Ahmedabad, Gujarat",
        state: "Gujarat",
        gstin: "24EFGHI1234K1Z9",
      },
    ];

    for (const customer of customers) {
      await Customer.updateOne(
        { email: customer.email },
        { $setOnInsert: customer },
        { upsert: true, runValidators: true },
      );
    }

    // 3. Create products
    const products = [
      {
        sku: "PRD001",
        name: "Rice",
        unit: "Kg",
        sellingPrice: 60,
        gstRate: 5,
        openingStock: 500,
        reorderLevel: 50,
      },
      {
        sku: "PRD002",
        name: "Wheat",
        unit: "Kg",
        sellingPrice: 40,
        gstRate: 5,
        openingStock: 400,
        reorderLevel: 50,
      },
      {
        sku: "PRD003",
        name: "Sugar",
        unit: "Kg",
        sellingPrice: 45,
        gstRate: 5,
        openingStock: 300,
        reorderLevel: 40,
      },
      {
        sku: "PRD004",
        name: "Cooking Oil",
        unit: "Box",
        sellingPrice: 1500,
        gstRate: 5,
        openingStock: 100,
        reorderLevel: 15,
      },
      {
        sku: "PRD005",
        name: "Tea",
        unit: "Box",
        sellingPrice: 250,
        gstRate: 5,
        openingStock: 150,
        reorderLevel: 20,
      },
      {
        sku: "PRD006",
        name: "Biscuits",
        unit: "Box",
        sellingPrice: 120,
        gstRate: 18,
        openingStock: 200,
        reorderLevel: 30,
      },
      {
        sku: "PRD007",
        name: "Soap",
        unit: "Pcs",
        sellingPrice: 35,
        gstRate: 18,
        openingStock: 300,
        reorderLevel: 50,
      },
      {
        sku: "PRD008",
        name: "Detergent",
        unit: "Kg",
        sellingPrice: 90,
        gstRate: 18,
        openingStock: 100,
        reorderLevel: 20,
      },
      {
        sku: "PRD009",
        name: "Toothpaste",
        unit: "Pcs",
        sellingPrice: 85,
        gstRate: 18,
        openingStock: 120,
        reorderLevel: 25,
      },
      {
        sku: "PRD010",
        name: "Chocolate",
        unit: "Box",
        sellingPrice: 300,
        gstRate: 28,
        openingStock: 80,
        reorderLevel: 10,
      },
    ];

    for (const productData of products) {
      const existingProduct = await Product.findOne({
        sku: productData.sku,
      });

      if (!existingProduct) {
        const product = await Product.create({
          ...productData,
          currentStock: productData.openingStock,
        });

        await StockMovement.create({
          product: product._id,
          type: "Opening",
          quantityIn: productData.openingStock,
          quantityOut: 0,
          balanceAfter: productData.openingStock,
          user: admin._id,
        });
      }
    }

    console.log("Seed data created successfully!");
    console.log("Admin: admin@shreetraders.com");
    console.log("Sales: sales@shreetraders.com");

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Seed Error:", error);
    await mongoose.disconnect();
    process.exit(1);
  }
};

seedData();
