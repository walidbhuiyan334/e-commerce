import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { FaTrashAlt, FaShoppingBag, FaArrowLeft } from 'react-icons/fa';
import { increaseQuantity, decreaseQuantity, removeFromCart } from '../redux/cartSlice';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
    const cart = useSelector((state) => state.cart);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // ID handle করার জন্য ছোট একটি ফাংশন (Database _id vs Dummy id)
    const getItemId = (item) => item._id || item.id;

    return (
        <div className="bg-[#f4f4f6] min-h-screen pb-20">
            <div className="container mx-auto pt-10 px-4">
                {cart.products.length > 0 ? (
                    <div className="flex flex-col lg:flex-row gap-8">
                        
                        {/* 🛒 Left Side: Cart Items List */}
                        <div className="w-full lg:w-3/4">
                            <div className="bg-white shadow-sm rounded-xl p-4 md:p-6 mb-4">
                                <div className="flex justify-between items-center mb-6 border-b pb-4">
                                    <h2 className="text-xl md:text-2xl font-black text-gray-800 flex items-center gap-2">
                                        <FaShoppingBag className="text-[#f57224]" /> Shopping Cart
                                    </h2>
                                    <span className="text-sm font-bold text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                                        {cart.totalQuantity} Items
                                    </span>
                                </div>
                                
                                {/* Header (Hidden on Mobile) */}
                                <div className="hidden md:grid grid-cols-5 gap-4 border-b pb-4 text-gray-400 text-xs font-bold uppercase tracking-wider">
                                    <div className="col-span-2">Product Details</div>
                                    <div className="text-center">Quantity</div>
                                    <div className="text-center">Price</div>
                                    <div className="text-right">Total</div>
                                </div>

                                {/* Items Loop */}
                                {cart.products.map((item) => (
                                    <div key={getItemId(item)} className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center border-b py-6 last:border-b-0 group">
                                        
                                        {/* Product Info */}
                                        <div className="col-span-2 flex items-center gap-4">
                                            <div className="w-20 h-20 bg-gray-50 rounded-lg overflow-hidden border border-gray-100 p-1 shrink-0">
                                                <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-800 text-sm md:text-base line-clamp-1 group-hover:text-[#f57224] transition-colors">
                                                    {item.name}
                                                </h3>
                                                <p className="text-[10px] text-gray-400 uppercase font-bold mt-1">{item.category}</p>
                                                <button 
                                                    onClick={() => dispatch(removeFromCart(getItemId(item)))}
                                                    className="text-red-400 text-[11px] mt-2 flex items-center gap-1 hover:text-red-600 font-bold transition"
                                                >
                                                    <FaTrashAlt /> REMOVE
                                                </button>
                                            </div>
                                        </div>

                                        {/* Quantity Controls */}
                                        <div className="flex justify-center items-center">
                                            <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50 overflow-hidden">
                                                <button 
                                                    className="px-3 py-1 hover:bg-gray-200 text-gray-600 transition font-bold"
                                                    onClick={() => dispatch(decreaseQuantity(getItemId(item)))}
                                                >-</button>
                                                <span className="px-4 py-1 text-sm font-bold text-gray-700 bg-white border-x border-gray-200">{item.quantity}</span>
                                                <button 
                                                    className="px-3 py-1 hover:bg-gray-200 text-gray-600 transition font-bold"
                                                    onClick={() => dispatch(increaseQuantity(getItemId(item)))}
                                                >+</button>
                                            </div>
                                        </div>

                                        {/* Unit Price */}
                                        <div className="hidden md:block text-center text-gray-500 font-medium">
                                            ৳{item.price.toLocaleString()}
                                        </div>

                                        {/* Total Price Per Item */}
                                        <div className="text-right">
                                            <p className="font-black text-[#f57224] text-lg">
                                                ৳{item.totalPrice.toLocaleString()}
                                            </p>
                                        </div>
                                    </div>
                                ))}

                                <button 
                                    onClick={() => navigate('/')}
                                    className="mt-6 text-sm font-bold text-gray-500 flex items-center gap-2 hover:text-[#f57224] transition"
                                >
                                    <FaArrowLeft /> Continue Shopping
                                </button>
                            </div>
                        </div>

                        {/* 💳 Right Side: Order Summary */}
                        <div className="w-full lg:w-1/4">
                            <div className="bg-white shadow-sm rounded-xl p-6 sticky top-24 border border-orange-100">
                                <h3 className="text-lg font-black mb-6 text-gray-800 uppercase tracking-tight">Order Summary</h3>
                                
                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm text-gray-500 font-medium">
                                        <span>Subtotal</span>
                                        <span className="text-gray-800">৳{cart.totalPrice.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-sm text-gray-500 font-medium">
                                        <span>Shipping Fee</span>
                                        <span className="text-green-500 font-bold">FREE</span>
                                    </div>
                                    <div className="flex justify-between text-sm text-gray-500 font-medium">
                                        <span>Tax</span>
                                        <span className="text-gray-800">৳0.00</span>
                                    </div>
                                </div>
                                
                                <hr className="my-6 border-dashed" />
                                
                                <div className="flex justify-between items-center mb-8">
                                    <span className="text-base font-bold text-gray-800">Total Amount</span>
                                    <span className="text-2xl font-black text-[#f57224]">৳{cart.totalPrice.toLocaleString()}</span>
                                </div>
                                
                                <button 
                                    onClick={() => navigate('/checkout')} 
                                    className="w-full bg-[#f57224] text-white py-4 rounded-xl font-black hover:bg-[#d45d1a] transition-all uppercase tracking-wider text-sm shadow-lg shadow-orange-100"
                                >
                                    Proceed to Checkout
                                </button>

                                <div className="mt-6 flex flex-col gap-3">
                                    <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold">
                                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> 100% SECURE PAYMENT
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold">
                                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> EASY RETURNS
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    /* 📭 Empty Cart State */
                    <div className="flex flex-col items-center justify-center py-24 bg-white rounded-3xl shadow-sm px-6 text-center border border-gray-100">
                        <div className="w-32 h-32 bg-orange-50 rounded-full flex items-center justify-center mb-6">
                            <FaShoppingBag className="text-5xl text-[#f57224] opacity-50" />
                        </div>
                        <h2 className="text-2xl md:text-3xl font-black text-gray-800 mb-2">Your cart is feeling lonely!</h2>
                        <p className="text-gray-400 text-sm max-w-xs mb-10">Looks like you haven't added anything to your cart yet. Let's find something amazing for you!</p>
                        <button 
                            onClick={() => navigate('/')}
                            className="bg-[#212121] text-white px-10 py-4 rounded-xl font-bold hover:bg-[#f57224] transition-all shadow-xl hover:scale-105 transform duration-200"
                        >
                            Explore Shop
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;