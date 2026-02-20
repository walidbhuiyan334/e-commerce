import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // useNavigate ইম্পোর্ট করা হলো
import { FaSearch, FaShoppingCart, FaUser } from 'react-icons/fa';
import { useSelector, useDispatch } from 'react-redux'; // useDispatch ইম্পোর্ট করা হলো
import { setSearchTerm } from '../redux/productSlice'; // Action ইম্পোর্ট করা হলো

const Navbar = () => {
  const products = useSelector(state => state.cart.products);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  // লোকাল স্টেট (ইনপুট ফিল্ডের জন্য)
  const [search, setSearch] = useState('');

  // সার্চ হ্যান্ডলার
  const handleSearch = (e) => {
    e.preventDefault(); // পেজ রিলোড বন্ধ করবে
    dispatch(setSearchTerm(search)); // Redux এ সার্চ টার্ম পাঠাবে
    navigate('/'); // সার্চ করলে ইউজারকে হোমপেজে নিয়ে যাবে
  };

  return (
    <nav className="bg-primary shadow-lg sticky top-0 z-50 transition-all duration-300">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center gap-4">
        
        {/* 1. Logo Section */}
        <div className="text-2xl font-bold text-white hover:scale-105 transition-transform">
          <Link to="/">eShop</Link>
        </div>

        {/* 2. Search Bar Section (Updated) */}
        <div className="relative w-full max-w-xl hidden md:block">
            {/* Form ট্যাগ দেওয়া হলো যাতে Enter চাপলেও কাজ করে */}
            <form onSubmit={handleSearch}>
              <input 
                type="text" 
                placeholder="Search Product..." 
                className="w-full py-2 px-4 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-300 shadow-sm"
                onChange={(e) => setSearch(e.target.value)} // ইনপুট ভ্যালু স্টেটে রাখা হচ্ছে
              />
              <button 
                type="submit" 
                className="absolute right-0 top-0 h-full px-5 bg-orange-700 text-white rounded-r-md hover:bg-orange-800 transition duration-200"
              >
                <FaSearch />
              </button>
            </form>
        </div>

        {/* 3. Icons & Links Section */}
        <div className="flex items-center gap-6 text-white">
          
          {/* User/Login */}
          <Link to="/login" className="flex items-center gap-2 cursor-pointer hover:text-gray-200 transition">
             <FaUser className="text-lg" />
             <span className="hidden md:block font-medium text-sm">Login | Register</span>
          </Link>

          {/* Cart Icon */}
          <Link to="/cart" className="relative group">
             <FaShoppingCart className="text-2xl group-hover:text-gray-200 transition" />
             
             {products.length > 0 && (
               <span className="absolute -top-2 -right-2 bg-white text-primary text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-md border border-orange-200 animate-bounce">
                 {products.length}
               </span>
             )}
          </Link>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;