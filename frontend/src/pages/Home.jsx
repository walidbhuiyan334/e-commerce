import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setProducts } from '../redux/productSlice'; // Action import
//import { mockData } from '../assets/mockData'; // আপনার ডামি ডাটা লাগবে
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const dispatch = useDispatch();
  // Redux থেকে সরাসরি ফিল্টার করা ডাটা আনা হচ্ছে
  const products = useSelector(state => state.product.filteredData);

  // ডামি ডাটা (আপনি চাইলে এটা আলাদা ফাইল mockData.js এ রাখতে পারেন)
  const dummyProducts = [
  {
    id: 1,
    image: "https://raw.githubusercontent.com/KaziNizam2002/Project-Image/main/watch.jpg",
    name: "Luxury Men's Watch",
    price: 120.00,
    category: "Watch"
  },
  {
    id: 2,
    image: "https://raw.githubusercontent.com/KaziNizam2002/Project-Image/main/headphone.jpg",
    name: "Wireless Headphones",
    price: 59.99,
    category: "Electronics"
  },
  {
    id: 3,
    image: "https://raw.githubusercontent.com/KaziNizam2002/Project-Image/main/bag.jpg",
    name: "Fashion Backpack",
    price: 35.50,
    category: "Bag"
  },
  {
    id: 4,
    image: "https://raw.githubusercontent.com/KaziNizam2002/Project-Image/main/camera.jpg",
    name: "DSLR Camera 4K",
    price: 450.00,
    category: "Camera"
  },
  {
    id: 5,
    image: "https://raw.githubusercontent.com/KaziNizam2002/Project-Image/main/shoes.jpg",
    name: "Running Shoes",
    price: 80.00,
    category: "Shoes"
  }
];

  useEffect(() => {
    // পেজ লোড হলে ডাটা Redux এ পাঠানো হচ্ছে
    dispatch(setProducts(dummyProducts));
  }, [dispatch]);

  return (
    <div>
      <Hero />
      
      <div className="container mx-auto px-4 py-12">
          <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-gray-800">Top Selling Products</h2>
              <p className="text-gray-600">Grab the best deals before they are gone!</p>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {products.length > 0 ? (
                 products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                 ))
              ) : (
                 <div className="col-span-full text-center text-gray-500">
                    No products found matching your search.
                 </div>
              )}
          </div>
      </div>
    </div>
  );
};

export default Home;