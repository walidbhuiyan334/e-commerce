const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose'); // <--- Mongoose ইম্পোর্ট

// কনফিগারেশন
dotenv.config();
const app = express();

// মিডলওয়্যার
app.use(express.json());
app.use(cors());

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
    connectDB(); // <--- এখানে ফাংশন কল করা হলো
    console.log(`Server is running on port ${PORT}`);
});