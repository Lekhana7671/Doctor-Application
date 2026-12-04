
function ProductCard({
    id = "-----",
    title = "-----",
    price = "-----",
    description = "-----",
    category = "-----",
    image = "-----",
    rating = "-----",
    count = "-----"
}) {
    return (
        <div className="product-card">

            <div className="product-image">
                <img src={image} alt={title} />
            </div>

            <div className="product-details">

                <p className="product-category">{category}</p>

                <h3 className="product-title">{title}</h3>

                <p className="product-description">
                    {description}
                </p>

                <h2 className="product-price">
                    ${price}
                </h2>

                <div className="product-rating">
                    ⭐ {rating} <span>({count} reviews)</span>
                </div>

                <button className="cart-btn">
                    Add to Cart
                </button>

            </div>

        </div>
    );
}

export default ProductCard;
