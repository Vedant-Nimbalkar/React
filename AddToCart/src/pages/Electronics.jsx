import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Electronics = () => {

 const { addToCart } = useContext(CartContext);

 const products = [
   { id: 1, name: "Laptop", price: 50000 },
   { id: 2, name: "Mobile", price: 20000 }
 ];

 return (
   <div>

     <h1>Electronics</h1>

     {
       products.map((item) => (
         <div key={item.id}>

           <h3>{item.name}</h3>
           <p>{item.price}</p>

           <button onClick={() => addToCart(item)}>
             Add To Cart
           </button>

         </div>
       ))
     }

   </div>
 );
};

export default Electronics;