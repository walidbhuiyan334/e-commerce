const Order = require('../models/Order');
const { sendOrderInvoice } = require('../utils/orderEmail'); // ইমেল সার্ভিসটি ইমপোর্ট করুন

// ১. নতুন অর্ডার তৈরি করার ফাংশন
exports.placeOrder = async (req, res) => {
    try {
        // ফ্রন্টএন্ড থেকে 'email' ও রিসিভ করতে হবে ইমেইল পাঠানোর জন্য
        const { userId, email, items, totalAmount, shippingAddress, paymentMethod } = req.body;

        // ভ্যালিডেশন চেক
        if (!userId) return res.status(400).json({ message: "User ID missing!" });
        if (!items || items.length === 0) return res.status(400).json({ message: "Cart is empty!" });

        const newOrder = new Order({
            user: userId,
            items: items,
            totalAmount: totalAmount,
            shippingAddress: {
                fullName: shippingAddress.fullName,
                phone: shippingAddress.phone,
                address: shippingAddress.address,
                city: shippingAddress.city,
                postalCode: shippingAddress.postalCode
            },
            paymentMethod: paymentMethod || 'Cash on Delivery',
            status: 'Pending'
        });

        const savedOrder = await newOrder.save();

        // ==========================================
        // Brevo ইমেইল পাঠানোর লজিক
        // ==========================================
        if (email || (req.user && req.user.email)) {
            const recipientEmail = email || req.user.email;
            
            // ইমেইল পাঠানোকে আমরা 'await' করব না যাতে ইউজার দ্রুত রেসপন্স পায়
            sendOrderInvoice(savedOrder, recipientEmail)
                .then(() => console.log(`Invoice sent to: ${recipientEmail}`))
                .catch(err => console.error("Invoice Email Error:", err));
        }
        // ==========================================

        res.status(201).json({ 
            success: true, 
            message: "Order placed and confirmation email sent!", 
            order: savedOrder 
        });

    } catch (error) {
        console.error("Backend Error (Place Order):", error);
        res.status(500).json({ success: false, message: "Server Error", error: error.message });
    }
};

// ২. নির্দিষ্ট ইউজারের সব অর্ডার খুঁজে বের করার ফাংশন
exports.getUserOrders = async (req, res) => {
    try {
        const { userId } = req.params;

        if (!userId) {
            return res.status(400).json({ message: "User ID is required to fetch orders." });
        }

        const orders = await Order.find({ user: userId }).sort({ createdAt: -1 });

        res.status(200).json(orders);
    } catch (error) {
        console.error("Backend Error (Get User Orders):", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
};