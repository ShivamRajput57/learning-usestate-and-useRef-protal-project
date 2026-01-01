import "./Products.css";

import Data from "../Data/Data.json";

function Product({ id, name, image }) {
    const imgSrc = new URL(`../assets/${image}.jpg`, import.meta.url).href; // vite-friendly asset resolution
    return (
        <div className="card">
            <img src={imgSrc} alt={name} />
            <h3 className="name">{name}</h3>
            <button className="addToCart">ADD TO CART</button>
        </div>
    );
}

export default function Products() {
    return (
        <div className="ProductsContainer">
            <ul className="allProduct">
                {Data.map((item, idx) => {
                    console.log("hi");
                    return (
                        <Product
                            key={idx}
                            id={item.id}
                            name={item.name}
                            image={item.image}
                        />
                    );
                })}
            </ul>
        </div>
    );
}
