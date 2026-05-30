const mongoose = require("mongoose");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

const Product = require("./models/Product");

dotenv.config();

connectDB();

const products = [
  {
    name: "Hydrating Sunscreen",
    image: "../assets/images/sunscreen.jpg",
    description: "SPF 50 hydrating sunscreen",
    price: 399,
    category: "Skincare",
    stock: 10,
  },

  {
    name: "Vitamin C Serum",
    image: "../assets/images/vitamin_c_serum.jpg",
    description: "Brightening Vitamin C serum",
    price: 599,
    category: "Skincare",
    stock: 10,
  },

  {
    name: "Glossy Lip Tint",
    image:
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa",
    description: "Long lasting lip tint",
    price: 299,
    category: "Makeup",
    stock: 10,
  },

  {
    name: "SPF 50 Sunscreen",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348",
    description: "Daily protection sunscreen",
    price: 399,
    category: "Skincare",
    stock: 10,
  },
];

const importData = async () => {
  try {
    await Product.deleteMany();

    await Product.insertMany(products);

    console.log("Products Added");

    process.exit();
  } catch (error) {
    console.log(error);

    process.exit(1);
  }
};

importData();