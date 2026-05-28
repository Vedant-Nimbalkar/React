import { Routes, Route } from "react-router-dom";

import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";

function App() {

  return (
    <div>

      <Navbar />

      <Routes>

        <Route path="/" element={<Products />} />

        <Route path="/cart" element={<Cart />} />

      </Routes>

    </div>
  );
}

export default App;