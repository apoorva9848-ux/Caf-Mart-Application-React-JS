import { useState, useEffect } from "react";
function Products() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch('/getproducts')
            .then(response => response.json())
            .then(data => setProducts(data.payload))
            .catch(error => console.error('Failed to fetch products:', error));
    }, []);

    return (
        <div>
            <h1>Products</h1>
            <ul>
                {products.map(product => (
                    <li key={product._id}>
                        <h2>{product.title}</h2>
                        <p>{product.price}</p>
                        <p>{product.Category}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Products;
