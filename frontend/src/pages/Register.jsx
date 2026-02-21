import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false); // লোডিং স্টেট
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    // ভ্যালিডেশন
    if (!name || !email || !password) {
      toast.error('Please fill in all fields');
      return;
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    try {
        setLoading(true); // বাটন লোডিং শুরু
        
        // ব্যাকএন্ডে ডাটা পাঠানো হচ্ছে (POST রিকোয়েস্ট)
        const response = await fetch('http://localhost:5000/api/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, email, password }),
        });

        const data = await response.json();

        // যদি ব্যাকএন্ড থেকে সাকসেস মেসেজ আসে
        if (response.ok) {
            toast.success("Account created successfully! 🎉");
            navigate('/login'); // রেজিস্টার হলে লগইন পেজে পাঠিয়ে দেবে
        } else {
            // যদি ইমেইল আগে থেকেই থাকে বা অন্য কোনো এরর আসে
            toast.error(data.message || 'Registration failed');
        }

    } catch (error) {
        toast.error('Server connection failed!');
        console.error(error);
    } finally {
        setLoading(false); // বাটন লোডিং শেষ
    }
  };

  return (
    <div className="container mx-auto py-16 px-4 min-h-[70vh]">
        <div className="max-w-md mx-auto bg-white shadow-lg rounded-lg p-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Sign Up</h2>
            
            <form onSubmit={handleRegister}>
                <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">Name</label>
                    <input 
                        type="text" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                        placeholder="Enter your Name" 
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-gray-700 font-medium mb-2">Email</label>
                    <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                        placeholder="Enter your email" 
                    />
                </div>
                
                <div className="mb-6">
                    <label className="block text-gray-700 font-medium mb-2">Password</label>
                    <input 
                        type="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                        placeholder="Enter your password" 
                    />
                </div>

                <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-primary text-white py-2 rounded-lg font-bold hover:bg-orange-700 transition disabled:bg-gray-400"
                >
                    {loading ? 'Creating Account...' : 'Sign Up'}
                </button>
            </form>

            <div className="text-center mt-4">
                <span className="text-gray-600">Already have an account? </span>
                <Link to="/login" className="text-primary font-bold hover:underline">Login</Link>
            </div>
        </div>
    </div>
  );
};

export default Register;