import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSearch, FaShoppingCart, FaUser, FaBars, FaTimes, FaUserCircle, FaBoxOpen, FaTachometerAlt, FaSignOutAlt } from 'react-icons/fa';
import { useSelector, useDispatch } from 'react-redux';
import { setSearchTerm } from '../redux/productSlice';

const Navbar = () => {
  const products = useSelector(state => state.cart.products);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const [search, setSearch] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // ড্রপডাউনের স্টেট
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Local Storage থেকে ইউজারের তথ্য চেক করা হচ্ছে
  const user = JSON.parse(localStorage.getItem('user'));

  // লগআউট করার ফাংশন
  const handleLogout = () => {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setIsDropdownOpen(false);
      navigate('/');
      window.location.reload(); 
  };

  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(setSearchTerm(search));
    navigate('/');
    setIsMenuOpen(false); 
  };

  // ড্রপডাউনের বাইরে ক্লিক করলে মেনু বন্ধ হওয়ার লজিক
  useEffect(() => {
    const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
            setIsDropdownOpen(false);
        }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="bg-primary shadow-lg sticky top-0 z-50 transition-all duration-300">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center gap-4">
        
        {/* 1. Logo Section */}
        <div className="text-2xl font-bold text-white hover:scale-105 transition-transform cursor-pointer" onClick={() => navigate('/')}>
          eShop<span className="text-orange-300">.</span>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-6 font-medium text-white">
            <Link to="/" className="hover:text-orange-200 transition">Home</Link>
            <Link to="/shop" className="hover:text-orange-200 transition">Shop</Link>
        </div>

        {/* 2. Desktop Search Bar */}
        <div className="relative w-full max-w-xl hidden md:block">
            <form onSubmit={handleSearch}>
              <input 
                type="text" 
                placeholder="Search products..." 
                className="w-full py-2.5 px-4 rounded-md text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-300 shadow-sm text-sm"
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
          
          {/* 🚀 Profile Dropdown Section 🚀 */}
          {user ? (
              <div className="relative" ref={dropdownRef}>
                  <div 
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex items-center gap-2 cursor-pointer hover:bg-white/10 px-3 py-1.5 rounded-full transition-colors border border-transparent hover:border-white/20 select-none"
                  >
                      <FaUserCircle className="text-2xl text-orange-200" />
                      <span className="font-medium text-sm tracking-wide">
                          Hi, <span className="font-bold">{user.name.split(' ')[0]}</span>
                      </span>
                  </div>

                  {/* Dropdown Menu */}
                  {isDropdownOpen && (
                      <div className="absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.3)] border border-gray-100 overflow-hidden animate-fadeIn text-gray-800 py-2">
                          <div className="px-4 py-3 border-b border-gray-100 bg-gray-50/50">
                              <p className="font-bold text-sm text-gray-900 truncate">{user.name}</p>
                              <p className="text-xs text-gray-500 truncate mt-0.5">{user.email}</p>
                              <span className="inline-block mt-2 px-2 py-0.5 bg-orange-100 text-orange-700 text-[10px] font-bold rounded uppercase tracking-wider">
                                  {user.role}
                              </span>
                          </div>
                          
                          <div className="py-2">
                              {user.role === 'seller' ? (
                                  <Link to="/dashboard" onClick={() => setIsDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2.5 hover:bg-orange-50 hover:text-primary transition-colors text-sm font-medium">
                                      <FaTachometerAlt className="text-gray-400 text-lg" /> Dashboard
                                  </Link>
                              ) : null}
                              
                              <Link to="/my-orders" onClick={() => setIsDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2.5 hover:bg-orange-50 hover:text-primary transition-colors text-sm font-medium">
                                  <FaBoxOpen className="text-gray-400 text-lg" /> My Orders
                              </Link>
                          </div>
                          
                          <div className="border-t border-gray-100 pt-2">
                              <button 
                                  onClick={handleLogout}
                                  className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-red-50 text-red-600 transition-colors text-sm font-bold text-left"
                              >
                                  <FaSignOutAlt className="text-lg" /> Logout
                              </button>
                          </div>
                      </div>
                  )}
              </div>
          ) : (
              <Link to="/login" className="flex items-center gap-2 cursor-pointer hover:text-orange-200 transition">
                 <FaUser className="text-lg" />
                 <span className="font-medium text-sm">Sign in</span>
              </Link>
          )}

          <Link to="/cart" className="relative group">
              <FaShoppingCart className="text-[26px] group-hover:text-orange-200 transition" />
              {products.length > 0 && (
                <span className="absolute -top-2 -right-3 bg-white text-primary text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-md border-2 border-primary">
                  {products.length}
                </span>
              )}
          </Link>
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="md:hidden flex items-center gap-5 text-white">
           <Link to="/cart" className="relative">
             <FaShoppingCart className="text-2xl" />
             {products.length > 0 && (
               <span className="absolute -top-2 -right-2 bg-white text-primary text-[10px] font-bold w-[18px] h-[18px] flex items-center justify-center rounded-full shadow-md">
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
        <div className="md:hidden bg-orange-700/95 backdrop-blur-md px-4 py-5 space-y-5 border-t border-orange-600/50">
          {/* Mobile Search */}
          <form onSubmit={handleSearch} className="relative w-full">
              <input 
                type="text" 
                placeholder="Search products..." 
                className="w-full py-2.5 px-4 rounded-md text-gray-700 focus:outline-none text-sm shadow-inner"
                onChange={(e) => setSearch(e.target.value)}
              />
              <button type="submit" className="absolute right-0 top-0 h-full px-4 text-gray-500 hover:text-primary">
                <FaSearch />
              </button>
          </form>
          
          {/* Mobile Links */}
          <div className="flex flex-col gap-4 text-white font-medium text-lg">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="hover:text-orange-200">Home</Link>
              <Link to="/shop" onClick={() => setIsMenuOpen(false)} className="hover:text-orange-200">Shop</Link>
              
              {/* Mobile Profile Section */}
              <div className="border-t border-orange-500/50 pt-4 mt-2">
                  {user ? (
                      <div className="flex flex-col gap-4">
                          <div className="flex items-center gap-3">
                              <FaUserCircle className="text-3xl text-orange-200" />
                              <div>
                                  <p className="font-bold text-white text-base leading-tight">{user.name}</p>
                                  <p className="text-orange-200 text-xs font-normal">{user.email}</p>
                              </div>
                          </div>
                          
                          <div className="flex flex-col gap-3 pl-11 text-base">
                              {user.role === 'seller' && (
                                  <Link to="/dashboard" onClick={() => setIsMenuOpen(false)} className="hover:text-orange-200">Dashboard</Link>
                              )}
                              <Link to="/my-orders" onClick={() => setIsMenuOpen(false)} className="hover:text-orange-200">My Orders</Link>
                              <button 
                                  onClick={() => {
                                      handleLogout();
                                      setIsMenuOpen(false);
                                  }}
                                  className="text-left text-red-200 hover:text-white transition font-bold mt-2"
                              >
                                  Logout
                              </button>
                          </div>
                      </div>
                  ) : (
                      <Link to="/login" onClick={() => setIsMenuOpen(false)} className="hover:text-orange-200 flex items-center gap-2 bg-white/10 w-fit px-4 py-2 rounded-lg">
                         <FaUser /> Sign in to account
                      </Link>
                  )}
              </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;