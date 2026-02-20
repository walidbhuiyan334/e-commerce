import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                
                {/* Column 1: About */}
                <div>
                    <h3 className="text-xl font-bold mb-4">eShop</h3>
                    <p className="text-gray-400">
                        Your one-stop shop for all your needs. Shop with confidence and verify products.
                    </p>
                </div>

                {/* Column 2: Quick Links */}
                <div>
                    <h3 className="text-xl font-bold mb-4">Quick Links</h3>
                    <ul className="space-y-2 text-gray-400">
                        <li><Link to="/" className="hover:text-white">Home</Link></li>
                        <li><Link to="/shop" className="hover:text-white">Shop</Link></li>
                        <li><Link to="/about" className="hover:text-white">About Us</Link></li>
                        <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
                    </ul>
                </div>

                {/* Column 3: Customer Service */}
                <div>
                    <h3 className="text-xl font-bold mb-4">Customer Service</h3>
                    <ul className="space-y-2 text-gray-400">
                        <li>FAQ</li>
                        <li>Shipping & Returns</li>
                        <li>Privacy Policy</li>
                        <li>Terms & Conditions</li>
                    </ul>
                </div>

                {/* Column 4: Social Media */}
                <div>
                    <h3 className="text-xl font-bold mb-4">Follow Us</h3>
                    <div className="flex space-x-4">
                        <a href="#" className="bg-gray-700 p-2 rounded-full hover:bg-blue-600 transition"><FaFacebook /></a>
                        <a href="#" className="bg-gray-700 p-2 rounded-full hover:bg-blue-400 transition"><FaTwitter /></a>
                        <a href="#" className="bg-gray-700 p-2 rounded-full hover:bg-pink-600 transition"><FaInstagram /></a>
                        <a href="#" className="bg-gray-700 p-2 rounded-full hover:bg-blue-700 transition"><FaLinkedin /></a>
                    </div>
                </div>

            </div>

            {/* Copyright Line */}
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500">
                <p>&copy; {new Date().getFullYear()} eShop. All rights reserved.</p>
            </div>
        </div>
    </footer>
  );
};

export default Footer;