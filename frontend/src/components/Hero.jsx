import React from 'react';

const Hero = () => {
  const categories = [
    "Electronic Accessories",
    "Home & Lifestyle",
    "Health & Beauty",
    "Watches, Bags, Jewellery",
    "Babies & Toys",
    "Groceries & Pets",
    "Automotive & Motorbike",
    "Sports & Outdoors"
  ];

  return (
    <div className="bg-white container mx-auto px-4 pt-4 pb-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        {/* Left Side: Categories (Daraz Style Sidebar) */}
        <div className="hidden md:block col-span-1 border-r border-gray-200 pr-4">
          <ul className="space-y-2">
            {categories.map((category, index) => (
              <li key={index} className="text-gray-600 hover:text-primary cursor-pointer text-sm font-medium transition duration-200">
                {category}
              </li>
            ))}
          </ul>
        </div>

        {/* Right Side: Hero Banner/Slider */}
        <div className="col-span-1 md:col-span-3 bg-gray-200 relative overflow-hidden rounded-md h-[300px] flex items-center justify-center">
            {/* এখানে আমরা পরে স্লাইডার ইমেজ বসাবো, আপাতত একটি ডামি টেক্সট */}
            <div className="text-center">
                <h2 className="text-4xl font-bold text-gray-800 mb-2">Big Sale Offer!</h2>
                <p className="text-xl text-gray-600">Up to 50% Off on Electronics</p>
                <button className="mt-4 px-6 py-2 bg-primary text-white font-bold rounded hover:bg-orange-600 transition">
                    Shop Now
                </button>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Hero;