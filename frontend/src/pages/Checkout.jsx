import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { FaAngleDown, FaAngleUp } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const Checkout = () => {
    const { products, totalPrice } = useSelector(state => state.cart);
    const [billingToggle, setBillingToggle] = useState(true);
    const [shippingToggle, setShippingToggle] = useState(false);
    const [paymentToggle, setPaymentToggle] = useState(false);
    
    const navigate = useNavigate();

    const handleOrder = () => {
        // আপাতত আমরা শুধু একটি অ্যালার্ট দেব, পরে এখানে ব্যাকএন্ড API কল হবে
        toast.success("Order Placed Successfully!");
        navigate('/'); // অর্ডার শেষে হোমপেজে পাঠিয়ে দেব
    };

    return (
        <div className="container mx-auto py-8 min-h-96 px-4 md:px-16 lg:px-24">
            
            <h3 className="text-2xl font-bold mb-4">CHECKOUT</h3>

            <div className="flex flex-col md:flex-row justify-between space-x-10 mt-8">
                
                {/* Left Side: Forms */}
                <div className="md:w-2/3">
                    
                    {/* 1. Billing Information */}
                    <div className="border p-2 mb-6">
                        <div 
                            className="flex items-center justify-between cursor-pointer"
                            onClick={() => setBillingToggle(!billingToggle)}
                        >
                            <h3 className="text-lg font-semibold mb-2">Billing Information</h3>
                            {billingToggle ? <FaAngleDown /> : <FaAngleUp />}
                        </div>
                        
                        {/* Form Inputs (Toggleable) */}
                        <div className={`space-y-4 ${billingToggle ? "" : "hidden"}`}>
                            <div>
                                <label className="block text-gray-700">Name</label>
                                <input type="text" placeholder="Enter Name" className="w-full px-3 py-2 border rounded" />
                            </div>
                            <div>
                                <label className="block text-gray-700">Email</label>
                                <input type="email" placeholder="Enter Email" className="w-full px-3 py-2 border rounded" />
                            </div>
                            <div>
                                <label className="block text-gray-700">Phone</label>
                                <input type="text" placeholder="Enter Phone #" className="w-full px-3 py-2 border rounded" />
                            </div>
                        </div>
                    </div>

                    {/* 2. Shipping Information */}
                    <div className="border p-2 mb-6">
                        <div 
                            className="flex items-center justify-between cursor-pointer"
                            onClick={() => setShippingToggle(!shippingToggle)}
                        >
                            <h3 className="text-lg font-semibold mb-2">Shipping Information</h3>
                            {shippingToggle ? <FaAngleDown /> : <FaAngleUp />}
                        </div>
                        <div className={`space-y-4 ${shippingToggle ? "" : "hidden"}`}>
                            <div>
                                <label className="block text-gray-700">Address</label>
                                <input type="text" placeholder="Enter Address" className="w-full px-3 py-2 border rounded" />
                            </div>
                            <div>
                                <label className="block text-gray-700">City</label>
                                <input type="text" placeholder="Enter City" className="w-full px-3 py-2 border rounded" />
                            </div>
                            <div>
                                <label className="block text-gray-700">Zip Code</label>
                                <input type="text" placeholder="Enter Zip Code" className="w-full px-3 py-2 border rounded" />
                            </div>
                        </div>
                    </div>

                    {/* 3. Payment Method */}
                    <div className="border p-2 mb-6">
                        <div 
                            className="flex items-center justify-between cursor-pointer"
                            onClick={() => setPaymentToggle(!paymentToggle)}
                        >
                            <h3 className="text-lg font-semibold mb-2">Payment Method</h3>
                            {paymentToggle ? <FaAngleDown /> : <FaAngleUp />}
                        </div>
                        <div className={`space-y-4 ${paymentToggle ? "" : "hidden"}`}>
                            <div className="flex items-center mb-2">
                                <input type="radio" name="payment" className="mr-2" />
                                <label className="block text-gray-700">Cash on Delivery</label>
                            </div>
                            <div className="flex items-center mb-2">
                                <input type="radio" name="payment" className="mr-2" />
                                <label className="block text-gray-700">Debit Card</label>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Right Side: Order Summary */}
                <div className="md:w-1/3 bg-white p-6 rounded-lg shadow-md border">
                    <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
                    <div className="space-y-4">
                        {products.map(product => (
                            <div key={product.id} className="flex justify-between">
                                <div className="flex items-center">
                                    <img src={product.image} alt={product.name} className="w-16 h-16 object-contain rounded" />
                                    <div className="ml-4">
                                        <h4 className="text-md font-semibold">{product.name}</h4>
                                        <p className="text-gray-600">
                                            ${product.price} x {product.quantity}
                                        </p>
                                    </div>
                                </div>
                                <div className="text-gray-800">
                                    ${product.price * product.quantity}
                                </div>
                            </div>
                        ))}
                    </div>
                    
                    <div className="mt-4 border-t pt-4">
                        <div className="flex justify-between">
                            <span>Total Price:</span>
                            <span className="font-semibold">${totalPrice.toFixed(2)}</span>
                        </div>
                    </div>

                    <button 
                        className="w-full bg-primary text-white py-2 mt-6 hover:bg-orange-700 transition duration-300"
                        onClick={handleOrder}
                    >
                        Place Order
                    </button>
                </div>

            </div>
        </div>
    );
};

export default Checkout;