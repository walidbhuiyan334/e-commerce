const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    // কে অর্ডার করেছে (User এর ID)
    user: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },
    // কী কী প্রোডাক্ট অর্ডার করেছে
    items: [
        {
            productId: { type: String, required: true },
            name: { type: String, required: true },
            qty: { type: Number, required: true }, 
            price: { type: Number, required: true },
            image: { type: String, required: true } 
        }
    ],
    totalAmount: { type: Number, required: true },
    shippingAddress: {
        fullName: { type: String, required: true },
        phone: { type: String, required: true },
        address: { type: String, required: true },
        city: { type: String, required: true },
        postalCode: { type: String, required: true } 
    },
    paymentMethod: {
        type: String,
        default: 'Cash on Delivery'
    },
    status: { 
        type: String, 
        enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'], 
        default: 'Pending' 
    } 
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);