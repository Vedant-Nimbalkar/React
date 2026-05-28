import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";


function About() {

  const { theme } = useContext(ThemeContext);

  return (
    <div className={theme}>
      <h1>About Page</h1>
    </div>
  );
}

export default About;