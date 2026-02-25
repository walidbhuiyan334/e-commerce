import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import ProductDetail from './pages/ProductDetail';
import { Toaster } from 'react-hot-toast';
import Shop from './pages/Shop';
import ProtectedRoute from './components/ProtectedRoute';
import SellerDashboard from './pages/SellerDashboard';
import MyOrders from './pages/MyOrders';
import Invoice from './components/Invoice';


function App() {
  return (
    <BrowserRouter>
      <Navbar />
      {/* টোস্টারটি এখানে বসিয়ে দিন যাতে সব পেজে কাজ করে */}
      <Toaster position="bottom-center" /> 
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route 
    path="/checkout" 
    element={
        <ProtectedRoute>
            <Checkout />
        </ProtectedRoute>
    } 
/>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/dashboard" element={<SellerDashboard />} />
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/invoice" element={<Invoice />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;