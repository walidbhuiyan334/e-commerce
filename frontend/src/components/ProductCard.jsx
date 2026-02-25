import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    return (
        <Link 
            to={`/product/${product._id}`} 
            className="bg-white group hover:shadow-md transition-all duration-300 rounded-lg overflow-hidden flex flex-col border border-gray-100"
        >
            {/* Image Container */}
            <div className="relative aspect-square overflow-hidden bg-gray-50">
                <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                />
            </div>

            {/* Details */}
            <div className="p-3 flex flex-col flex-1">
                <h3 className="text-[13px] md:text-sm text-gray-700 line-clamp-2 h-10 mb-2 leading-tight group-hover:text-[#f57224]">
                    {product.name}
                </h3>
                
                <div className="mt-auto">
                    <p className="text-lg font-bold text-[#f57224]">
                        ৳{product.price.toLocaleString()}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] text-gray-400 line-through">৳{(product.price + 200).toLocaleString()}</span>
                        <span className="text-[10px] text-gray-600 font-bold">-15%</span>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;