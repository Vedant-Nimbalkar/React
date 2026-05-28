import { useEffect, useState, useContext } from "react";

import { CartContext } from "../context/CartContext";

import { useNavigate } from "react-router-dom";

function Products() {

  const [products, setProducts] = useState([]);

  const { addToCart } = useContext(CartContext);

  const navigate = useNavigate();

  useEffect(() => {

    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));

  }, []);

  function handleCart(item) {

    addToCart(item);

    alert("Product Added To Cart");

    navigate("/cart");
  }

  return (

    <div className="container mt-4">

      <div className="row">

        {
          products.map((item) => (

            <div
              className="col-md-3 mb-4"
              key={item.id}
            >

              <div className="card h-100 p-3">

                <img
                  src={item.image}
                  className="card-img-top"
                  height="200"
                />

                <div className="card-body">

                  <h6>{item.title}</h6>

                  <h5>₹ {item.price}</h5>

                  <button
                    className="btn btn-primary w-100"
                    onClick={() => handleCart(item)}
                  >
                    Add To Cart
                  </button>

                </div>

              </div>

            </div>
          ))
        }

      </div>

    </div>
  );
}

export default Products;