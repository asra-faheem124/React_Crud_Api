import React, { useState } from "react";
import { ProductService } from "../services/ProductService";

export const AddProduct = () => {
  const services = new ProductService();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  // handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    const response = await services.addProduct(formData);
    console.log("Added: ", response);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow">
      <h2 className="text-xl font-bold mb-4">Add Product</h2>

      <form onSubmit={handleAddProduct}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          className="w-full mb-3 p-2 border"
          onChange={handleChange}
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          className="w-full mb-3 p-2 border"
          onChange={handleChange}
        />
        <button className="bg-blue-500 text-white px-4 py-2">
          Add Product
        </button>
      </form>
    </div>
  );
};
