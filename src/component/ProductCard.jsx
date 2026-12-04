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

    let cardStyle = {
        border: "2px solid black",
        borderRadius: "10px",
        width: "250px",
        padding: "15px",
        textAlign: "center",
        backgroundColor: "white",
        boxShadow: "2px 2px 8px gray"
    };

    return (
        <div style={cardStyle}>

            <h3>Id: {id}</h3>

            <img
                src={image}
                alt={title}
                height="180"
                width="180"
                style={{ objectFit: "contain" }}
            />

            <h3>{title}</h3>

            <h3>Price: ${price}</h3>

            <p>{description}</p>

            <h4>Category: {category}</h4>

            <h4>Rating: ⭐ {rating}</h4>

            <h4>Count: {count}</h4>

        </div>
    );
}

export default ProductCard;