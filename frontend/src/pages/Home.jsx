import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setProducts } from '../redux/productSlice';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { FaSpinner } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Home = () => {
    const dispatch = useDispatch();
    const products = useSelector(state => state.product.filteredData);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/products/all');
                const data = await response.json();
                if (response.ok) {
                    dispatch(setProducts(data));
                }
            } catch (error) {
                console.error("Fetch error:", error);
                toast.error("Could not load products");
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, [dispatch]);

    return (
        <div className="bg-[#f7f8fa] min-h-screen">
            {/* Hero Banner - Responsive Height */}
            <div className="container mx-auto px-2 md:px-4 pt-4">
                <div className="rounded-xl overflow-hidden shadow-sm h-[180px] sm:h-[300px] md:h-[400px]">
                    <Hero />
                </div>
            </div>
            
            <div className="container mx-auto px-2 md:px-4 py-8">
                
                {/* Section Title */}
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl md:text-2xl font-bold text-gray-800 tracking-tight">
                        Just For You
                    </h2>
                    <div className="h-[1px] flex-1 bg-gray-200 ml-4 hidden sm:block"></div>
                </div>

                {/* Loading State */}
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <FaSpinner className="animate-spin text-4xl text-[#f57224] mb-4" />
                        <p className="text-gray-500 font-medium">Loading items...</p>
                    </div>
                ) : (
                    /* Product Grid: মোবাইলে ২টা, বড় স্ক্রিনে ৬টা */
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
                        {products.length > 0 ? (
                            products.map((product) => (
                                <ProductCard key={product._id} product={product} />
                            ))
                        ) : (
                            <div className="col-span-full text-center py-20 bg-white rounded-lg border border-dashed">
                                <p className="text-gray-400">No products found.</p>
                            </div>
                        )}
                    </div>
                )}

                {/* Load More Button */}
                {!loading && products.length > 0 && (
                    <div className="flex justify-center mt-12">
                        <button className="px-12 py-3 bg-white border border-gray-300 text-gray-700 font-bold rounded-lg hover:border-[#f57224] hover:text-[#f57224] transition-all shadow-sm">
                            Load More
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;