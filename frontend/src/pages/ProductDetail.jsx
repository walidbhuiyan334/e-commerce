import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { setProducts } from '../redux/productSlice'; // <--- এটি নতুন ইম্পোর্ট করা হলো
import { FaStar, FaShoppingCart, FaTruck, FaUndo } from 'react-icons/fa';
import toast from 'react-hot-toast';

const ProductDetail = () => {
    const { id } = useParams();
    const products = useSelector(state => state.product.products); 
    const [product, setProduct] = useState(null);
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchProductData = async () => {
            let currentProducts = products;

            // যদি Redux খালি থাকে (পেজ রিফ্রেশ দিলে), তাহলে ব্যাকএন্ড থেকে ডাটা আনবে
            if (currentProducts.length === 0) {
                try {
                    const response = await fetch('http://localhost:5000/api/products/all');
                    const data = await response.json();
                    dispatch(setProducts(data)); // Redux এ ডাটা সেভ করে রাখলো
                    currentProducts = data;
                } catch (error) {
                    console.error("Failed to fetch products", error);
                }
            }

            // ডাটাবেসের _id অথবা আগের ডামি id এর সাথে মেলাবে
            const foundProduct = currentProducts.find(p => p._id === id || p.id === parseInt(id));
            setProduct(foundProduct);
        };

        fetchProductData();
    }, [id, products.length, dispatch]);

    if (!product) {
        return (
            <div className="flex justify-center items-center py-20 min-h-[50vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    const handleAddToCart = (e) => {
        e.stopPropagation();
        dispatch(addToCart(product));
        toast.success("Product added to cart!");
    };

    return (
        <div className="container mx-auto py-12 px-4 md:px-16 min-h-[70vh]">
            <div className="bg-white p-6 shadow-lg rounded-lg border border-gray-100">
                <div className="flex flex-col md:flex-row gap-10">
                    
                    {/* Left: Product Image */}
                    <div className="md:w-1/2 flex justify-center items-center bg-gray-100 rounded-lg p-4">
                        <img src={product.image} alt={product.name} className="max-h-96 object-contain mix-blend-multiply" />
                    </div>

                    {/* Right: Product Info */}
                    <div className="md:w-1/2 flex flex-col justify-center">
                        <h2 className="text-3xl font-bold text-gray-800 mb-2">{product.name}</h2>
                        
                        <div className="flex items-center mb-4 text-yellow-500">
                            <FaStar /><FaStar /><FaStar /><FaStar /><FaStar className="text-gray-300" />
                            <span className="text-gray-500 ml-2">(120 Reviews)</span>
                        </div>

                        <p className="text-4xl font-bold text-primary mb-4">${product.price}</p>
                        
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            {product.description || "This is a high-quality product that ensures durability and style. Perfect for daily use."}
                        </p>

                        <div className="flex items-center gap-4 text-sm text-gray-500 mb-8">
                            <div className="flex items-center gap-1"><FaTruck /> Free Delivery</div>
                            <div className="flex items-center gap-1"><FaUndo /> 7 Days Return</div>
                        </div>

                        <button 
                            onClick={handleAddToCart}
                            className="bg-primary text-white py-3 px-8 rounded font-bold hover:bg-orange-700 transition flex items-center justify-center gap-2 shadow-lg"
                        >
                            <FaShoppingCart /> Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;