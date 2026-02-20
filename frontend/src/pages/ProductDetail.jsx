import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { FaStar, FaShoppingCart, FaTruck, FaUndo } from 'react-icons/fa';
import toast from 'react-hot-toast'; // <--- 1. Toast ইম্পোর্ট করা হলো

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const dispatch = useDispatch();

    useEffect(() => {
        const mockProducts = [
            {
                id: 1,
                image: "https://raw.githubusercontent.com/KaziNizam2002/Project-Image/main/watch.jpg",
                name: "Luxury Men's Watch",
                price: 120.00,
                description: "Premium luxury watch for men. Waterproof and scratch resistant."
            },
            {
                id: 2,
                image: "https://raw.githubusercontent.com/KaziNizam2002/Project-Image/main/headphone.jpg",
                name: "Wireless Headphones",
                price: 59.99,
                description: "Noise cancelling wireless headphones with 20h battery life."
            },
            {
                id: 3,
                image: "https://raw.githubusercontent.com/KaziNizam2002/Project-Image/main/bag.jpg",
                name: "Fashion Backpack",
                price: 35.50,
                description: "Stylish backpack for travel and school. Durable material."
            },
            {
                id: 4,
                image: "https://raw.githubusercontent.com/KaziNizam2002/Project-Image/main/camera.jpg",
                name: "DSLR Camera 4K",
                price: 450.00,
                description: "Capture stunning photos and videos with this high-resolution DSLR camera."
            },
            {
                id: 5,
                image: "https://raw.githubusercontent.com/KaziNizam2002/Project-Image/main/shoes.jpg",
                name: "Running Shoes",
                price: 80.00,
                description: "Comfortable and lightweight running shoes for your daily workout."
            },
        ];
        
        const newProduct = mockProducts.find(product => product.id === parseInt(id));
        setProduct(newProduct);
    }, [id]);

    if (!product) return <div className="text-center py-20 text-xl">Loading...</div>;

    const handleAddToCart = (e) => {
        e.stopPropagation();
        dispatch(addToCart(product));
        // 2. এখানে টোস্ট মেসেজ দেওয়া হলো (আগের alert বাদ)
        toast.success("Product added to cart!");
    };

    return (
        <div className="container mx-auto py-12 px-4 md:px-16">
            <div className="bg-white p-6 shadow-lg rounded-lg border">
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