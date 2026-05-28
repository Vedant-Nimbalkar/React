import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <div>

      <NavLink to="/add-student">
        <button>Add Student</button>
      </NavLink>

      {" "}

      <NavLink to="/show-students">
        <button>Show Students</button>
      </NavLink>

    </div>
  );
};

export default Navbar;