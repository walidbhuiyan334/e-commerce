const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true }, // unique মানে একই ইমেইল দুইবার ব্যবহার করা যাবে না
    password: { type: String, required: true },
    role: { type: String, default: 'user' }, // ইউজার সাধারণ নাকি এডমিন, সেটা বোঝার জন্য
}, { timestamps: true }); // ডাটা কখন তৈরি হলো তার সময় অটোমেটিক সেভ হবে

module.exports = mongoose.model('User', userSchema);