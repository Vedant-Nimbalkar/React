import React from "react";
import { useParams } from "react-router-dom";

const BuyNow = () => {

  const { id } = useParams();

  return (

    <div className="container text-center mt-5">

      <h1 className="text-primary">
        Buy Now Page
      </h1>

      <h3 className="mt-4">
        Purchasing Product ID : {id}
      </h3>

      <button className="btn btn-success mt-4">
        Proceed To Payment
      </button>

    </div>

  );
};

export default BuyNow;