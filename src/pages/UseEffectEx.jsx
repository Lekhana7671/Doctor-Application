import { useEffect, useState } from "react";
import ProductCard from "../component/ProductCard";

function UseEffetctEx() {

    let [productData, setProductData] = useState([]);

    let [searchProduct, setSearchProduct] = useState("");

    useEffect(() => {

        fetch("https://fakestoreapi.com/products")

            .then((resp) => resp.json())

            .then((data) => {
                setProductData(data);
            })

            .catch((error) => console.log(error));

    }, []);

    // Filtering products based on title

    let filterProduct = productData.filter((d) => {
        return d.title.toLowerCase().includes(searchProduct.toLowerCase());
    });

    // Container styling

    let container = {
        display: "flex",
        justifyContent: "flex-start",
        flexWrap: "wrap",
        gap: "20px",
        margin: "22px"
    };

    return (
        <div>

            <center>
                <h2>Search for Products</h2>

                <input
                    type="text"
                    name="search"
                    placeholder="Enter product name..."
                    onChange={(e) => {
                        setSearchProduct(e.target.value);
                    }}
                    style={{
                        padding: "10px",
                        width: "30%",
                        borderRadius: "8px",
                        border: "2px solid black"
                    }}
                />
            </center>

            <div style={container}>

                {filterProduct.length > 0 ? (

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

                    <h1>No Product Found...</h1>

                )}

            </div>

        </div>
    );
}

export default UseEffetctEx;