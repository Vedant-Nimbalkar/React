import { createContext, useState } from "react";

export const CartContext = createContext();

const CartProvider = ({ children }) => {

  const [cart, setCart] = useState([]);

  // Add Product
  function addToCart(product) {
   const exist=cart.find((item) => item.id ==product.id);

   if(exist){
    const updated=cart.map((item) =>
    item.id === product.id
     ? {...item,quantity:item.quantity + 1}
     : item
    );

    setCart(updated);
  }else{
    setCart([...cart,{...product,quantity:1}]);

  }
}

function removeItem(id){
  const updated =cart.filter((item) => item.id !=id);
  setCart(updated);
}
 function increase(id) {

    const updated = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    setCart(updated);
  }

  function decrease(id) {

    const updated = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ).filter((item) => item.quantity > 0);

    setCart(updated);
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeItem,
        increase,
        decrease
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;