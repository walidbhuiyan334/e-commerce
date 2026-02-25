import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaGoogle, FaShopify, FaUser, FaCheck, FaEye, FaEyeSlash } from 'react-icons/fa';
import { useGoogleLogin } from '@react-oauth/google';

const Register = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('buyer');
  const [otp, setOtp] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [password, setPassword] = useState('');
  const [country, setCountry] = useState('Bangladesh');
  const [agreeTerms, setAgreeTerms] = useState(false); 
  
  // API Loading States & Show Password State
  const [loadingOtp, setLoadingOtp] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const navigate = useNavigate();

  // 🚀 গুগল লগইন হ্যান্ডলার ফাংশন 🚀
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
                    role: role // এখানে ইউজার যে Role সিলেক্ট করেছিল সেটাই যাবে (ডিফল্ট buyer)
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

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleStep1 = (e) => {
    e.preventDefault();
    if (!email) return toast.error("Please enter your email address.");
    if (!isValidEmail(email)) return toast.error("Please enter a valid email address.");
    setStep(2);
  };

  const handleStep2 = async () => {
    try {
        setLoadingOtp(true);
        const response = await fetch('http://localhost:5000/api/auth/send-otp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email })
        });
        const data = await response.json();

        if (response.ok) {
            toast.success("OTP sent to your email! 📩");
            setStep(3);
        } else {
            toast.error(data.message || "Failed to send OTP");
        }
    } catch (error) {
        toast.error("Server connection failed!");
    } finally {
        setLoadingOtp(false);
    }
  };

  const handleStep3 = async (e) => {
    e.preventDefault();
    if (otp.length < 4) return toast.error("Please enter the complete verification code.");

    try {
        setVerifyingOtp(true);
        const response = await fetch('http://localhost:5000/api/auth/verify-otp', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, otp })
        });
        const data = await response.json();

        if (response.ok) {
            toast.success("Email verified successfully! ✅");
            setStep(4);
        } else {
            toast.error(data.message || "Invalid or expired OTP");
        }
    } catch (error) {
        toast.error("Server connection failed!");
    } finally {
        setVerifyingOtp(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!firstName || !lastName || !password) {
      return toast.error('Please fill in all the required fields.');
    }
    if (password.length < 6 || password.length > 20) {
      return toast.error('Password must be between 6 and 20 characters.');
    }
    if (!agreeTerms) {
      return toast.error('You must agree to the Free Membership Agreement.');
    }

    try {
        setLoading(true);
        const name = `${firstName} ${lastName}`; 
        
        const response = await fetch('http://localhost:5000/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password, role }), 
        });

        const data = await response.json();

        if (response.ok) {
            toast.success("Account created successfully! 🎉");
            navigate('/login');
        } else {
            toast.error(data.message || 'Registration failed');
        }
    } catch (error) {
        toast.error('Server connection failed!');
    } finally {
        setLoading(false);
    }
  };

  const isLengthValid = password.length >= 6 && password.length <= 20;
  const hasLettersAndNumbers = /(?=.*[a-zA-Z])(?=.*[0-9])/.test(password);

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

            {/* Right Side - Dynamic Form Steps */}
            <div className="md:w-[55%] p-8 sm:p-12 flex flex-col justify-center bg-white relative">
                
                {step === 1 && (
                    <div className="w-full max-w-[360px] mx-auto animate-fadeIn">
                        <h2 className="text-[22px] font-bold text-gray-900 mb-8 tracking-tight">Sign in or create account</h2>
                        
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

                        <form onSubmit={handleStep1}>
                            <input 
                                type="text" 
                                value={email} onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 text-sm border border-gray-300 rounded-md focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] transition-colors mb-5 placeholder-gray-400"
                                placeholder="Enter your email address" 
                            />
                            <button type="submit" className="w-full bg-[#E5430B] text-white py-3 rounded-full font-bold text-sm hover:bg-[#CC3B09] transition-colors shadow-md hover:shadow-lg">
                                Continue
                            </button>
                        </form>
                        <p className="text-center mt-8 text-sm text-gray-600">Already have an account? <Link to="/login" className="text-gray-900 hover:text-[#E5430B] hover:underline font-bold transition-colors">Sign in</Link></p>
                    </div>
                )}

                {step === 2 && (
                    <div className="w-full max-w-[360px] mx-auto animate-fadeIn">
                        <h2 className="text-[22px] font-bold text-gray-900 mb-6 tracking-tight">Which account would you like to create?</h2>
                        
                        <div className="space-y-4 mb-8">
                            <label className={`block border-2 p-4 rounded-xl cursor-pointer transition-all duration-200 ${role === 'buyer' ? 'border-[#E5430B] bg-orange-50/50' : 'border-gray-200 hover:border-gray-300'}`}>
                                <div className="flex items-start gap-3">
                                    <input type="radio" name="role" value="buyer" checked={role === 'buyer'} onChange={() => setRole('buyer')} className="mt-1 w-4 h-4 accent-[#E5430B]" />
                                    <div className="flex-1">
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="font-bold text-gray-900">Buyer</span>
                                            <FaUser className="text-gray-400 text-xl" />
                                        </div>
                                        <p className="text-xs text-gray-500 leading-relaxed">Access over 200 million products from 200,000 suppliers</p>
                                    </div>
                                </div>
                            </label>

                            <label className={`block border-2 p-4 rounded-xl cursor-pointer transition-all duration-200 ${role === 'seller' ? 'border-[#E5430B] bg-orange-50/50' : 'border-gray-200 hover:border-gray-300'}`}>
                                <div className="flex items-start gap-3">
                                    <input type="radio" name="role" value="seller" checked={role === 'seller'} onChange={() => setRole('seller')} className="mt-1 w-4 h-4 accent-[#E5430B]" />
                                    <div className="flex-1">
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="font-bold text-gray-900">Supplier</span>
                                            <FaShopify className="text-gray-400 text-xl" />
                                        </div>
                                        <p className="text-xs text-gray-500 leading-relaxed">Sell your products to 40 million business buyers worldwide<br/><span className="text-[10px] text-gray-400 mt-1 block">* A buyer account will also be created</span></p>
                                    </div>
                                </div>
                            </label>
                        </div>

                        <button 
                            onClick={handleStep2} 
                            disabled={loadingOtp}
                            className="w-full bg-[#E5430B] text-white py-3 rounded-full font-bold text-sm hover:bg-[#CC3B09] transition-colors shadow-md mb-4 disabled:bg-orange-300"
                        >
                            {loadingOtp ? 'Sending Code...' : 'Continue'}
                        </button>
                        <button onClick={() => setStep(1)} disabled={loadingOtp} className="w-full text-center text-sm font-semibold text-gray-500 hover:text-gray-900 transition-colors">
                            Go back
                        </button>
                    </div>
                )}

                {step === 3 && (
                    <div className="w-full max-w-[360px] mx-auto animate-fadeIn">
                        <h2 className="text-[22px] font-bold text-gray-900 mb-2 tracking-tight">Verify your email</h2>
                        <p className="text-sm text-gray-600 mb-8">We've sent an email to <span className="font-bold text-gray-900">{email}</span></p>
                        
                        <form onSubmit={handleStep3}>
                            <input 
                                type="text" 
                                value={otp} onChange={(e) => setOtp(e.target.value)}
                                className="w-full px-4 py-3 tracking-[0.8em] text-center text-2xl font-bold border border-gray-300 rounded-md focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] mb-3 transition-colors placeholder-gray-300"
                                placeholder="------" 
                                maxLength={6}
                            />
                            <p className="text-sm text-gray-500 mb-8">Didn't receive the code? <span className="text-[#E5430B] font-semibold cursor-pointer hover:underline" onClick={handleStep2}>Resend Code</span></p>

                            <button 
                                type="submit" 
                                disabled={verifyingOtp}
                                className="w-full bg-[#E5430B] text-white py-3 rounded-full font-bold text-sm hover:bg-[#CC3B09] transition-colors shadow-md mb-4 disabled:bg-orange-300"
                            >
                                {verifyingOtp ? 'Verifying...' : 'Verify Email'}
                            </button>
                            <button type="button" onClick={() => setStep(2)} disabled={verifyingOtp} className="w-full border border-gray-300 text-gray-700 py-3 rounded-full font-bold text-sm hover:bg-gray-50 transition-colors">
                                Go back
                            </button>
                        </form>
                    </div>
                )}

                {step === 4 && (
                    <div className="w-full max-w-[360px] mx-auto animate-fadeIn">
                        <h2 className="text-[22px] font-bold text-gray-900 mb-6 tracking-tight">Set up your account</h2>
                        
                        <form onSubmit={handleRegister}>
                            <div className="mb-5">
                                <label className="block text-xs text-gray-500 mb-1.5 font-medium">Select country/region</label>
                                <select 
                                    value={country} onChange={(e) => setCountry(e.target.value)}
                                    className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] text-gray-900 bg-white"
                                >
                                    <option value="Bangladesh">Bangladesh</option>
                                    <option value="India">India</option>
                                    <option value="USA">United States</option>
                                </select>
                                <p className="text-[10px] text-gray-400 mt-1.5">Note that your country/region cannot be changed later ⓘ</p>
                            </div>

                            <div className="flex gap-4 mb-5">
                                <div className="flex-1">
                                    <input type="text" required value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="First name *" className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] placeholder-gray-400" />
                                </div>
                                <div className="flex-1">
                                    <input type="text" required value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Last name *" className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] placeholder-gray-400" />
                                </div>
                            </div>

                            <div className="relative mb-4">
                                <input 
                                    type={showPassword ? "text" : "password"} 
                                    required 
                                    value={password} 
                                    onChange={(e) => setPassword(e.target.value)} 
                                    placeholder="Create a password" 
                                    className="w-full px-3 py-2.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] placeholder-gray-400 pr-10" 
                                />
                                <button 
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#E5430B] transition-colors focus:outline-none"
                                >
                                    {showPassword ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
                                </button>
                            </div>

                            <div className="text-[11px] space-y-1.5 mb-8">
                                <p className={`flex items-center gap-1.5 transition-colors ${isLengthValid ? 'text-[#00B050] font-medium' : 'text-gray-500'}`}>
                                    <FaCheck className={isLengthValid ? 'text-[#00B050]' : 'text-gray-300'} size={10} /> 
                                    Your password must be between 6 and 20 characters long
                                </p>
                                <p className={`flex items-center gap-1.5 transition-colors ${hasLettersAndNumbers ? 'text-[#00B050] font-medium' : 'text-gray-500'}`}>
                                    <FaCheck className={hasLettersAndNumbers ? 'text-[#00B050]' : 'text-gray-300'} size={10} /> 
                                    Include at least two of the following: letters, numbers
                                </p>
                                <p className="flex items-center gap-1.5 text-[#00B050] font-medium">
                                    <FaCheck size={10} /> Symbols such as emojis are not supported
                                </p>
                            </div>

                            <button 
                                type="submit" 
                                disabled={loading || !agreeTerms || !isLengthValid} 
                                className="w-full bg-[#E5430B] text-white py-3 rounded-full font-bold text-sm hover:bg-[#CC3B09] transition-colors disabled:bg-orange-300 disabled:cursor-not-allowed mb-4 shadow-md"
                            >
                                {loading ? 'Confirming...' : 'Confirm'}
                            </button>
                            
                            <label className="flex items-start gap-2 text-xs text-gray-500 cursor-pointer">
                                <input 
                                    type="checkbox" 
                                    checked={agreeTerms}
                                    onChange={(e) => setAgreeTerms(e.target.checked)}
                                    className="mt-0.5 w-3.5 h-3.5 accent-[#E5430B] cursor-pointer" 
                                />
                                <span className="leading-snug">I agree to the <span className="underline cursor-pointer hover:text-gray-800 text-gray-600">Free Membership Agreement</span>, <span className="underline cursor-pointer hover:text-gray-800 text-gray-600">Terms of Use</span>, and Privacy Policy. I also agree to receive more information about the platform's products and services.</span>
                            </label>
                        </form>
                    </div>
                )}

            </div>
        </div>
    </div>
  );
};

export default Register;