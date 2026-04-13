import React, { useEffect, useState } from 'react';
import { Card } from '../components/Card';
import { ProductService } from '../services/ProductService';

export const Home = () => {
    const [products, setproducts] = useState([])
    const services = new ProductService()

    async function getAllTAsk() {
        try {
            const response = await services.getAllProducts()
            console.log("FULL RESPONSE:", response)
            setproducts(response.products)
            console.log(response.products)
        } catch (e) {
            console.error("Error fetching data:", e);

        }
    }

    useEffect(() => {
        getAllTAsk()
    }, [])

    return (
        <>
            <div className="text-center py-10 bg-gray-100">
                <h1 className="text-3xl font-bold text-gray-800">Home Page</h1>
                <p className="text-gray-600 mt-2">The products page</p>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {products.map((item, index) => (
                        <Card
                            key={index}
                            image={item.images[0]}
                            title={item.title}
                            description={item.description}
                        />
                    ))}
                </div>
            </div>
        </>
    );
};