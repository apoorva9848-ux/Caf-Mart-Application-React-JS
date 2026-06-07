import React from 'react'
import { ImSearch } from 'react-icons/im'
import { useSelector } from "react-redux";
import { useState } from 'react'
import axios from 'axios'
import ProductCard from './ProductCard';

function UserHeader() {
    let { userObj } = useSelector(state => state.user)
    const [searchTerm, setSearchTerm] = useState('');
    const [searchResults, setSearchResults] = useState([]);

    const handleSearch = async () => {
        try {
            const response = await axios.get(`http://localhost:4005/proapi/getproduct/${searchTerm}`);
            setSearchResults(response.data.payload);
        } catch (error) {
            console.error('Error fetching search results:', error);
        }
    };
    return (
        <div className="row p-2">
            <div className='col pt-2'>
                <h1 className="ps-5 user pb-3">Hello ! {userObj.username} ...</h1>
            </div>
            <div className='col pt-1'>
                <div class="input-group mb-3 pe-5 pt-2">
                    <input type="text" class="form-control" placeholder="Search" aria-label="Recipient's username" aria-describedby="basic-addon2" value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)} />
                    <div class="input-group-append">
                        <button class="btn " type="button" style={{ background: "#76581b", color: '#d2ba96' }} onClick={handleSearch}><ImSearch /></button>
                    </div>
                </div>
            </div>
            <div>
                {searchResults.map((products) => (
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

export default UserHeader