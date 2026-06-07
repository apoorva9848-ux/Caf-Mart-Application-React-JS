import React from 'react'
import catimg1 from '../images/catimg1.jpg'
import catimg2 from '../images/catimg2.jpg'
import catimg3 from '../images/catimg3.jpg'
import catimg4 from '../images/catimg4.jpg'
import UserHeader from './UserHeader'
import ProductCard from './ProductCard';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react'
import axios from 'axios'

function UDashborad() {

    const [products, setProducts] = useState([]);

    useEffect(() => {
        // Fetch products from the backend when the component mounts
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
    const regularItems = products.filter(products => products.Featured == 'Yes');

    return (

        <div>
            <UserHeader />
            <div className="row"><h2 className="subtitle"><center>CATEGORIES</center></h2></div>
            <div className='row row-cols-lg-4 row-cols-md-2 p-4 pt-4 '>
                <div className='col'>
                    <img src={catimg1} alt="Image" className="rounded-circle cat d-block mx-auto p-2" /><br />
                    <h4 className="text-center">
                        <Link className='nav-link bt-tt1' to='/regular' style={{ color: '#76581b' }}>Regular Coffee</Link>
                    </h4>
                </div>
                <div className='col'>
                    <img src={catimg2} alt="Image" className="rounded-circle cat d-block mx-auto p-2" /><br />
                    <h4 className="text-center">
                        <Link className='nav-link bt-tt1' to='/flavour' style={{ color: '#76581b' }}>Flavoured Coffee</Link>
                    </h4>
                </div>

                <div className='col'>
                    <img src={catimg3} alt="Image" className="rounded-circle cat d-block mx-auto p-2" /><br />
                    <h4 className="text-center">
                        <Link className='nav-link bt-tt1' to='/procoffee' style={{ color: '#76581b' }}>Coffee Products</Link>
                    </h4>
                </div>
                <div className='col'>
                    <img src={catimg4} alt="Image" className=" rounded-circle cat d-block mx-auto p-2" /><br />
                    <h4 className="text-center">
                        <Link className='nav-link bt-tt1' to='/equipment' style={{ color: '#76581b' }}>Coffee Equipment</Link>
                    </h4>
                </div>

            </div>
            <div className="row p-2"><h3 className="subtitle"><center>FEATURED PRODUCTS</center></h3></div>
            <div className='row row-cols-lg-4 row-cols-md-2 p-4 pt-4 pb-3'>
                {/* Loop through the products array and render a ProductCard for each item */}
                {regularItems.map((products) => (
                    <div className='col'>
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
            <br />
            <br />
            <br />
            <div className="row pt-4 pt-2 d-block mx-auto">
                <center>
                    <b>
                        <Link className="nav-link bt-tt1 d-block mx-auto" to='/viewallproducts' style={{ color: '#76581b' }}>VIEW ALL PRODUCTS</Link>
                    </b>
                </center>
            </div>
        </div >
    )
}

// style={{ background: "#76581b", color: '#d2ba96' }}

export default UDashborad