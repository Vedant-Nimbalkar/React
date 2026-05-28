import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Cart from './pages/Cart'
import Electronics from './pages/Electronics'
import Fashion from './pages/Fashion'
function App() {
 

  return (
    <>
       <Electronics/>
       <Fashion/>
       <Cart/>
    </>
  )
}

export default App
