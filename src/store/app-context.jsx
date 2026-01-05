import { createContext } from "react";

const appContext = createContext({
    showCart: false,
    showProduct: false,
    cartItem: [],
    allProduct: [],
    openCart: () => {},
    closeCart: () => {},
    openProduct: () => {},
    closeProduct: () => {},
    addToCart: () => {},
    incQuantity: () => {},
    decQuantity: () => {},
    addNewProduct: () => {},
});

export default appContext;
