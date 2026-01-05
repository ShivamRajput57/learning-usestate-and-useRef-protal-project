import { useState } from "react";
import Header from "./Header/Header";
import Products from "./Products/Products";
import Cart from "./Cart/Cart";
import AddProduct from "./AddProduct/AddProduct";
import AppProvider from "./store/AppProvider";

function App() {
    return (
        <AppProvider>
            <Header />
            <Products />
            <AddProduct />
            <Cart />
        </AppProvider>
    );
}

export default App;
