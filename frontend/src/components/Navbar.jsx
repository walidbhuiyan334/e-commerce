import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSearch, FaShoppingCart, FaUser, FaBars, FaTimes } from 'react-icons/fa';
import { useSelector, useDispatch } from 'react-redux';
import { setSearchTerm } from '../redux/productSlice';

const Navbar = () => {
  const products = useSelector(state => state.cart.products);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const [search, setSearch] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false); // State for mobile menu

  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(setSearchTerm(search));
    navigate('/');
    setIsMenuOpen(false); // Close menu on search
  };

  return (
    <nav className="bg-primary shadow-lg sticky top-0 z-50 transition-all duration-300">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center gap-4">
        
        {/* 1. Logo Section */}
        <div className="text-2xl font-bold text-white hover:scale-105 transition-transform">
          <Link to="/">eShop</Link>
        </div>
        {/* Desktop Navigation Links */}
<div className="hidden md:flex items-center gap-6 font-medium text-white">
    <Link to="/" className="hover:text-gray-200 transition">Home</Link>
    <Link to="/shop" className="hover:text-gray-200 transition">Shop</Link>
</div>

        {/* 2. Desktop Search Bar */}
        <div className="relative w-full max-w-xl hidden md:block">
            <form onSubmit={handleSearch}>
              <input 
                type="text" 
                placeholder="Search products..." 
                className="w-full py-2 px-4 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-300 shadow-sm"
                onChange={(e) => setSearch(e.target.value)}
              />
              <button 
                type="submit" 
                className="absolute right-0 top-0 h-full px-5 bg-orange-700 text-white rounded-r-md hover:bg-orange-800 transition duration-200"
              >
                <FaSearch />
              </button>
            </form>
        </div>

        {/* 3. Icons & Links Section (Desktop) */}
        <div className="hidden md:flex items-center gap-6 text-white">
          <Link to="/login" className="flex items-center gap-2 cursor-pointer hover:text-gray-200 transition">
             <FaUser className="text-lg" />
             <span className="font-medium text-sm">Login | Register</span>
          </Link>

          <Link to="/cart" className="relative group">
             <FaShoppingCart className="text-2xl group-hover:text-gray-200 transition" />
             {products.length > 0 && (
               <span className="absolute -top-2 -right-2 bg-white text-primary text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-md animate-bounce">
                 {products.length}
               </span>
             )}
          </Link>
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="md:hidden flex items-center gap-4 text-white">
           <Link to="/cart" className="relative">
             <FaShoppingCart className="text-2xl" />
             {products.length > 0 && (
               <span className="absolute -top-2 -right-2 bg-white text-primary text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-md">
                 {products.length}
               </span>
             )}
          </Link>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-2xl focus:outline-none">
             {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

      </div>

      {/* 4. Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-orange-600 px-4 py-4 space-y-4">
          {/* Mobile Search */}
          <form onSubmit={handleSearch} className="relative w-full">
              <input 
                type="text" 
                placeholder="Search products..." 
                className="w-full py-2 px-4 rounded-md text-gray-700 focus:outline-none"
                onChange={(e) => setSearch(e.target.value)}
              />
              <button type="submit" className="absolute right-0 top-0 h-full px-4 text-gray-500 hover:text-primary">
                <FaSearch />
              </button>
          </form>
          
          {/* Mobile Links */}
          <div className="flex flex-col gap-3 text-white font-medium">
             <Link to="/" onClick={() => setIsMenuOpen(false)} className="hover:text-gray-200">Home</Link>
             <Link to="/login" onClick={() => setIsMenuOpen(false)} className="hover:text-gray-200 border-t border-orange-500 pt-2 flex items-center gap-2">
                <FaUser /> Login | Register
             </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;