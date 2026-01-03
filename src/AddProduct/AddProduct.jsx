import Model from "../UI/Modal"
import "../Cart/ShowCartItem.css"
import "./AddProduct.css"
import { useState } from "react";
// import { useRef } from "react";

function AddProduct({showProduct,closeProduct ,addNewProduct}){
    // let nameRef = useRef("sam")

    let [currProductName , setcurrProductName] = useState("");
    function addToAllProduct(event){
        event.preventDefault();
        
        // let newProductName = nameRef.current.value;
        addNewProduct(currProductName)

    }

    function changeCurrProductName(event){

        setcurrProductName((prev) =>{
            return event.target.value
        })
    }
    return (
        // {here we display the model}
        <Model show = {showProduct}  close ={closeProduct} children > 
            <form onSubmit={addToAllProduct}>
                <div className="formCard">
                    <div className="labels">

                        <label htmlFor="productText"> ADD Product</label>
                        <input type="text" id="productText" required name="newProduct"
                        value={currProductName}
                        onChange={changeCurrProductName} 
                        />
                    </div>
                    <button type="submit">ADD Product</button>
                </div>
            </form>
            <button className="closeCartBtn" onClick={closeProduct}>Close</button>
            
        </Model>
        
    )

}

export default AddProduct