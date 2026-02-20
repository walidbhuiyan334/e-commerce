import React from 'react';
import { Link } from 'react-router-dom';

const Login = () => {
  return (
    <div className="container mx-auto py-16 px-4">
        <div className="max-w-md mx-auto bg-white shadow-lg rounded-lg p-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Login</h2>
            
            <form>
                <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">Email</label>
                    <input 
                        type="email" 
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                        placeholder="Enter your email" 
                    />
                </div>
                
                <div className="mb-6">
                    <label className="block text-gray-700 font-medium mb-2">Password</label>
                    <input 
                        type="password" 
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                        placeholder="Enter your password" 
                    />
                </div>

                <div className="flex items-center justify-between mb-4">
                    <label className="flex items-center">
                        <input type="checkbox" className="mr-2" />
                        <span className="text-sm text-gray-600">Remember Me</span>
                    </label>
                    <a href="#" className="text-sm text-primary hover:underline">Forgot Password?</a>
                </div>

                <button className="w-full bg-primary text-white py-2 rounded-lg font-bold hover:bg-orange-700 transition">
                    Login
                </button>
            </form>

            <div className="text-center mt-4">
                <span className="text-gray-600">Don't have an account? </span>
                <Link to="/register" className="text-primary font-bold hover:underline">Sign Up</Link>
            </div>
        </div>
    </div>
  );
};

export default Login;