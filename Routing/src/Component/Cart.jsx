import React from "react";
import { useParams } from "react-router-dom";

const Cart = () => {

  const { id } = useParams();

  return (

    <div className="container text-center mt-5">

      <h1 className="text-success">
        Product Added To Cart
      </h1>

      <h3 className="mt-4">
        Product ID : {id}
      </h3>

      <button className="btn btn-warning mt-4">
        Continue Shopping
      </button>

    </div>

  );
};

export default Cart;