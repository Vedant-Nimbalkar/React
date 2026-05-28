import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './Components/Navbar'
import Login from './Components/Login'
import Register from './Components/Register'
import PasswordStrength from './Components/PasswordStrength'

const App = () => {
  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path='/' element={<Login />} />

        <Route path='/register' element={<Register />} />

        <Route path='/password' element={<PasswordStrength />} />

      </Routes>

    </BrowserRouter>
  )
}

export default App