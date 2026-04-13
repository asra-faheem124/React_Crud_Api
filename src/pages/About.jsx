import React, { useEffect, useState } from 'react'
import { PostService } from '../services/PostService'
import { Card } from '../components/Card'

export default function About() {
    const [post, setpost] = useState([])
    const services = new PostService()

    async function getAllPosts() {
        try {
            const response = await services.getAllPosts()
            setpost(response.posts)

        } catch (error) {
            console.error("Error fetching data:", error);

        }
    }

    useEffect(() => {
        getAllPosts()
    }, [])
    return (
        <div>     
            <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {post.map((item, index) => (
                    <Card
                        key={index}
                        title={item.title}
                        description={item.body}
                    />
                ))}
            </div>
        </div>
        </div>
    )
}
