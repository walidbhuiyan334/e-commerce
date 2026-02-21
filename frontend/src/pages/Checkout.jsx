import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { clearCart } from '../redux/cartSlice';

const Checkout = () => {
    const cart = useSelector((state) => state.cart);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        address: '',
        city: '',
        phone: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePlaceOrder = (e) => {
        e.preventDefault();

        if (cart.products.length === 0) {
            toast.error("Your cart is empty! Add products first.");
            navigate('/shop');
            return;
        }

        if (!formData.name || !formData.email || !formData.address || !formData.city || !formData.phone) {
            toast.error("Please fill in all the billing details!");
            return;
        }

        toast.success("Order Placed Successfully! 🎉");
        
        dispatch(clearCart());
        navigate('/');
    };

    return (
        <div className="container mx-auto py-12 px-4 min-h-[70vh]">
            <h2 className="text-3xl font-bold mb-8 text-gray-800">Checkout</h2>
            
            <div className="flex flex-col md:flex-row gap-8">
                <div className="w-full md:w-2/3 bg-white p-6 rounded-lg shadow-md border border-gray-100">
                    <h3 className="text-xl font-semibold mb-4 border-b pb-2">Billing Details</h3>
                    
                    <form onSubmit={handlePlaceOrder} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                <input 
                                    type="text" name="name" onChange={handleChange}
                                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                                    placeholder="John Doe" 
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                <input 
                                    type="email" name="email" onChange={handleChange}
                                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                                    placeholder="john@example.com" 
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                            <input 
                                type="text" name="phone" onChange={handleChange}
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                                placeholder="+880 1..." 
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Street Address</label>
                            <input 
                                type="text" name="address" onChange={handleChange}
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                                placeholder="123 Main Street" 
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                            <input 
                                type="text" name="city" onChange={handleChange}
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" 
                                placeholder="Dhaka" 
                            />
                        </div>

                        <button type="submit" className="w-full bg-primary text-white py-3 rounded font-bold hover:bg-orange-700 transition uppercase shadow-lg mt-6">
                            Place Order
                        </button>
                    </form>
                </div>

                <div className="w-full md:w-1/3">
                    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100 sticky top-24">
                        <h3 className="text-xl font-semibold mb-4 border-b pb-2">Order Summary</h3>
                        
                        <div className="space-y-3 mb-4">
                            {cart.products.map(item => (
                                <div key={item.id} className="flex justify-between text-sm text-gray-600">
                                    <span>{item.name} x {item.quantity}</span>
                                    <span>${item.totalPrice.toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                        
                        <hr className="my-4" />
                        
                        <div className="flex justify-between mb-2 text-gray-600">
                            <span>Subtotal</span>
                            <span>${cart.totalPrice.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between mb-4 text-gray-600">
                            <span>Shipping</span>
                            <span className="text-green-500 font-medium">Free</span>
                        </div>
                        
                        <hr className="my-4 border-gray-200" />
                        
                        <div className="flex justify-between text-lg font-bold text-gray-800">
                            <span>Total</span>
                            <span>${cart.totalPrice.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;