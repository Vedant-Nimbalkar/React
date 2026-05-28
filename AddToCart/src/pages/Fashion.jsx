import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Fashion = () => {

 const { addToCart } = useContext(CartContext);

 const products = [
   { id: 3, name: "Shirt", price: 1000 },
   { id: 4, name: "Shoes", price: 3000 }
 ];

 return (
   <div>

     <h1>Fashion</h1>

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

export default Fashion;