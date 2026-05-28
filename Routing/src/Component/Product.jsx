import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useSearchParams } from "react-router-dom";

const Product = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  const [searchParam] = useSearchParams();

  let category = searchParam.get("category");

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        setProducts(res.data);
      });
  }, []);

  // Filter Products
  let filterCategoryWiseData = products.filter((product) => {

    const matchesCategory =
      !category || product.category === category;

    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Add To Cart
  const addToCart = (item) => {
    setCart([...cart, item]);

    alert("Product Added To Cart");
  };

  return (
    <div className="container-fluid">

      {/* Heading */}
      <h1 className="text-center my-4 fw-bold">
        Product Page
      </h1>

      {/* Search + Category */}
      <div className="d-flex flex-wrap gap-3 justify-content-center mb-4">

        <input
          type="text"
          placeholder="Search Products..."
          className="form-control w-25"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <Link to="/product?category=electronics">
          <button className="btn btn-dark">
            Electronics
          </button>
        </Link>

        <Link to="/product?category=jewelery">
          <button className="btn btn-warning">
            Jewellery
          </button>
        </Link>

        <Link to="/product?category=men's clothing">
          <button className="btn btn-primary">
            Men's Clothing
          </button>
        </Link>

        <Link to="/product?category=women's clothing">
          <button className="btn btn-danger">
            Women's Clothing
          </button>
        </Link>

        <Link to="/product">
          <button className="btn btn-success">
            View All
          </button>
        </Link>

      </div>

      {/* Cart Count */}
      <h4 className="text-end me-5">
        🛒 Cart : {cart.length}
      </h4>

      {/* Product Cards */}
      <div className="row g-4 p-3">

        {filterCategoryWiseData.map((item) => (

          <div className="col-lg-3 col-md-4 col-sm-6" key={item.id}>

            <div className="card h-100 shadow border-0">

              {/* Product Image */}
              <div className="text-center p-3">
                <img
                  src={item.image}
                  alt=""
                  className="img-fluid"
                  style={{
                    height: "220px",
                    objectFit: "contain",
                  }}
                />
              </div>

              {/* Card Body */}
              <div className="card-body d-flex flex-column">

                <h5 className="fw-bold">
                  {item.title.slice(0, 40)}...
                </h5>

                <p className="text-muted">
                  {item.category}
                </p>

                <h4 className="text-success">
                  ₹ {Math.floor(item.price * 80)}
                </h4>

                <p>
                  ⭐ {item.rating?.rate}
                </p>

                {/* Buttons */}
                <div className="d-flex gap-2 mt-auto">

                  <button
                    className="btn btn-warning w-50"
                    onClick={() => addToCart(item)}
                  >
                    Add Cart
                  </button>

                  <Link
                    to={`/single/${item.id}`}
                    className="btn btn-dark w-50"
                  >
                    View Details
                  </Link>

                </div>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default Product;