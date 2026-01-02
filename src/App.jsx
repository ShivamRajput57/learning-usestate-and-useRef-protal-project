import { use, useState } from 'react'
import Header from './Header/Header'
import Products from './Products/Products'
import Cart from './Cart/Cart'
import AddProduct from './AddProduct/AddProduct'


function App() {
  let [showCart ,setCart]  = useState(false)
  let [showProduct ,setProdcut]  = useState(false)
  let [cartItem ,setCartItems] = useState([])
  let openCart = ()=>{
    setCart(() => true);
  }
  

  let closeCart = () =>{
    setCart(() => false);
  }

  let openProduct = ()=>{
    setProdcut(() => true);
  }
  

  let closeProduct = () =>{
    setProdcut(() => false);
  }

  let addToCart =(id, name ,image ,quantity)=>{
    let newitem ={"productId":id,
      "name":name,
      "image":image,
      "quantity":quantity
    }

    let idx = cartItem.findIndex((item) => item.productId === id);
    if( idx == -1){

      setCartItems((prevCart)=>{
        return [...prevCart,newitem]
  
      })
    }else{
      let prevCart = [...cartItem]
      
      prevCart[idx].quantity +=1
      setCartItems((item) =>{
        return prevCart
      })
      
    }
    console.log(cartItem)
  }
  


  let incQuantity =(productId) =>{
    let idx = cartItem.findIndex((item) => item.productId === productId);
    let prevCart = [...cartItem]
      
    prevCart[idx].quantity +=1
      
    setCartItems((item) =>{
      return prevCart
    })
    console.log(idx)
    
  }
  let decQuantity =(productId) =>{
    let idx = cartItem.findIndex((item) => item.productId === productId);
    let prevCart = [...cartItem]
      

    let oldQuantity = prevCart[idx].quantity
    
    if (oldQuantity === 1){
      let newCart = prevCart.filter(item => item.productId != productId)
      setCartItems((item) =>{
        return newCart
      })



    }else{
      prevCart[idx].quantity -=1
      
      setCartItems((item) =>{
        return prevCart
      })
    }
    console.log(idx)
  }

  return (
    <>
      <Header openCart ={openCart}  openProduct={openProduct}/>
      <Products addToCart ={addToCart}/>
      <AddProduct showProduct ={showProduct} closeProduct={closeProduct}  />
      <Cart showCart ={showCart} closeCart={closeCart} cartData ={cartItem} incQuantity ={incQuantity} decQuantity={decQuantity} />
    </>
  )
}

export default App
