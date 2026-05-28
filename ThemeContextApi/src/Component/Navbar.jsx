import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

function Navbar() {

  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className={theme}>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>

      <button onClick={toggleTheme}>
        Change Theme
      </button>
    </nav>
  );
}

export default Navbar;