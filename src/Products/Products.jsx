import "./Products.css";
import appContext from "../store/app-context";
import { useContext } from "react";
function Product({ id, name, image  }) {
    const {addToCart} = useContext(appContext)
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

export default function Products() {
    let {addToCart,allProduct ,loading}=useContext(appContext)
    if(loading){
        return <h2 style={{textAlign: "center",margin: "20px"}}>Loading....</h2>
    }
    return (
        <div className="ProductsContainer">
            {/* here errro come for crating loading state */}
            


            <ul className="allProduct">
                {allProduct.map((item, idx) => {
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
