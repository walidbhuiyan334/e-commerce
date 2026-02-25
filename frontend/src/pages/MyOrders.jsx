import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaBoxOpen, FaCheckCircle, FaClock, FaTruck, FaShoppingBag, FaSpinner, FaTimes } from 'react-icons/fa';
import toast from 'react-hot-toast';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // লোকাল স্টোরেজ থেকে ইউজারের তথ্য নিচ্ছি
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) {
        setLoading(false);
        return;
      }
      try {
        const userId = user.id || user._id;
        // ব্যাকএন্ড API থেকে অর্ডার ডাটা ফেচ করা
        const response = await fetch(`http://localhost:5000/api/orders/user/${userId}`);
        const data = await response.json();

        if (response.ok) {
          setOrders(data);
        } else {
          toast.error(data.message || "Failed to fetch orders");
        }
      } catch (error) {
        toast.error("Server connection failed!");
        console.error("Fetch orders error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // তারিখ সুন্দর করে দেখানোর ফাংশন
  const formatDate = (dateString) => {
    const options = { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // স্ট্যাটাস অনুযায়ী ব্যাজ কালার
  const getStatusBadge = (status) => {
    const statusClasses = {
      'Delivered': { bg: 'bg-green-100', text: 'text-green-700', icon: <FaCheckCircle /> },
      'Processing': { bg: 'bg-blue-100', text: 'text-blue-700', icon: <FaClock /> },
      'Shipped': { bg: 'bg-purple-100', text: 'text-purple-700', icon: <FaTruck /> },
      'Cancelled': { bg: 'bg-red-100', text: 'text-red-700', icon: <FaTimes /> },
      'Pending': { bg: 'bg-orange-100', text: 'text-orange-700', icon: <FaBoxOpen /> }
    };

    const currentStatus = statusClasses[status] || statusClasses['Pending'];

    return (
      <span className={`flex items-center gap-1.5 px-3 py-1 ${currentStatus.bg} ${currentStatus.text} rounded-full text-xs font-bold shadow-sm`}>
        {currentStatus.icon} {status || 'Pending'}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-gray-50">
        <FaSpinner className="animate-spin text-4xl text-[#E5430B] mb-4" />
        <p className="text-gray-500 font-medium">Loading your orders...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 font-poppins">My Orders</h1>
          <p className="text-gray-500 mt-2">Track, return, or buy things again.</p>
        </div>

        {/* Orders List */}
        {orders.length > 0 ? (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order._id} className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                
                {/* Order Meta Data */}
                <div className="bg-gray-50 border-b border-gray-200 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm">
                    <div>
                      <p className="text-gray-500 font-medium mb-0.5 uppercase text-[11px] tracking-wider">Order Placed</p>
                      <p className="text-gray-900 font-bold">{formatDate(order.createdAt)}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 font-medium mb-0.5 uppercase text-[11px] tracking-wider">Total Amount</p>
                      <p className="text-[#E5430B] font-extrabold">৳{order.totalAmount.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 font-medium mb-0.5 uppercase text-[11px] tracking-wider">Order ID</p>
                      <p className="text-gray-900 font-bold uppercase tracking-wider">#{order._id.slice(-8)}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    {getStatusBadge(order.status)}
                    <button 
                      onClick={() => navigate('/invoice', { state: { order } })}
                      className="text-sm font-bold text-[#E5430B] hover:text-white border border-[#E5430B] hover:bg-[#E5430B] px-4 py-1.5 rounded-md transition-all duration-300"
                    >
                      View Invoice
                    </button>
                  </div>
                </div>

                {/* Items in Order */}
                <div className="p-6">
                  <div className="space-y-6">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex flex-col sm:flex-row sm:items-center gap-6 pb-6 border-b border-gray-100 last:border-b-0 last:pb-0">
                        <div className="w-24 h-24 flex-shrink-0 bg-gray-50 rounded-lg border border-gray-200 overflow-hidden">
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            className="w-full h-full object-cover"
                          />
                        </div>
                        
                        <div className="flex-1">
                          <h3 className="text-base font-bold text-gray-900 line-clamp-2">{item.name}</h3>
                          <p className="text-gray-500 text-sm mt-1">Qty: <span className="font-bold text-gray-700">{item.qty}</span></p>
                          <p className="text-gray-900 font-bold text-lg mt-2">৳{item.price.toFixed(2)}</p>
                        </div>

                        <div className="flex sm:flex-col gap-3 sm:w-48">
                          <button className="w-full bg-[#E5430B] text-white py-2 rounded-md font-bold text-sm hover:bg-[#CC3B09] transition-colors shadow-sm">
                            Buy it again
                          </button>
                          <button className="w-full bg-white border border-gray-300 text-gray-700 py-2 rounded-md font-bold text-sm hover:bg-gray-50 transition-colors shadow-sm">
                            Track package
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 py-16 px-4 text-center">
            <div className="w-20 h-20 bg-orange-100 text-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <FaShoppingBag className="text-3xl" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No orders yet</h2>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">You haven't placed any orders yet. Start shopping and find great deals!</p>
            <Link to="/" className="inline-block bg-[#E5430B] text-white px-8 py-3 rounded-md font-bold hover:bg-[#CC3B09] transition-colors shadow-md hover:shadow-lg">
              Start Shopping
            </Link>
          </div>
        )}

      </div>
    </div>
  );
};

export default MyOrders;