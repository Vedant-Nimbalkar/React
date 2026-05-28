import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (

    <div>

      <NavLink to="/">Login</NavLink>

      {" | "}

      <NavLink to="/register">Register</NavLink>

      {" | "}

      <NavLink to="/password">Password Strength</NavLink>

    </div>

  )
}

export default Navbar