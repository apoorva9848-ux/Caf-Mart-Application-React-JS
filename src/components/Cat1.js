import React from 'react'
import catimg1 from '../images/catimg1.jpg'
import catimg2 from '../images/catimg2.jpg'
import catimg3 from '../images/catimg3.jpg'
import catimg4 from '../images/catimg4.jpg'
import ProductCard from './ProductCard';
import UserHeader from './UserHeader'
function Cat1() {
    const products = [
        {
            id: 1,
            title: 'Product 1',
            description: 'Description of Product 1',
            price: 10.99,
            image: catimg1,
        },
        {
            id: 2,
            title: 'Product 2',
            description: 'Description of Product 2',
            price: 19.99,
            image: catimg2,
        },
        {
            id: 3,
            title: 'Product 1',
            description: 'Description of Product 1',
            price: 10.99,
            image: catimg3,
        },
        {
            id: 4,
            title: 'Product 2',
            description: 'Description of Product 2',
            price: 19.99,
            image: catimg4,
        },
    ];
    return (
        <div>
            <UserHeader />
            <div className='row p-3'><center><h2>Regular Coffee</h2></center>
            </div>
            <div className='row p-3'>
                {/* <div className='col'> */}
                {/* Loop through the products array and render a ProductCard for each item */}
                {products.map((product) => (
                    <div className='col'>
                        <ProductCard
                            key={product.id}
                            title={product.title}
                            description={product.description}
                            price={product.price}
                            image={product.image}
                        />
                    </div>
                ))}
                {/* </div> */}
            </div>
        </div>
    )
}

export default Cat1