const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// ==========================================
// 1. Add New Product (সেলার ড্যাশবোর্ড থেকে কল হবে)
// ==========================================
router.post('/add', async (req, res) => {
    try {
        const { sellerId, name, description, price, category, stock, image } = req.body;

        const newProduct = new Product({
            sellerId,
            name,
            description,
            price,
            category,
            stock,
            image
        });

        const savedProduct = await newProduct.save();
        res.status(201).json({ message: "Product added successfully! 🎉", product: savedProduct });

    } catch (error) {
        console.error("Product Add Error:", error);
        res.status(500).json({ message: "Failed to add product" });
    }
});

// ==========================================
// 2. Get Seller's Products (সেলার তার নিজের প্রোডাক্ট দেখবে)
// ==========================================
router.get('/seller/:sellerId', async (req, res) => {
    try {
        const { sellerId } = req.params;
        // শুধুমাত্র নির্দিষ্ট সেলারের প্রোডাক্টগুলো বের করা হচ্ছে (নতুনগুলো আগে দেখাবে)
        const products = await Product.find({ sellerId }).sort({ createdAt: -1 });
        
        res.status(200).json(products);
    } catch (error) {
        console.error("Fetch Seller Products Error:", error);
        res.status(500).json({ message: "Failed to fetch products" });
    }
});

// ==========================================
// 3. Get All Products (বায়ারদের জন্য হোমপেজ/শপ পেজে দেখানোর API)
// ==========================================
router.get('/all', async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch all products" });
    }
});

// ==========================================
// 4. 🚀 NEW: Get Single Product (Product Details পেজে দেখানোর জন্য)
// ==========================================
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: "Product not found!" });
        }
        res.status(200).json(product);
    } catch (error) {
        console.error("Fetch Single Product Error:", error);
        res.status(500).json({ message: "Failed to fetch product details" });
    }
});

// ==========================================
// 5. Delete Product (সেলার তার প্রোডাক্ট ডিলিট করবে)
// ==========================================
router.delete('/delete/:id', async (req, res) => {
    try {
        const productId = req.params.id;
        
        const deletedProduct = await Product.findByIdAndDelete(productId);
        
        if (!deletedProduct) {
            return res.status(404).json({ message: "Product not found!" });
        }
        
        res.status(200).json({ message: "Product deleted successfully!" });
    } catch (error) {
        console.error("Delete Product Error:", error);
        res.status(500).json({ message: "Failed to delete product" });
    }
});

// ==========================================
// 6. Edit Product (সেলার তার প্রোডাক্ট আপডেট করবে)
// ==========================================
router.put('/edit/:id', async (req, res) => {
    try {
        const productId = req.params.id;
        const updatedData = req.body;

        const updatedProduct = await Product.findByIdAndUpdate(
            productId,
            updatedData,
            { new: true } // আপডেট হওয়ার পর নতুন ডাটা রিটার্ন করবে
        );

        if (!updatedProduct) {
            return res.status(404).json({ message: "Product not found!" });
        }

        res.status(200).json({ message: "Product updated successfully!", product: updatedProduct });
    } catch (error) {
        console.error("Edit Product Error:", error);
        res.status(500).json({ message: "Failed to update product" });
    }
});

module.exports = router;