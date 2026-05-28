import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const SinglePage = () => {

  const [singleProduct, setSingleProduct] = useState({});

  const { id } = useParams();

  const navigate = useNavigate();

  useEffect(() => {

    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        setSingleProduct(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, [id]);

  return (

    <div className="container py-5">

      <div className="row">

        {/* LEFT IMAGE */}

        <div className="col-md-5 text-center border-end">

          <img
            src={singleProduct.image}
            alt=""
            className="img-fluid"
            style={{
              height: "450px",
              objectFit: "contain",
            }}
          />

        </div>

        {/* MIDDLE DETAILS */}

        <div className="col-md-4">

          <h2 className="fw-bold">
            {singleProduct.title}
          </h2>

          <p className="text-warning fs-5">
            ⭐ {singleProduct?.rating?.rate}
          </p>

          <hr />

          <h1 className="text-success fw-bold">

            ₹ {
              singleProduct.price
                ? Math.floor(singleProduct.price * 80)
                : "Loading..."
            }

          </h1>

          <p className="text-muted text-capitalize fs-5">
            {singleProduct.category}
          </p>

          <hr />

          <h4 className="fw-bold">
            About this item
          </h4>

          <p style={{ lineHeight: "30px" }}>
            {singleProduct.description}
          </p>

        </div>

        {/* RIGHT BUY BOX */}

        <div className="col-md-3">

          <div className="card shadow p-4 rounded-4">

            <h2 className="text-success fw-bold">

              ₹ {
                singleProduct.price
                  ? Math.floor(singleProduct.price * 80)
                  : "Loading..."
              }

            </h2>

            <p className="text-success fw-bold mt-3">
              In Stock
            </p>

            <p>
              FREE Delivery Tomorrow
            </p>

            {/* ADD TO CART */}

            <button
              className="btn btn-warning btn-lg mt-3 rounded-pill w-100"
              onClick={() => navigate(`/cart/${singleProduct.id}`)}
            >
              Add To Cart
            </button>

            {/* BUY NOW */}

            <button
              className="btn btn-dark btn-lg mt-3 rounded-pill w-100"
              onClick={() => navigate(`/buy/${singleProduct.id}`)}
            >
              Buy Now
            </button>

          </div>

        </div>

      </div>

    </div>

  );
};

export default SinglePage;