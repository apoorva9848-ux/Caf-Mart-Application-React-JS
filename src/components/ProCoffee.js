import React from 'react'
import ProductCard from './ProductCard';
import UserHeader from './UserHeader';
import { useState, useEffect } from 'react'
import axios from 'axios'

function ProCoffee() {
    const [products, setProducts] = useState([]);
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get('http://localhost:4005/proapi/getproducts/');
                console.log("Products -------->> ", response);
                setProducts(response.data.payload);
            } catch (error) {
                console.error(error);
            }
        };

        fetchProducts();
    }, []);
    const ProCoffeeItems = products.filter(products => products.Category === 'products');
    return (

        <div>
            <UserHeader />
            <div className='row pt-3'><center><h2 className='subtitle2'>Coffee Products</h2></center>
            </div>
            <div className='row row-cols-lg-4 row-cols-md-2 p-4 pt-4 '>
                {/* Loop through the products array and render a ProductCard for each item */}
                {ProCoffeeItems.map((products) => (
                    <div className='col pt-4 pb-4'>

                        <ProductCard
                            key={products.pid}
                            title={products.title}
                            description={products.Discription}
                            price={products.price}
                            image={products.img}
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ProCoffee