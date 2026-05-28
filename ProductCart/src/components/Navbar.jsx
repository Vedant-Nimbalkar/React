import { Link } from "react-router-dom";

function Navbar() {

  return (

    <nav className="navbar navbar-dark bg-dark px-4">

      <Link
        to="/"
        className="navbar-brand"
      >
        ProductCart
      </Link>

      <Link
        to="/cart"
        className="btn btn-warning"
      >
        Cart
      </Link>

    </nav>
  );
}

export default Navbar;