import "./Products.css";

function Product({ id, name, image ,addToCart }) {
    const imgSrc = new URL(`../assets/${image}.jpg`, import.meta.url).href; // vite-friendly asset resolution
    return (
        <div className="card">
            <img src={imgSrc} alt={name} />
            <h3 className="name">{name}</h3>
            <button className="addToCart" onClick={()=>{
                addToCart(id,name,image,1)
            }}>ADD TO CART</button>
        </div>
    );
}

export default function Products({addToCart, allProduct}) {
    return (
        <div className="ProductsContainer">
            <ul className="allProduct">
                {allProduct.map((item, idx) => {
                    console.log("hi");
                    return (
                        <Product
                            key={idx}
                            id={item.id}
                            name={item.name}
                            image={item.image}
                            addToCart ={addToCart}
                        />
                    );
                })}
            </ul>
        </div>
    );
}
