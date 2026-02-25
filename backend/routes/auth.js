const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer'); 
const User = require('../models/User');
const Otp = require('../models/Otp'); 

// ==========================================
// 1. Send OTP (ইমেইলে কোড পাঠানোর API)
// ==========================================
router.post('/send-otp', async (req, res) => {
    try {
        const { email } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists with this email." });
        }

        const otpCode = Math.floor(100000 + Math.random() * 900000).toString();

        await Otp.findOneAndDelete({ email }); 
        const newOtp = new Otp({ email, otp: otpCode });
        await newOtp.save();

        const transporter = nodemailer.createTransport({
            host: 'smtp-relay.brevo.com',
            port: 587,
            secure: false, 
            auth: {
                user: process.env.BREVO_SMTP_USER,
                pass: process.env.BREVO_SMTP_KEY
            }
        });

        const mailOptions = {
            from: `"eShop Official" <${process.env.SENDER_EMAIL}>`,
            to: email,
            subject: 'eShop - Email Verification Code',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
                    <h2 style="color: #FF6A00; text-align: center;">eShop Verification</h2>
                    <p style="color: #555; font-size: 16px;">Hello,</p>
                    <p style="color: #555; font-size: 16px;">Your email verification code is:</p>
                    <div style="background-color: #f4f4f4; padding: 15px; text-align: center; border-radius: 8px; margin: 20px 0;">
                        <b style="color: #E5430B; font-size: 28px; letter-spacing: 5px;">${otpCode}</b>
                    </div>
                    <p style="color: #999; font-size: 14px; text-align: center;">This code will expire in 5 minutes.</p>
                </div>
            `
        };

        await transporter.sendMail(mailOptions);
        res.status(200).json({ message: "OTP sent successfully!" });

    } catch (error) {
        console.error("OTP Send Error:", error);
        res.status(500).json({ message: "Error sending OTP" });
    }
});

// ==========================================
// 2. Verify OTP (ইমেইলের কোড মেলানোর API)
// ==========================================
router.post('/verify-otp', async (req, res) => {
    try {
        const { email, otp } = req.body;

        const record = await Otp.findOne({ email, otp });
        if (!record) {
            return res.status(400).json({ message: "Invalid or expired OTP!" });
        }

        await Otp.findOneAndDelete({ email });
        res.status(200).json({ message: "Email verified successfully!" });

    } catch (error) {
        res.status(500).json({ message: "Error verifying OTP" });
    }
});

// ==========================================
// 3. Register User (ইউজার সেভ করার API)
// ==========================================
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, role } = req.body; 

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({ 
            name, 
            email, 
            password: hashedPassword,
            role: role || 'buyer' 
        });

        await newUser.save();
        res.status(201).json({ message: "User registered successfully" });

    } catch (error) {
        res.status(500).json({ message: "Server error during registration" });
    }
});

// ==========================================
// 4. Normal Login User (লগইন API - লাইফটাইম টোকেন)
// ==========================================
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        // 🚀 টোকেনের মেয়াদ ১০ বছর (3650 দিন) করে দেওয়া হলো 🚀
        const token = jwt.sign(
            { id: user._id, role: user.role }, 
            process.env.JWT_SECRET, 
            { expiresIn: '3650d' }
        );

        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        res.status(500).json({ message: "Server error during login" });
    }
});

// ==========================================
// 5. 🚀 NEW: Google Login API 🚀
// ==========================================
router.post('/google', async (req, res) => {
    try {
        const { name, email, role } = req.body;

        // চেক করছি এই জিমেইল দিয়ে আগে কোনো একাউন্ট খোলা আছে কিনা
        let user = await User.findOne({ email });

        // যদি ইউজার আগে থেকে না থাকে, তাহলে নতুন করে ডাটাবেসে সেভ করব
        if (!user) {
            // গুগলের ক্ষেত্রে পাসওয়ার্ড লাগে না, তাই একটি র্যান্ডম ডামি পাসওয়ার্ড দিয়ে দিচ্ছি
            const salt = await bcrypt.genSalt(10);
            const randomPassword = Math.random().toString(36).slice(-8) + "A1@";
            const hashedPassword = await bcrypt.hash(randomPassword, salt);

            user = new User({
                name,
                email,
                password: hashedPassword,
                role: role || 'buyer'
            });
            await user.save();
        }

        // 🚀 গুগলের ক্ষেত্রেও টোকেনের মেয়াদ ১০ বছর (3650 দিন) করে দেওয়া হলো 🚀
        const token = jwt.sign(
            { id: user._id, role: user.role }, 
            process.env.JWT_SECRET, 
            { expiresIn: '3650d' } 
        );

        res.status(200).json({
            message: "Google login successful",
            token,
            user: { 
                id: user._id, 
                name: user.name, 
                email: user.email, 
                role: user.role 
            }
        });

    } catch (error) {
        console.error("Google login error:", error);
        res.status(500).json({ message: "Server error during Google login" });
    }
});

module.exports = router;