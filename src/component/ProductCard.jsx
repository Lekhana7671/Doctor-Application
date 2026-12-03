function ProductCard({id="-----", title="-----", price="-----", description="-----", category="-----", image="-----", rating="-----", count="-----"}){
    return(
        <div>
            <h3>Id: {id}</h3>
            <h3>Title: {title}</h3>
            <h3>Price: {price}</h3>
            <h3>Description: {description}</h3>
            <h3>Category: {category}</h3>
            <h3>Image: <img src= {image} alt="title" height="200" width="200"/></h3>
            <h3><p>Rating: {rating}</p></h3>
            <h3>Count: {count}</h3>
        </div>
     )
}
export default ProductCard