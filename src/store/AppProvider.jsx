import { useEffect, useState } from "react";
import appContext from "./app-context";
// import Data from "../Data/Data.json";

const AppProvider = ({ children }) => {
    let [showCart, setCart] = useState(false);
    let [showProduct, setProdcut] = useState(false);
    let [cartItem, setCartItems] = useState([]);
    let [allProduct, setAllProduct] = useState([]);

    let [loading ,setloading] = useState(false)
    useEffect(() => {
        const getDataFromFireBase = async () => {
            try {
                console.log("hi");
                setloading(true)
                const response = await fetch(
                    "https://learnreact-2c47a-default-rtdb.firebaseio.com/products.json"
                );
                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }
                const data = await response.json();
                console.log("fetched", data);

                const products = Array.isArray(data)
                    ? data
                    : data
                    ? Object.values(data)
                    : [];

                setAllProduct(products);
                setloading(false)
                console.log("allProduct", allProduct);
                console.log(products);
            } catch (err) {
                console.error("error fetching products", err);
                setloading(false)
            }
        };

        getDataFromFireBase();
    }, []);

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
        setAllProduct((prev) => {
            return [...prev, newProduct];
        });

        setProdcut(false);
        addProductToDataBase(newProduct);
    };
    let addProductToDataBase = async (product) => {
        try {
            console.log("hi");
            const response = await fetch(
                "https://learnreact-2c47a-default-rtdb.firebaseio.com/products.json",
                {
                    method: "POST",
                    headers: {
                        "content-type": "application/json",
                    },
                    body: JSON.stringify(product),
                }
            );
            if (!response.ok) {
                throw new Error("Failed to fetch products");
            }

            let data = await response.json();
            console.log("fetched", data);

        } catch (err) {
            console.error("error fetching products", err);
        }
    };



    let appContextValue = {
        showCart,
        showProduct,
        cartItem,
        allProduct,
        loading,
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
