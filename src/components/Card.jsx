import React from 'react';

export const Card = ({image , title,description}) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 w-full max-w-xs mx-auto">
      {/* Product Image */}
      <div className="relative h-64 bg-gray-200">
        <img
          src={image}
          alt="Product"
          className="w-full h-full object-cover"
        />
        <span className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded">
          Sale
        </span>
      </div>

      {/* Product Details */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">
          {title}
        </h3>
        
        <p className="text-gray-500 text-sm mb-3">
         {description}
        </p>

        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="flex text-yellow-400">
            <span>★★★★☆</span>
          </div>
          <span className="text-gray-400 text-sm ml-1">(24 reviews)</span>
        </div>

        {/* Price and Button */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-gray-900">$299</span>
            <span className="text-gray-400 line-through text-sm ml-2">$399</span>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};