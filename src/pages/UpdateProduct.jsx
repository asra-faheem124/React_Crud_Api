import React, { useEffect, useState } from "react";
import { ProductService } from "../services/ProductService";
import { useParams } from "react-router-dom";

export const UpdateProduct = () => {
  const services = new ProductService();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  // fetch existing product data
  useEffect(() => {
    const getSingleProduct = async () => {
      const response = await services.getSingleProduct(id);
      if (response) {
        setFormData({
          title: response.title,
          description: response.description,
        });
      }
    };
    getSingleProduct();
  }, [id]);

  // handle change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // handle update
  const handleUpdate = async (e) => {
    e.preventDefault();
    const response = await services.updateProduct(id, formData);
    if (response) {
      console.log("Updated: ", response);
    } else {
      console.log("Update Failed!");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow">
      <h2 className="text-xl font-bold mb-4">Edit Product</h2>

      <form onSubmit={handleUpdate}>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="w-full mb-3 p-2 border"
        />

        <input
          type="text"
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="w-full mb-3 p-2 border"
        />

        <button className="bg-blue-500 text-white px-4 py-2">
          Update Product
        </button>
      </form>
    </div>
  );
};
