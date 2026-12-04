
import { useEffect, useState } from "react";
import ProductCard from "../component/ProductCard";

function UseEffetctEx() {

    // State to store product details
    let [productData, setProductData] = useState([]);

    // State to store search input
    let [searchProduct, setSearchProduct] = useState("");

    // State to handle loading
    let [loading, setLoading] = useState(true);

    // State to handle errors
    let [error, setError] = useState("");

    // Fetch product details from API
    useEffect(() => {

        fetch("https://fakestoreapi.com/products")

            .then((resp) => {
                if (!resp.ok) {
                    throw new Error("Unable to fetch products");
                }

                return resp.json();
            })

            .then((data) => {
                setProductData(data);
            })

            .catch((error) => {
                console.log(error);
                setError(error.message);
            })

            .finally(() => {
                setLoading(false);
            });

    }, []);

    // Filter products based on title
    let filterProduct = productData.filter((d) => {
        return d.title.toLowerCase().includes(searchProduct.toLowerCase());
    });

    return (
        <div className="shop-container">

            {/* Header section */}

            <header className="shop-header">
                <h1>SHOPZONE</h1>
                <p>Discover products you'll love!</p>
            </header>

            {/* Search section */}

            <div className="search-section">

                <h2>Explore Our Products</h2>

                <input
                    type="text"
                    placeholder="Search products..."
                    value={searchProduct}
                    onChange={(e) => {
                        setSearchProduct(e.target.value);
                    }}
                    className="search-input"
                />

            </div>

            {/* Product display section */}

            <div className="product-container">

                {loading ? (

                    <h2>Loading Products...</h2>

                ) : error ? (

                    <h2>{error}</h2>

                ) : filterProduct.length > 0 ? (

                    filterProduct.map((d) => (

                        <ProductCard
                            key={d.id}
                            id={d.id}
                            title={d.title}
                            price={d.price}
                            description={d.description}
                            category={d.category}
                            image={d.image}
                            rating={d.rating.rate}
                            count={d.rating.count}
                        />

                    ))

                ) : (

                    <h2>No Products Found...</h2>

                )}

            </div>

        </div>
    );
}

export default UseEffetctEx;
