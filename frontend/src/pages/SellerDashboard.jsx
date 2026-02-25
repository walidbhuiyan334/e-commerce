import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaBoxOpen, FaPlusCircle, FaChartLine, FaShoppingBag, FaEdit, FaTrash, FaSpinner, FaTruck, FaCheckCircle, FaClock } from 'react-icons/fa';

const SellerDashboard = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        if (!user || user.role !== 'seller') {
            toast.error("Access Denied! Only sellers can view this page.");
            navigate('/');
        }
    }, [navigate, user]);

    const [activeTab, setActiveTab] = useState('addProduct');
    const [loading, setLoading] = useState(false);
    
    // My Products State
    const [myProducts, setMyProducts] = useState([]);
    const [loadingProducts, setLoadingProducts] = useState(false);
    
    // Manage Orders State 🚀
    const [sellerOrders, setSellerOrders] = useState([]);
    const [loadingOrders, setLoadingOrders] = useState(false);

    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        name: '', description: '', price: '', category: 'Electronics', stock: '', image: ''
    });

    const resetForm = () => {
        setFormData({ name: '', description: '', price: '', category: 'Electronics', stock: '', image: '' });
        setEditingId(null);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Product Add/Edit
    const handleSubmitProduct = async (e) => {
        e.preventDefault();
        if (!formData.name || !formData.description || !formData.price || !formData.stock || !formData.image) {
            return toast.error("Please fill in all the fields!");
        }

        try {
            setLoading(true);
            const productData = {
                ...formData,
                sellerId: user.id || user._id,
                price: Number(formData.price),
                stock: Number(formData.stock)
            };

            const url = editingId 
                ? `http://localhost:5000/api/products/edit/${editingId}`
                : 'http://localhost:5000/api/products/add';
            const method = editingId ? 'PUT' : 'POST';

            const response = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(productData),
            });

            if (response.ok) {
                toast.success(editingId ? "Product updated successfully! ✏️" : "Product added successfully! 🎉");
                resetForm();
                setActiveTab('myProducts');
            } else {
                toast.error("Failed to process request");
            }
        } catch (error) {
            toast.error("Server connection failed!");
        } finally {
            setLoading(false);
        }
    };

    // Product Delete
    const handleDeleteProduct = async (productId) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this product?");
        if (!confirmDelete) return;

        try {
            const response = await fetch(`http://localhost:5000/api/products/delete/${productId}`, { method: 'DELETE' });
            if (response.ok) {
                toast.success("Product deleted successfully! 🗑️");
                setMyProducts(myProducts.filter(product => product._id !== productId));
            }
        } catch (error) {
            toast.error("Server connection failed!");
        }
    };

    const handleEditClick = (product) => {
        setFormData({
            name: product.name, description: product.description, price: product.price,
            category: product.category, stock: product.stock, image: product.image
        });
        setEditingId(product._id);
        setActiveTab('addProduct'); 
    };

    // 🚀 Order Status Update Function 🚀
    const handleStatusChange = async (orderId, newStatus) => {
        try {
            const response = await fetch(`http://localhost:5000/api/orders/${orderId}/status`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus }),
            });
            
            if (response.ok) {
                toast.success(`Order status updated to ${newStatus}!`);
                setSellerOrders(sellerOrders.map(order => order._id === orderId ? { ...order, status: newStatus } : order));
            } else {
                toast.error("Failed to update status");
            }
        } catch (error) {
            toast.error("Server connection failed!");
        }
    };

    // Fetch Products and Orders
    useEffect(() => {
        const sellerId = user?.id || user?._id;

        const fetchMyProducts = async () => {
            try {
                setLoadingProducts(true);
                const response = await fetch(`http://localhost:5000/api/products/seller/${sellerId}`);
                if (response.ok) setMyProducts(await response.json());
            } catch (error) {
                console.error(error);
            } finally {
                setLoadingProducts(false);
            }
        };

        const fetchSellerOrders = async () => {
            try {
                setLoadingOrders(true);
                const response = await fetch(`http://localhost:5000/api/orders/seller/${sellerId}`);
                if (response.ok) setSellerOrders(await response.json());
            } catch (error) {
                console.error(error);
            } finally {
                setLoadingOrders(false);
            }
        };

        if (activeTab === 'myProducts') fetchMyProducts();
        if (activeTab === 'orders') fetchSellerOrders();
    }, [activeTab]);

    if (!user || user.role !== 'seller') return null; 

    return (
        <div className="min-h-screen bg-[#f2f3f5] flex flex-col md:flex-row">
            
            {/* Sidebar */}
            <aside className="w-full md:w-64 bg-white shadow-md md:min-h-screen flex flex-col shrink-0">
                <div className="p-6 border-b border-gray-100">
                    <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">Seller <span className="text-[#E5430B]">Hub</span></h2>
                    <p className="text-sm text-gray-500 mt-1 font-medium">{user.name}'s Store</p>
                </div>
                <nav className="flex-1 p-4 space-y-2 flex md:flex-col overflow-x-auto md:overflow-hidden">
                    <button onClick={() => { setActiveTab('dashboard'); resetForm(); }} className={`md:w-full flex-shrink-0 flex items-center gap-2 md:gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-colors ${activeTab === 'dashboard' ? 'bg-orange-50 text-[#E5430B]' : 'text-gray-600 hover:bg-gray-50'}`}>
                        <FaChartLine className="text-lg" /> <span className="hidden md:inline">Dashboard</span>
                    </button>
                    <button onClick={() => { setActiveTab('addProduct'); resetForm(); }} className={`md:w-full flex-shrink-0 flex items-center gap-2 md:gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-colors ${activeTab === 'addProduct' ? 'bg-orange-50 text-[#E5430B]' : 'text-gray-600 hover:bg-gray-50'}`}>
                        <FaPlusCircle className="text-lg" /> <span className="hidden md:inline">Add / Edit Product</span>
                    </button>
                    <button onClick={() => { setActiveTab('myProducts'); resetForm(); }} className={`md:w-full flex-shrink-0 flex items-center gap-2 md:gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-colors ${activeTab === 'myProducts' ? 'bg-orange-50 text-[#E5430B]' : 'text-gray-600 hover:bg-gray-50'}`}>
                        <FaBoxOpen className="text-lg" /> <span className="hidden md:inline">My Products</span>
                    </button>
                    <button onClick={() => { setActiveTab('orders'); resetForm(); }} className={`md:w-full flex-shrink-0 flex items-center gap-2 md:gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-colors ${activeTab === 'orders' ? 'bg-orange-50 text-[#E5430B]' : 'text-gray-600 hover:bg-gray-50'}`}>
                        <FaShoppingBag className="text-lg" /> <span className="hidden md:inline">Manage Orders</span>
                    </button>
                </nav>
            </aside>

            <main className="flex-1 p-4 md:p-8 lg:p-10 overflow-y-auto w-full">
                
                {/* Add / Edit Product Section (Ager Code) */}
                {activeTab === 'addProduct' && (
                    <div className="max-w-3xl animate-fadeIn">
                        <div className="mb-6 md:mb-8">
                            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">{editingId ? 'Edit Product' : 'Add New Product'}</h2>
                            <p className="text-gray-500 mt-2 text-sm md:text-base">{editingId ? 'Update the details of your existing product.' : 'Fill in the details below to list a new product in your store.'}</p>
                        </div>
                        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
                            <form onSubmit={handleSubmitProduct} className="space-y-6">
                                <div><label className="block text-sm font-bold text-gray-700 mb-2">Product Name <span className="text-red-500">*</span></label><input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00]" placeholder="Product Name" /></div>
                                <div><label className="block text-sm font-bold text-gray-700 mb-2">Description <span className="text-red-500">*</span></label><textarea name="description" value={formData.description} onChange={handleChange} rows="4" className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] resize-none" placeholder="Description" ></textarea></div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div><label className="block text-sm font-bold text-gray-700 mb-2">Price ($) <span className="text-red-500">*</span></label><input type="number" name="price" value={formData.price} onChange={handleChange} step="0.01" min="0" className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00]" /></div>
                                    <div><label className="block text-sm font-bold text-gray-700 mb-2">Stock <span className="text-red-500">*</span></label><input type="number" name="stock" value={formData.stock} onChange={handleChange} min="0" className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00]" /></div>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Category <span className="text-red-500">*</span></label>
                                        <select name="category" value={formData.category} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] cursor-pointer">
                                            <option value="Electronics">Electronics</option><option value="Fashion">Fashion</option><option value="Home & Kitchen">Home & Kitchen</option><option value="Beauty & Health">Beauty & Health</option><option value="Sports">Sports</option>
                                        </select>
                                    </div>
                                    <div><label className="block text-sm font-bold text-gray-700 mb-2">Image URL <span className="text-red-500">*</span></label><input type="text" name="image" value={formData.image} onChange={handleChange} className="w-full px-4 py-3 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00]" /><p className="text-[11px] text-gray-500 mt-1">Required: Square image (1:1 ratio).</p></div>
                                </div>
                                {formData.image && (<div className="mt-4 p-4 border border-dashed border-gray-300 rounded-lg flex justify-center"><img src={formData.image} alt="Preview" className="w-32 h-32 object-cover rounded" onError={(e) => e.target.style.display = 'none'} /></div>)}
                                <div className="pt-4 border-t border-gray-100 flex gap-4">
                                    <button type="submit" disabled={loading} className="px-8 py-3 bg-[#E5430B] text-white rounded-lg font-bold hover:bg-[#CC3B09] shadow-md disabled:bg-orange-300">{loading ? 'Processing...' : editingId ? 'Update Product' : 'Publish Product'}</button>
                                    {editingId && <button type="button" onClick={() => { resetForm(); setActiveTab('myProducts'); }} className="px-6 py-3 bg-white border border-gray-300 rounded-lg font-bold text-gray-700 hover:bg-gray-50">Cancel</button>}
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* My Products Section (Ager Code) */}
                {activeTab === 'myProducts' && (
                    <div className="animate-fadeIn w-full max-w-6xl mx-auto">
                        <div className="mb-6 flex justify-between items-center"><h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">My Products</h2><button onClick={() => { setActiveTab('addProduct'); resetForm(); }} className="bg-[#E5430B] text-white px-5 py-2.5 rounded-lg font-bold text-sm hover:bg-[#CC3B09] flex items-center gap-2"><FaPlusCircle /> Add New</button></div>
                        {loadingProducts ? (<div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl"><FaSpinner className="animate-spin text-4xl text-[#E5430B] mb-4" /></div>) : myProducts.length === 0 ? (<div className="bg-white rounded-2xl p-16 text-center">No products found</div>) : (
                            <div className="bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse min-w-[700px]">
                                        <thead><tr className="bg-gray-50 text-gray-600 text-[11px] md:text-xs uppercase tracking-wider border-b border-gray-100"><th className="p-4 font-bold">Details</th><th className="p-4 font-bold">Category</th><th className="p-4 font-bold">Price</th><th className="p-4 font-bold text-right">Actions</th></tr></thead>
                                        <tbody className="divide-y divide-gray-100 text-sm">
                                            {myProducts.map(p => (
                                                <tr key={p._id} className="hover:bg-gray-50/50">
                                                    <td className="p-4 flex items-center gap-4"><img src={p.image} alt="" className="w-12 h-12 rounded object-cover" /><div><p className="font-bold line-clamp-1">{p.name}</p><p className="text-xs text-gray-500">Stock: {p.stock}</p></div></td>
                                                    <td className="p-4">{p.category}</td><td className="p-4 font-bold text-[#E5430B]">${p.price.toFixed(2)}</td>
                                                    <td className="p-4 text-right">
                                                        <button onClick={() => handleEditClick(p)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><FaEdit /></button>
                                                        <button onClick={() => handleDeleteProduct(p._id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><FaTrash /></button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* ===================== 🚀 Manage Orders Section 🚀 ===================== */}
                {activeTab === 'orders' && (
                    <div className="animate-fadeIn w-full max-w-6xl mx-auto">
                        <div className="mb-6">
                            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">Manage Orders</h2>
                            <p className="text-gray-500 mt-1 text-sm md:text-base">View and update customer order statuses.</p>
                        </div>

                        {loadingOrders ? (
                            <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
                                <FaSpinner className="animate-spin text-4xl text-[#E5430B] mb-4" />
                                <p className="text-gray-500 font-medium">Loading orders...</p>
                            </div>
                        ) : sellerOrders.length === 0 ? (
                            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 md:p-16 text-center">
                                <FaBoxOpen className="text-6xl text-gray-200 mx-auto mb-4" />
                                <h3 className="text-xl font-bold text-gray-800">No Orders Yet</h3>
                                <p className="text-gray-500 mt-2">You don't have any customer orders at the moment.</p>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                {sellerOrders.map(order => (
                                    <div key={order._id} className="bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 overflow-hidden">
                                        {/* Order Header */}
                                        <div className="bg-gray-50 border-b border-gray-100 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                                            <div className="flex gap-6 text-sm">
                                                <div><p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Order ID</p><p className="font-bold text-gray-900">#{order._id.slice(-6)}</p></div>
                                                <div><p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Date</p><p className="font-bold text-gray-900">{new Date(order.createdAt).toLocaleDateString()}</p></div>
                                                <div><p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Total</p><p className="font-bold text-[#E5430B]">${order.totalAmount.toFixed(2)}</p></div>
                                            </div>
                                            
                                            {/* Status Dropdown */}
                                            <div className="flex items-center gap-3">
                                                <span className="text-sm font-bold text-gray-700">Status:</span>
                                                <select 
                                                    value={order.status}
                                                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                                    className={`text-sm font-bold rounded-lg px-3 py-2 border cursor-pointer outline-none focus:ring-2 focus:ring-orange-200 transition-colors
                                                        ${order.status === 'Pending' ? 'bg-orange-50 text-orange-700 border-orange-200' : 
                                                          order.status === 'Processing' ? 'bg-blue-50 text-blue-700 border-blue-200' : 
                                                          order.status === 'Shipped' ? 'bg-purple-50 text-purple-700 border-purple-200' : 
                                                          order.status === 'Delivered' ? 'bg-green-50 text-green-700 border-green-200' : 
                                                          'bg-red-50 text-red-700 border-red-200'}`}
                                                >
                                                    <option value="Pending">Pending</option>
                                                    <option value="Processing">Processing</option>
                                                    <option value="Shipped">Shipped</option>
                                                    <option value="Delivered">Delivered</option>
                                                    <option value="Cancelled">Cancelled</option>
                                                </select>
                                            </div>
                                        </div>

                                        {/* Customer Details & Items */}
                                        <div className="p-5 flex flex-col md:flex-row gap-6">
                                            <div className="md:w-1/3 border-r border-gray-100 pr-4">
                                                <h4 className="text-sm font-bold text-gray-900 mb-3 border-b pb-2">Customer Details</h4>
                                                <p className="text-sm text-gray-700 font-medium">{order.shippingAddress.fullName}</p>
                                                <p className="text-sm text-gray-500 mt-1">{order.shippingAddress.phone}</p>
                                                <p className="text-sm text-gray-500 mt-1">{order.shippingAddress.address}, {order.shippingAddress.city} - {order.shippingAddress.postalCode}</p>
                                                <p className="text-xs font-bold text-gray-400 mt-3 uppercase tracking-wider">Payment: {order.paymentMethod}</p>
                                            </div>
                                            
                                            <div className="md:w-2/3">
                                                <h4 className="text-sm font-bold text-gray-900 mb-3 border-b pb-2">Order Items</h4>
                                                <div className="space-y-3">
                                                    {order.items.map((item, index) => (
                                                        <div key={index} className="flex items-center gap-4 text-sm">
                                                            <img src={item.image} alt={item.name} className="w-12 h-12 rounded object-cover border border-gray-200" />
                                                            <div className="flex-1">
                                                                <p className="font-bold text-gray-800 line-clamp-1">{item.name}</p>
                                                                <p className="text-gray-500">Qty: {item.qty} × ${item.price}</p>
                                                            </div>
                                                            <div className="font-bold text-gray-900">${(item.qty * item.price).toFixed(2)}</div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* Dashboard Tab */}
                {activeTab === 'dashboard' && (
                    <div className="animate-fadeIn">
                        <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Dashboard Overview</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 border-l-4 border-l-orange-500">
                                <p className="text-gray-500 text-sm font-bold uppercase tracking-wider mb-2">Total Products</p>
                                <p className="text-3xl font-extrabold text-gray-900">{myProducts.length}</p>
                            </div>
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 border-l-4 border-l-blue-500">
                                <p className="text-gray-500 text-sm font-bold uppercase tracking-wider mb-2">Total Orders</p>
                                <p className="text-3xl font-extrabold text-gray-900">{sellerOrders.length}</p>
                            </div>
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 border-l-4 border-l-green-500">
                                <p className="text-gray-500 text-sm font-bold uppercase tracking-wider mb-2">Delivered</p>
                                <p className="text-3xl font-extrabold text-gray-900">
                                    {sellerOrders.filter(o => o.status === 'Delivered').length}
                                </p>
                            </div>
                        </div>
                    </div>
                )}

            </main>
        </div>
    );
};

export default SellerDashboard;