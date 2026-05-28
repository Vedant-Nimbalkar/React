import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <div>
          <h1>Hello, World!</h1>
          <h1>Welcome to React</h1>
        </div>
        <div>
          <h1>DOM</h1>
          <h3>Manipulation</h3>
        </div>
      </div>
    </>
  )
}

export default App;
