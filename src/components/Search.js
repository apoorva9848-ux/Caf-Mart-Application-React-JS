import React from 'react'
import ProductCard from './ProductCard';
import UserHeader from './UserHeader';
import { useState, useEffect } from 'react'
import axios from 'axios'
// import { proSlice } from '../slices/proSlice'
function Regular() {
    // let { proObj, isError, isLoading, isSuccess, errMsg } = useSelector(state => state.user)
    const [products, setProducts] = useState([]);

    // const fetchData = async () => {
    //     let response = await axios.get("http://localhost:4005/proapi/getproducts/");
    //     setProducts(response.data);
    //     console.log("Products -------->> ", response);
    // };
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
    const regularItems = products.filter(products => products.Category == 'flavour');
    return (

        <div>
            <UserHeader />
            <div className='row p-3'>
                {/* <center><h2 className='subtitle2'>Flavoured Coffee</h2></center> */}
            </div>
            <div className='row row-cols-lg-4 row-cols-md-2 p-4 pt-4 pb-3'>
                {regularItems.map((products) => (
                    <div className='col p-2'>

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

export default Regular