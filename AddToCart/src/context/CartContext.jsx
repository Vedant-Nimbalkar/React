import { createContext, useState } from "react";

export const CartContext = createContext();

const CartProvider = ({ children }) => {

 const [cart, setCart] = useState([]);

 // Add Product Function
 function addToCart(product) {
   setCart([...cart, product]);
 }

 return (
   <CartContext.Provider value={{ cart, addToCart }}>
     {children}
   </CartContext.Provider>
 );
};

export default CartProvider;