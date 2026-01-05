import appContext from "../store/app-context";
import "./Header.css"
import { useContext } from "react";

export default function Header() {
   const  {openCart,openProduct}=useContext(appContext)
    return (
        <div className="NavBar">
            <h1>The E-Commerce</h1>
            <div>
                <button className="headerbtn" onClick={openProduct}>Add Product</button>
                <button className="headerbtn" onClick={openCart}>Cart</button>
            </div>
        </div>
    );
}
