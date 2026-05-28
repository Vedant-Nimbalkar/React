import { useContext } from "react";

import { CartContext } from "../context/CartContext";

function Cart() {

  const {
    cart,
    increase,
    decrease,
    removeItem
  } = useContext(CartContext);

  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  return (

    <div className="container mt-4">

      <h1>Cart Page</h1>

      {
        cart.map((item) => (

          <div
            className="card mb-3 p-3"
            key={item.id}
          >

            <div className="row align-items-center">

              <div className="col-md-2">
                <img
                  src={item.image}
                  width="100"
                />
              </div>

              <div className="col-md-3">
                <h6>{item.title}</h6>
              </div>

              <div className="col-md-2">
                ₹ {item.price}
              </div>

              <div className="col-md-3">

                <button
                  className="btn btn-danger"
                  onClick={() => decrease(item.id)}
                >
                  -
                </button>

                <span className="mx-3">
                  {item.quantity}
                </span>

                <button
                  className="btn btn-success"
                  onClick={() => increase(item.id)}
                >
                  +
                </button>

              </div>

              <div className="col-md-2">

                <button
                  className="btn btn-dark"
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>

              </div>

            </div>

          </div>
        ))
      }

      <h2>Total : ₹ {total.toFixed(2)}</h2>
   <button
  className="btn btn-warning btn-lg mt-3"
  onClick={() => alert("Payment Successful")}
>
   Proceed To Payment
</button>

    </div>
  );
}

export default Cart;