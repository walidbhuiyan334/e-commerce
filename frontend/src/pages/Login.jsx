import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaGoogle, FaEye, FaEyeSlash } from 'react-icons/fa';
import { useGoogleLogin } from '@react-oauth/google';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleGoogleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
        try {
            setLoading(true);
            const userInfo = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
            }).then(res => res.json());

            const response = await fetch('http://localhost:5000/api/auth/google', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: userInfo.name,
                    email: userInfo.email,
                    role: 'buyer'
                }),
            });

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                
                toast.success("Google Login Successful! 🎉");
                
                if (data.user.role === 'seller') {
                    navigate('/dashboard');
                } else {
                    navigate('/');
                }
                window.location.reload();
            } else {
                toast.error(data.message || 'Google login failed');
            }
        } catch (error) {
            toast.error("Google authentication failed!");
            console.error(error);
        } finally {
            setLoading(false);
        }
    },
    onError: () => toast.error("Google Login Failed!"),
  });

  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      return toast.error('Please enter both email and password.');
    }

    try {
        setLoading(true);
        
        const response = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });

        const data = await response.json();

        if (response.ok) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            
            toast.success("Welcome back! Login successful.");

            if (data.user.role === 'seller') {
                navigate('/dashboard');
            } else {
                navigate('/');
            }
            window.location.reload();
        } else {
            toast.error(data.message || 'Invalid credentials');
        }

    } catch (error) {
        toast.error('Server connection failed!');
        console.error(error);
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f2f3f5] flex items-center justify-center py-10 px-4">
        <div className="max-w-[1000px] w-full bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] overflow-hidden flex flex-col md:flex-row min-h-[600px]">
            
            {/* Left Side - Just Logo */}
            <div className="md:w-[45%] bg-gradient-to-br from-[#FF6A00] to-[#FF3D00] flex items-center justify-center text-white relative overflow-hidden hidden md:flex">
                <div className="relative z-10 text-center hover:scale-105 transition-transform duration-300 cursor-pointer" onClick={() => navigate('/')}>
                    <h1 className="text-[4rem] font-extrabold tracking-wide drop-shadow-md">
                        eShop<span className="text-gray-900">.</span>
                    </h1>
                    <p className="text-white/80 mt-2 font-medium tracking-widest uppercase text-sm">Your Global Marketplace</p>
                </div>
                
                {/* Decorative background circle */}
                <div className="absolute top-[-20%] right-[-30%] w-[500px] h-[500px] bg-white opacity-5 rounded-full blur-2xl pointer-events-none"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[300px] h-[300px] bg-white opacity-5 rounded-full blur-xl pointer-events-none"></div>
            </div>

            {/* Right Side - Login Form */}
            <div className="md:w-[55%] p-8 sm:p-12 flex flex-col justify-center bg-white relative">
                <div className="w-full max-w-[360px] mx-auto animate-fadeIn">
                    <h2 className="text-[24px] font-bold text-gray-900 mb-8 tracking-tight">Sign in</h2>
                    
                    {/* Social Logins - Only Google */}
                    <div className="mb-8">
                        <button 
                            type="button"
                            onClick={() => handleGoogleLogin()} 
                            className="w-full flex items-center justify-center gap-3 py-3 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors text-gray-700 font-bold text-sm shadow-sm"
                        >
                            <FaGoogle className="text-red-500 text-lg" /> Continue with Google
                        </button>
                    </div>

                    <div className="relative flex items-center justify-center mb-8">
                        <hr className="w-full border-gray-200" />
                        <span className="absolute bg-white px-4 text-xs font-semibold text-gray-400">OR</span>
                    </div>

                    {/* Email & Password Form */}
                    <form onSubmit={handleLogin}>
                        <div className="mb-4">
                            <input 
                                type="email" 
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 text-sm border border-gray-300 rounded-md focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] transition-colors placeholder-gray-400"
                                placeholder="Email address" 
                            />
                        </div>
                        
                        <div className="relative mb-4">
                            <input 
                                type={showPassword ? "text" : "password"} 
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 text-sm border border-gray-300 rounded-md focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] transition-colors placeholder-gray-400 pr-12"
                                placeholder="Password" 
                            />
                            <button 
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-[#E5430B] transition-colors focus:outline-none"
                            >
                                {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                            </button>
                        </div>

                        <div className="flex items-center justify-between mb-6">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="w-3.5 h-3.5 accent-[#E5430B] cursor-pointer" />
                                <span className="text-sm text-gray-600 select-none">Stay signed in</span>
                            </label>
                            <a href="#" className="text-sm font-semibold text-gray-600 hover:text-[#E5430B] transition-colors">Forgot password?</a>
                        </div>

                        <button 
                            type="submit" 
                            disabled={loading}
                            className="w-full bg-[#E5430B] text-white py-3 rounded-full font-bold text-sm hover:bg-[#CC3B09] transition-colors shadow-md hover:shadow-lg disabled:bg-orange-300 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Signing in...' : 'Sign in'}
                        </button>
                    </form>

                    <p className="text-center mt-8 text-sm text-gray-600">
                        Don't have an account?{' '}
                        <Link to="/register" className="text-gray-900 hover:text-[#E5430B] hover:underline font-bold transition-colors">
                            Join free
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Login;