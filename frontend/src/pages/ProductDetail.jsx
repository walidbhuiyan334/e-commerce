import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { setProducts } from '../redux/productSlice';
import { FaStar, FaShoppingCart, FaTruck, FaUndo, FaShieldAlt, FaMinus, FaPlus, FaCheckCircle } from 'react-icons/fa';
import toast from 'react-hot-toast';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const products = useSelector(state => state.product.products); 
    
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProductData = async () => {
            setLoading(true);
            let currentProducts = products;

            if (currentProducts.length === 0) {
                try {
                    const response = await fetch('http://localhost:5000/api/products/all');
                    const data = await response.json();
                    if (response.ok) {
                        dispatch(setProducts(data));
                        currentProducts = data;
                    }
                } catch (error) {
                    toast.error("Failed to connect to server");
                }
            }

            const foundProduct = currentProducts.find(p => p._id === id || p.id === parseInt(id));
            setProduct(foundProduct);
            setLoading(false);
        };

        fetchProductData();
        window.scrollTo(0, 0); // পেজ লোড হলে একদম ওপরে নিয়ে যাবে
    }, [id, products, dispatch]);

    const handleQuantity = (type) => {
        if (type === 'inc') setQuantity(prev => prev + 1);
        if (type === 'dec' && quantity > 1) setQuantity(prev => prev - 1);
    };

    const handleAddToCart = () => {
        dispatch(addToCart({ ...product, quantity }));
        toast.success(`${quantity} Item(s) added to cart! 🛒`);
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-[70vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-[#f57224]"></div>
            </div>
        );
    }

    if (!product) {
        return <div className="text-center py-20 font-bold text-gray-500">Product not found!</div>;
    }

    return (
        <div className="bg-[#f4f4f6] min-h-screen py-6 md:py-10">
            <div className="container mx-auto px-4 max-w-6xl">
                
                {/* Main Product Section */}
                <div className="bg-white rounded-xl shadow-sm overflow-hidden flex flex-col md:flex-row gap-0">
                    
                    {/* 1. Left: Product Image */}
                    <div className="md:w-5/12 p-6 bg-white flex justify-center items-center border-r border-gray-100">
                        <div className="relative group overflow-hidden rounded-lg">
                            <img 
                                src={product.image} 
                                alt={product.name} 
                                className="max-h-[450px] object-contain transition-transform duration-500 group-hover:scale-105" 
                            />
                        </div>
                    </div>

                    {/* 2. Middle: Product Info */}
                    <div className="md:w-7/12 p-6 md:p-10 flex flex-col">
                        <nav className="text-xs text-gray-400 mb-4 uppercase tracking-wider">
                            Home / {product.category} / {product.name}
                        </nav>
                        
                        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">{product.name}</h1>
                        
                        <div className="flex items-center gap-4 mb-6">
                            <div className="flex items-center text-[#faca15] text-sm">
                                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar className="text-gray-200" />
                                <span className="text-gray-500 ml-2">(45 Ratings)</span>
                            </div>
                            <div className="h-4 w-[1px] bg-gray-300"></div>
                            <span className="text-green-600 text-sm font-semibold flex items-center gap-1">
                                <FaCheckCircle /> In Stock
                            </span>
                        </div>

                        <div className="bg-orange-50 p-4 rounded-lg mb-6">
                            <p className="text-4xl font-black text-[#f57224]">৳{product.price.toLocaleString()}</p>
                            <p className="text-sm text-gray-400 line-through mt-1">৳{(product.price + 500).toLocaleString()}</p>
                        </div>

                        <div className="mb-8">
                            <h4 className="text-sm font-bold text-gray-700 mb-3">Description</h4>
                            <p className="text-gray-600 text-sm leading-relaxed border-l-4 border-orange-200 pl-4">
                                {product.description || "No description available for this product. High-quality materials and durable design guaranteed."}
                            </p>
                        </div>

                        {/* Quantity & Add to Cart */}
                        <div className="flex flex-wrap items-center gap-6 mb-8 pt-6 border-t border-gray-100">
                            <div className="flex items-center border rounded-lg bg-gray-50 overflow-hidden">
                                <button onClick={() => handleQuantity('dec')} className="p-3 hover:bg-gray-200 transition"><FaMinus className="text-xs"/></button>
                                <span className="px-6 font-bold text-gray-700">{quantity}</span>
                                <button onClick={() => handleQuantity('inc')} className="p-3 hover:bg-gray-200 transition"><FaPlus className="text-xs"/></button>
                            </div>

                            <button 
                                onClick={handleAddToCart}
                                className="flex-1 bg-[#f57224] text-white py-3.5 px-8 rounded-lg font-bold hover:bg-[#d45d1a] transition-all flex items-center justify-center gap-3 shadow-lg shadow-orange-100"
                            >
                                <FaShoppingCart /> ADD TO CART
                            </button>
                        </div>

                        {/* Service Badges */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-gray-100">
                            <div className="flex items-center gap-3">
                                <FaTruck className="text-blue-500 text-xl" />
                                <div><p className="text-[11px] font-bold text-gray-700">Free Delivery</p><p className="text-[10px] text-gray-400">On orders over ৳1000</p></div>
                            </div>
                            <div className="flex items-center gap-3">
                                <FaUndo className="text-orange-500 text-xl" />
                                <div><p className="text-[11px] font-bold text-gray-700">7 Days Return</p><p className="text-[10px] text-gray-400">Change of mind applicable</p></div>
                            </div>
                            <div className="flex items-center gap-3">
                                <FaShieldAlt className="text-green-500 text-xl" />
                                <div><p className="text-[11px] font-bold text-gray-700">Warranty</p><p className="text-[10px] text-gray-400">100% Authentic Product</p></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;