import { useState } from "react";
import appContext from "./app-context";

import Data from "../Data/Data.json";

const AppProvider = ({ children }) => {
    let [showCart, setCart] = useState(false);
    let [showProduct, setProdcut] = useState(false);
    let [cartItem, setCartItems] = useState([]);
    let [allProduct, setallProduct] = useState(Data);
    let openCart = () => {
        setCart(() => true);
    };

    let closeCart = () => {
        setCart(() => false);
    };

    let openProduct = () => {
        setProdcut(() => true);
    };

    let closeProduct = () => {
        setProdcut(() => false);
    };

    let addToCart = (id, name, image, quantity) => {
        let newitem = {
            productId: id,
            name: name,
            image: image,
            quantity: quantity,
        };

        let idx = cartItem.findIndex((item) => item.productId === id);
        if (idx == -1) {
            setCartItems((prevCart) => {
                return [...prevCart, newitem];
            });
        } else {
            let prevCart = [...cartItem];

            prevCart[idx].quantity += 1;
            setCartItems((item) => {
                return prevCart;
            });
        }
        console.log(cartItem);
    };

    let incQuantity = (productId) => {
        let idx = cartItem.findIndex((item) => item.productId === productId);
        let prevCart = [...cartItem];

        prevCart[idx].quantity += 1;

        setCartItems((item) => {
            return prevCart;
        });
        console.log(idx);
    };
    let decQuantity = (productId) => {
        let idx = cartItem.findIndex((item) => item.productId === productId);
        let prevCart = [...cartItem];

        let oldQuantity = prevCart[idx].quantity;

        if (oldQuantity === 1) {
            let newCart = prevCart.filter(
                (item) => item.productId != productId
            );
            setCartItems((item) => {
                return newCart;
            });
        } else {
            prevCart[idx].quantity -= 1;

            setCartItems((item) => {
                return prevCart;
            });
        }
        console.log(idx);
    };

    let addNewProduct = (name) => {
        let newProduct = {
            id: allProduct.length + 1,
            name: name,
            image: "default",
        };
        setallProduct((prev) => {
            return [...prev, newProduct];
        });
        setProdcut(false);
    };
    let appContextValue = {
        showCart,
        showProduct,
        cartItem,
        allProduct,
        openCart,
        closeCart,
        openProduct,
        closeProduct,
        addToCart,
        incQuantity,
        decQuantity,
        addNewProduct,
    };
    return (
        <appContext.Provider value={appContextValue}>
            {children}
        </appContext.Provider>
    );
};

export default AppProvider;
