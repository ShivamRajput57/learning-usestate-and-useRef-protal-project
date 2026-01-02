import { use, useState } from 'react'
import Header from './Header/Header'
import Products from './Products/Products'
import Cart from './Cart/Cart'


function App() {
  let [showCart ,setCart]  = useState(false)

  let openCart = ()=>{
    setCart(() => true);
  }
  

  let closeCart = () =>{
    setCart(() => false);
  }




  return (
    <>
      <Header openCart ={openCart} />
      <Products />
      <Cart showCart ={showCart} closeCart={closeCart} />
    </>
  )
}

export default App
