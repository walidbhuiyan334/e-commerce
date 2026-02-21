const express = require('express');
const router = express.Router();
const Product = require('../models/Product'); 

// Get All Products (GET)
router.get('/all', async (req, res) => {
    try {
        const products = await Product.find(); 
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: "Error fetching products" });
    }
});

// Create Product (POST)
router.post('/add', async (req, res) => {
    try {
        const newProduct = new Product(req.body);
        const savedProduct = await newProduct.save();
        res.status(200).json({ message: "Product added successfully!", product: savedProduct });
    } catch (error) {
        res.status(500).json({ message: "Error adding product", error });
    }
});

module.exports = router;