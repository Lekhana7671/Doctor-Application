import { useEffect, useState } from "react"
import ProductCard from "../component/ProductCard"

function UseEffetctEx(){
    let [productData, setproductData]=useState({})
    useEffect(()=>{
        fetch("https://fakestoreapi.com/products")
            .then((resp) => (resp.json()))
            .then((data) => {setproductData(data)})
            .catch((error) => (console.log(error)))
    },[])
    console.log(productData)
    return(
        <div>
            {productData.length > 0 ? (productData.map((d) => (
                <ProductCard
                    key = {d.id}
                    id = {d.id}
                    title = {d.title}
                    price = {d.price}
                    description = {d.description}
                    category = {d.category}
                    image = {d.image}
                    rating = {d.rating.rate}
                    count = {d.rating.count}
                />
            ))) : <h1 align='center'>Product Details Loading ...</h1>}

        </div>
    )
}
export default UseEffetctEx