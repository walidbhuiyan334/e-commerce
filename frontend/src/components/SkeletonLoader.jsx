import React from 'react';

const SkeletonLoader = () => {
    return (
        <div className="bg-white rounded-xl p-3 border border-gray-100 animate-pulse">
            <div className="bg-gray-200 aspect-[4/5] rounded-lg mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
            <div className="h-6 bg-gray-200 rounded w-1/3"></div>
        </div>
    );
};

export default SkeletonLoader;