import Model from "../UI/Modal"
import "../Cart/ShowCartItem.css"

function AddProduct({showProduct,closeProduct}){
    return (
        // {here we display the model}
        <Model show = {showProduct}  close ={closeProduct} children > 
            hi this is working 
            
        </Model>
        
    )

}

export default AddProduct