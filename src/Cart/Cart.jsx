import { useContext } from "react";
import Model from "../UI/Modal"
import './ShowCartItem.css'
import appContext from "../store/app-context";
function ShowCartItem({productId ,name ,image,quantity }){
    let {incQuantity,decQuantity} = useContext(appContext)
    
    const imgSrc = new URL(`../assets/${image}.jpg`, import.meta.url).href;
    console.log("shivam")
    return(
        

        <div className="CartCard">

            
            <div className="itemDetail">
                <img src={imgSrc} alt={name} />
                <h3 className="name">{name}</h3>

            </div>

            <div className="quantityDetail">
                <h5>{quantity}</h5>

                <div className="quantityBtn">
                    <button className="plusBtn" onClick={()=>{
                        incQuantity(productId)
                    }}>+</button>
                    <button className="minusBtn" onClick={()=>{decQuantity(productId)}}>-</button>

                </div>
            </div>
        </div>
    )
}

function Cart(){
    let {showCart,closeCart,cartItem,incQuantity,decQuantity} = useContext(appContext)
    return (
        // {here we display the model}
        <Model show={showCart}  close={closeCart}> 
        {console.log(cartItem)}
            

        {cartItem.length > 0 ? cartItem.map((item , idx) =>{
            return <ShowCartItem key={idx} productId={item.productId} name={item.name} image={item.image} quantity={item.quantity} />
        }): <h2>Your Cart is Empty</h2> }
        <button className="closeCartBtn" onClick={closeCart}>Close</button>
        {cartItem.length > 0 &&  <button className="checkOutCartBtn" onClick={closeCart}>CheckOut</button>}
            
        </Model>
        
    )
}

export default Cart