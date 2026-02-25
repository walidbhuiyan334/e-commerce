const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    // কোন সেলার প্রোডাক্টটি আপলোড করেছে তার ID
    sellerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    stock: {
        type: Number,
        required: true,
        default: 1
    },
    // প্রোডাক্টের ছবির লিংক (আপাতত URL হিসেবে রাখছি)
    image: {
        type: String,
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);