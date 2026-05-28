import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import AddStudent from './pages/AddStudent'
import Students from './pages/Students'

function App() {
  return (
    <div className="min-vh-100" style={{ background: 'linear-gradient(180deg, #f8fbff 0%, #eef4ff 100%)' }}>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/add' element={<AddStudent />} />
          <Route path='/students' element={<Students />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
