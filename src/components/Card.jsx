import React from "react";
import { Link } from "react-router-dom";

export const Card = ({ image, title, description, id, onDelete }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 w-full max-w-xs mx-auto">
      {/* Product Image */}
      <div className="relative h-64 bg-gray-200">
        <img src={image} alt="Product" className="w-full h-full object-cover" />
        <span className="absolute top-3 left-3 bg-red-500 text-white text-xs px-2 py-1 rounded">
          Sale
        </span>
      </div>

      {/* Product Details */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">{title}</h3>

        <p className="text-gray-500 text-sm mb-3">{description}</p>
      </div>

      <div className="p-4">
        <Link to={`/edit-product/${id}`}>
          <button className="bg-yellow-500 text-white px-3 py-1 rounded">
            Edit
          </button>
        </Link>
        <button
          onClick={() => onDelete(id)}
          className="bg-red-500 text-white px-3 py-1 rounded ml-2"
        >
          Delete
        </button>
      </div>
    </div>
  );
};
