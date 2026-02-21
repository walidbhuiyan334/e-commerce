import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import ProductCard from '../components/ProductCard';

const Shop = () => {
    // Redux থেকে সব প্রোডাক্ট নিয়ে আসছি (যেগুলো Home পেজ থেকে সেট করা হয়েছিল)
    const products = useSelector(state => state.product.products);
    
    // ক্যাটাগরি ফিল্টারের জন্য Local State
    const [selectedCategory, setSelectedCategory] = useState('All');

    // আমাদের ডামি ডাটার উপর ভিত্তি করে ক্যাটাগরি লিস্ট
    const categories = ['All', 'Watch', 'Electronics', 'Bag', 'Camera', 'Shoes'];

    // ফিল্টারিং লজিক
    const filteredProducts = selectedCategory === 'All' 
        ? products 
        : products.filter(product => product.category === selectedCategory);

    return (
        <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8 min-h-screen">
            
            {/* Left Sidebar: Filters */}
            <div className="w-full md:w-1/4 bg-white p-6 rounded-lg shadow-md h-fit border border-gray-100">
                <h2 className="text-xl font-bold text-gray-800 mb-6 border-b pb-2">Categories</h2>
                
                <ul className="space-y-3">
                    {categories.map((category, index) => (
                        <li key={index}>
                            <button 
                                onClick={() => setSelectedCategory(category)}
                                className={`w-full text-left px-3 py-2 rounded transition-colors duration-200 ${
                                    selectedCategory === category 
                                    ? 'bg-primary text-white font-semibold' 
                                    : 'text-gray-600 hover:bg-orange-100 hover:text-primary'
                                }`}
                            >
                                {category}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Right Side: Product Grid */}
            <div className="w-full md:w-3/4">
                <div className="mb-6 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-800">
                        {selectedCategory === 'All' ? 'All Products' : `${selectedCategory} Collection`}
                    </h1>
                    <span className="text-gray-500 text-sm">
                        Showing {filteredProducts.length} results
                    </span>
                </div>

                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-lg shadow-sm border border-gray-100">
                        <h2 className="text-2xl font-bold text-gray-600 mb-2">No Products Found!</h2>
                        <p className="text-gray-500">Try selecting a different category.</p>
                    </div>
                )}
            </div>
            
        </div>
    );
};

export default Shop;