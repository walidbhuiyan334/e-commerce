import React from 'react';
import { FaStar, FaShoppingCart } from 'react-icons/fa';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast'; // <--- 1. Toast ইম্পোর্ট করা হলো

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    e.preventDefault(); 
    dispatch(addToCart(product));
    // 2. এখানে টোস্ট মেসেজ দেওয়া হলো
    toast.success("Product added to cart!"); 
  };

  return (
    <div className="bg-white group rounded-lg shadow-sm border border-transparent hover:shadow-lg hover:border-gray-200 transition-all duration-300 overflow-hidden relative cursor-pointer">
        
        {/* Product Image Container */}
        <div className="w-full h-48 relative overflow-hidden bg-gray-100">
            <Link to={`/product/${product.id}`}>
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-contain mix-blend-multiply p-4 transition-transform duration-500 group-hover:scale-110"
                />
            </Link>
            
            {/* Hover Overlay Buttons */}
            <div className="absolute top-2 right-2 flex flex-col gap-2 translate-x-10 group-hover:translate-x-0 transition-transform duration-300">
                <button 
                  onClick={handleAddToCart}
                  className="bg-primary text-white p-2 rounded-full shadow-md hover:bg-orange-700 transition tooltip" 
                  title="Add to Cart"
                >
                   <FaShoppingCart className="text-sm" />
                </button>
            </div>
        </div>

        {/* Product Info */}
        <div className="p-4">
            <h3 className="text-gray-800 font-semibold text-base truncate mb-1 hover:text-primary transition">
              <Link to={`/product/${product.id}`}>{product.name}</Link>
            </h3>
            
            <div className="flex justify-between items-center mt-2">
                 <div>
                   <span className="text-primary font-bold text-lg">${product.price}</span>
                   <span className="text-gray-400 text-xs line-through ml-2">${(parseFloat(product.price) + 20).toFixed(2)}</span>
                 </div>
                 
                 <div className="flex items-center text-yellow-400 text-xs">
                    <FaStar />
                    <span className="text-gray-500 ml-1">(45)</span>
                 </div>
            </div>
        </div>
    </div>
  );
};

export default ProductCard;