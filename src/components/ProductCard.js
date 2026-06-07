
const ProductCard = ({ title, description, price, image }) => {
    // Render the product card component with the provided data
    return (
        <div className="product-card d-block mx-auto pt-4" style={{ width: "260px", height: "360px" }}>
            <center>
                <img src={image} alt={title} className="catimg" style={{ height: '160px', width: 'auto' }} />
                <hr />
                <h3 className="">{title}</h3>
                <p>{description}</p>
                <p>₹ {price}</p>
                <button className="btn btn-outline" style={{ background: "#76581b", color: '#d2ba96' }}>Add to Cart</button>
            </center>
        </div>
    );
};

export default ProductCard