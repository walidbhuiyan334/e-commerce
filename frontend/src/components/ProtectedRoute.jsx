import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    // লোকাল স্টোরেজ থেকে চেক করছি ইউজার লগইন করা আছে কিনা
    const user = JSON.parse(localStorage.getItem('user'));

    // যদি ইউজার না থাকে (লগইন করা না থাকে), তাহলে সরাসরি Login পেজে পাঠিয়ে দেবে
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // যদি ইউজার থাকে, তাহলে তাকে তার কাঙ্ক্ষিত পেজে (যেমন: Checkout) যেতে দেবে
    return children;
};

export default ProtectedRoute;