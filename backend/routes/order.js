const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// ==========================================
// 1. নতুন অর্ডার প্লেস করার API (POST Request)
// ==========================================
router.post('/place', async (req, res) => {
    try {
        const { userId, items, totalAmount, shippingAddress, paymentMethod } = req.body;

        // বেসিক ভ্যালিডেশন
        if (!userId || !items || items.length === 0) {
            return res.status(400).json({ message: "Invalid order data. Missing userId or items." });
        }

        const newOrder = new Order({
            user: userId,
            items: items.map(item => ({
                productId: item.productId,
                name: item.name,
                qty: item.qty || item.quantity, // ফ্রন্টএন্ড থেকে আসা quantity বা qty দুইটাই হ্যান্ডেল করবে
                price: item.price,
                image: item.image
            })),
            totalAmount,
            shippingAddress,
            paymentMethod: paymentMethod || 'Cash on Delivery',
            status: 'Pending' // ডিফল্ট স্ট্যাটাস হিসেবে সেভ হবে
        });

        const savedOrder = await newOrder.save();
        res.status(201).json({ 
            success: true, 
            message: "Order placed successfully! 🎉", 
            order: savedOrder 
        });

    } catch (error) {
        console.error("Order Creation Error:", error);
        res.status(500).json({ 
            success: false, 
            message: "Failed to place order", 
            error: error.message 
        });
    }
});

// ==========================================
// 2. ইউজারের সব অর্ডার দেখার API (GET Request)
// ==========================================
router.get('/user/:userId', async (req, res) => {
    try {
        const { userId } = req.params;
        
        // MongoDB থেকে ইউজারের আইডি অনুযায়ী সব অর্ডার খোঁজা হচ্ছে
        // .populate('user', 'name email') যোগ করলে ইউজারের নাম-ইমেইলও একসাথে পাওয়া যাবে (যদি প্রয়োজন হয়)
        const orders = await Order.find({ user: userId }).sort({ createdAt: -1 });
        
        if (!orders) {
            return res.status(404).json({ message: "No orders found for this user." });
        }
        
        res.status(200).json(orders);
    } catch (error) {
        console.error("Fetch Orders Error:", error);
        res.status(500).json({ message: "Failed to fetch orders" });
    }
});

module.exports = router;