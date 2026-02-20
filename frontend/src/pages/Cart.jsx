import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { FaTrashAlt } from 'react-icons/fa';
import { increaseQuantity, decreaseQuantity, removeFromCart } from '../redux/cartSlice';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
    const cart = useSelector((state) => state.cart);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    return (
        <div className="container mx-auto mt-10 px-4 min-h-96">
            {cart.products.length > 0 ? (
                <div className="flex flex-col md:flex-row gap-8">
                    
                    {/* Left Side: Cart Items List */}
                    <div className="w-full md:w-3/4">
                        <div className="bg-white shadow-md rounded-lg p-6 mb-4">
                            <h2 className="text-2xl font-bold mb-6 text-gray-800">Shopping Cart ({cart.totalQuantity} items)</h2>
                            
                            <div className="hidden md:grid grid-cols-4 gap-4 border-b pb-4 text-gray-500 font-semibold">
                                <div className="col-span-2">Product Details</div>
                                <div className="text-center">Quantity</div>
                                <div className="text-center">Price</div>
                            </div>

                            {/* Items Loop */}
                            {cart.products.map((item) => (
                                <div key={item.id} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center border-b py-6 last:border-b-0">
                                    {/* Product Image & Name */}
                                    <div className="col-span-2 flex items-center gap-4">
                                        <img src={item.image} alt={item.name} className="w-20 h-20 object-contain rounded border p-1" />
                                        <div>
                                            <h3 className="font-semibold text-lg text-gray-800">{item.name}</h3>
                                            <button 
                                                onClick={() => dispatch(removeFromCart(item.id))}
                                                className="text-red-500 text-sm mt-2 flex items-center gap-1 hover:text-red-700 transition"
                                            >
                                                <FaTrashAlt /> Remove
                                            </button>
                                        </div>
                                    </div>

                                    {/* Quantity Controls */}
                                    <div className="flex justify-center items-center">
                                        <div className="flex items-center border rounded-lg">
                                            <button 
                                                className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-l-lg transition"
                                                onClick={() => dispatch(decreaseQuantity(item.id))}
                                            >-</button>
                                            <span className="px-4 py-1 font-semibold">{item.quantity}</span>
                                            <button 
                                                className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-r-lg transition"
                                                onClick={() => dispatch(increaseQuantity(item.id))}
                                            >+</button>
                                        </div>
                                    </div>

                                    {/* Price */}
                                    <div className="text-center md:text-right">
                                        <p className="font-bold text-primary text-lg">${item.totalPrice.toFixed(2)}</p>
                                        <p className="text-xs text-gray-400">(${item.price} each)</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Side: Order Summary */}
                    <div className="w-full md:w-1/4">
                        <div className="bg-white shadow-md rounded-lg p-6 sticky top-24">
                            <h3 className="text-xl font-bold mb-4 text-gray-800">Order Summary</h3>
                            <div className="flex justify-between mb-2 text-gray-600">
                                <span>Subtotal</span>
                                <span>${cart.totalPrice.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between mb-4 text-gray-600">
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>
                            <hr className="my-4" />
                            <div className="flex justify-between mb-6 text-lg font-bold text-gray-800">
                                <span>Total</span>
                                <span>${cart.totalPrice.toFixed(2)}</span>
                            </div>
                            
                            {/* Proceed to Checkout Button (Updated) */}
                            <button 
                                onClick={() => navigate('/checkout')} 
                                className="w-full bg-primary text-white py-3 rounded font-bold hover:bg-orange-700 transition uppercase shadow-lg hover:shadow-xl"
                            >
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                </div>
            ) : (
                // Empty Cart State
                <div className="flex flex-col items-center justify-center py-20">
                    <img src="https://cdn-icons-png.flaticon.com/512/11329/11329060.png" alt="Empty Cart" className="w-48 mb-6 opacity-50" />
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Your cart is empty!</h2>
                    <p className="text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
                    <button 
                        onClick={() => navigate('/')}
                        className="bg-primary text-white px-8 py-3 rounded font-bold hover:bg-orange-700 transition"
                    >
                        Start Shopping
                    </button>
                </div>
            )}
        </div>
    );
};

export default Cart;