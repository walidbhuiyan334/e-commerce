const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

// রাউটগুলো ইম্পোর্ট করা হলো
const productRoutes = require('./routes/product');
const authRoutes = require('./routes/auth');
const orderRoutes = require('./routes/order');

// কনফিগারেশন
dotenv.config();
const app = express();

// মিডলওয়্যার
app.use(express.json());
app.use(cors());

// API রাউটস (Routes)
app.use('/api/products', productRoutes); // প্রোডাক্টের জন্য
app.use('/api/auth', authRoutes);        // লগইন ও রেজিস্টারের জন্য
app.use('/api/orders', orderRoutes);

// ডাটাবেস কানেকশন (MongoDB)
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected Successfully! ✅");
    } catch (error) {
        console.error("MongoDB Connection Failed ❌", error);
        process.exit(1); // কানেক্ট না হলে সার্ভার বন্ধ করে দাও
    }
};

// রুট রাউট (টেস্ট করার জন্য)
app.get('/', (req, res) => {
    res.send("Welcome to eShop Server! 🚀");
});

// সার্ভার রান করা (আগে ডাটাবেস কানেক্ট হবে, তারপর সার্ভার)
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    connectDB(); 
    console.log(`Server is running on port ${PORT}`);
});