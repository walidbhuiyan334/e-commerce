import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { clearCart } from '../redux/cartSlice';
import { FaBox, FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCity, FaCreditCard, FaTruck } from 'react-icons/fa';

const Checkout = () => {
    const cart = useSelector((state) => state.cart);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    // ১. ইউজার ডাটা এবং আইডি নিশ্চিত করা
    const userString = localStorage.getItem('user');
    const user = userString ? JSON.parse(userString) : null;

    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        address: '',
        city: '',
        phone: '',
        postalCode: '' 
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePlaceOrder = async (e) => {
        e.preventDefault();

        // ভ্যালিডেশন
        if (!user) {
            toast.error("Please login first!");
            return navigate('/login');
        }

        if (cart.products.length === 0) {
            toast.error("Your cart is empty!");
            return navigate('/');
        }

        // ২. অর্ডার আইটেম প্রিপেয়ার করা (ID চেকসহ)
        const orderItems = cart.products.map(item => {
            // আইডি খুজে বের করা: আপনার ডাটাতে _id অথবা id থাকতে পারে
            const pId = item._id || item.id || item.productId;
            
            return {
                productId: pId, 
                name: item.name,
                qty: item.quantity || item.qty, // quantity বা qty যাই হোক
                price: item.price,
                image: item.image 
            };
        });

        // ৩. ফাইনাল ডাটা অবজেক্ট
        const orderData = {
            userId: user._id || user.id, // ব্যাকএন্ডে এটি 'user' হিসেবে সেভ হবে কন্ট্রোলার অনুযায়ী
            items: orderItems,
            totalAmount: cart.totalPrice,
            paymentMethod: 'Cash on Delivery',
            shippingAddress: {
                fullName: formData.name,
                address: formData.address,
                city: formData.city,
                phone: formData.phone,
                postalCode: formData.postalCode
            }
        };

        // ৪. ডিবাগিং এর জন্য কনসোলে ডাটা দেখা
        console.log("Submitting Order:", orderData);

        // আইডি চেক (যদি আইডি মিসিং থাকে তবে রিকোয়েস্ট পাঠাবে না)
        const isIdMissing = orderItems.some(item => !item.productId);
        if (isIdMissing) {
            toast.error("Error: Some product IDs are missing in cart!");
            return;
        }

        try {
            setLoading(true); 
            const response = await fetch('http://localhost:5000/api/orders/place', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData),
            });

            const data = await response.json();

            if (response.ok) {
                toast.success("Order Placed Successfully! 🎉");
                dispatch(clearCart());
                navigate('/my-orders'); 
            } else {
                toast.error(data.message || "Failed to place order.");
                console.error("Backend Response Error:", data);
            }
        } catch (error) {
            console.error("Fetch error:", error);
            toast.error("Server connection failed! Is your backend running?");
        } finally {
            setLoading(false); 
        }
    };

    return (
        <div className="bg-[#f8fafc] min-h-screen py-10">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="mb-10 text-center md:text-left">
                    <h2 className="text-3xl font-black text-slate-800 flex items-center justify-center md:justify-start gap-3">
                        <FaTruck className="text-[#f57224]" /> Checkout
                    </h2>
                    <p className="text-slate-500 mt-2 font-medium">Complete your details to finish ordering.</p>
                </div>
                
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Form Section */}
                    <div className="w-full lg:w-2/3">
                        <form onSubmit={handlePlaceOrder} className="bg-white p-6 md:p-10 rounded-3xl shadow-sm border border-slate-100 space-y-6">
                            <h3 className="text-xl font-bold text-slate-800 border-b border-slate-50 pb-4 mb-6">
                                <span className="text-[#f57224]">01.</span> Shipping Details
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">Full Name *</label>
                                    <div className="relative group">
                                        <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#f57224]" />
                                        <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:border-[#f57224] focus:outline-none" placeholder="John Doe" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">Phone Number *</label>
                                    <div className="relative group">
                                        <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#f57224]" />
                                        <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:border-[#f57224] focus:outline-none" placeholder="017XXXXXXXX" />
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">City *</label>
                                    <div className="relative group">
                                        <FaCity className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#f57224]" />
                                        <input required type="text" name="city" value={formData.city} onChange={handleChange} className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:border-[#f57224] focus:outline-none" placeholder="Ex: Dhaka" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700">Postal Code *</label>
                                    <div className="relative group">
                                        <FaBox className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#f57224]" />
                                        <input required type="text" name="postalCode" value={formData.postalCode} onChange={handleChange} className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:border-[#f57224] focus:outline-none" placeholder="1200" />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700">Full Address *</label>
                                <div className="relative group">
                                    <FaMapMarkerAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#f57224]" />
                                    <input required type="text" name="address" value={formData.address} onChange={handleChange} className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:border-[#f57224] focus:outline-none" placeholder="House/Road/Area" />
                                </div>
                            </div>

                            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex gap-4">
                                <FaCreditCard className="text-[#f57224] text-xl mt-1" />
                                <div>
                                    <h4 className="font-bold text-slate-800">Cash on Delivery</h4>
                                    <p className="text-xs text-slate-500">Pay when you receive the product.</p>
                                </div>
                            </div>

                            <button 
                                type="submit" 
                                disabled={loading}
                                className="w-full bg-[#212121] text-white py-4 rounded-2xl font-black hover:bg-[#f57224] transition-all flex justify-center items-center gap-3 uppercase disabled:bg-slate-400"
                            >
                                {loading ? "Processing..." : "Confirm My Order"}
                            </button>
                        </form>
                    </div>

                    {/* Summary Section */}
                    <div className="w-full lg:w-1/3">
                        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 sticky top-24">
                            <h3 className="text-lg font-black mb-6 text-slate-800 flex items-center gap-2 border-b pb-4">
                                <FaBox className="text-[#f57224]" /> Summary
                            </h3>
                            <div className="space-y-4 mb-6">
                                {cart.products.map((item, index) => (
                                    <div key={index} className="flex justify-between items-center gap-4">
                                        <div className="flex items-center gap-3 truncate">
                                            <img src={item.image} alt="" className="w-12 h-12 rounded-lg object-contain border" />
                                            <div className="truncate">
                                                <p className="text-sm font-bold truncate">{item.name}</p>
                                                <p className="text-xs text-slate-400 font-bold">Qty: {item.quantity}</p>
                                            </div>
                                        </div>
                                        <span className="font-bold text-slate-700 text-sm">৳{item.totalPrice}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="pt-4 border-t space-y-3">
                                <div className="flex justify-between text-sm"><span className="text-slate-500">Subtotal</span><span className="font-bold">৳{cart.totalPrice}</span></div>
                                <div className="flex justify-between text-sm"><span className="text-slate-500">Delivery</span><span className="text-green-500 font-bold">FREE</span></div>
                                <div className="flex justify-between items-center bg-orange-50 p-3 rounded-xl">
                                    <span className="font-bold">Total</span>
                                    <span className="text-[#f57224] text-xl font-black">৳{cart.totalPrice}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;